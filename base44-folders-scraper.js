const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function scrapeBase44Folders() {
    const browser = await chromium.launch({ 
        headless: false,
        args: ['--start-maximized']
    });
    
    const context = await browser.newContext({
        viewport: null
    });
    const page = await context.newPage();
    
    try {
        // Navigate to the Base44 app
        console.log('Navigating to Base44 app...');
        await page.goto('https://app.base44.com/apps/68efeb37dd2a9f958a1ee817/editor/workspace/code', {
            waitUntil: 'networkidle'
        });

        // Wait for login if needed
        await page.waitForTimeout(3000);

        // Check if we're on login page
        const isLoginPage = await page.$('input[type="email"]');
        if (isLoginPage) {
            console.log('Login required. Please log in manually...');
            // Wait for user to log in
            await page.waitForFunction(() => {
                return !document.querySelector('input[type="email"]');
            }, { timeout: 60000 });
        }

        // Wait for the file explorer to load
        await page.waitForSelector('[data-state="closed"]', { timeout: 10000 });

        // Create output directories
        const outputDir = path.join(__dirname, 'scraped-folders');
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        // Function to click folder and scrape contents
        async function scrapeFolder(folderName) {
            console.log(`\nScraping ${folderName} folder...`);
            
            // Find the folder button by text content
            const folderButton = page.locator(`button:has-text("${folderName}")`);
            
            if (await folderButton.count() === 0) {
                console.log(`Folder ${folderName} not found`);
                return;
            }

            // Click the folder to expand it
            await folderButton.first().click();
            await page.waitForTimeout(1000);

            // Wait for folder to expand and get the expanded state
            await page.waitForFunction((folderName) => {
                const button = Array.from(document.querySelectorAll('button')).find(btn => 
                    btn.textContent.includes(folderName)
                );
                return button && button.getAttribute('data-state') === 'open';
            }, { timeout: 5000 }, folderName);

            // Get all files in the expanded folder
            const files = await page.evaluate((folderName) => {
                const folderButton = Array.from(document.querySelectorAll('button')).find(btn => 
                    btn.textContent.includes(folderName)
                );
                
                if (!folderButton) return [];

                // Find the parent container of the folder
                const folderContainer = folderButton.closest('[role="group"]') || folderButton.parentElement;
                
                // Get all file links within this folder
                const fileLinks = Array.from(folderContainer.querySelectorAll('a[href*="/editor/workspace/code/"]'));
                
                return fileLinks.map(link => ({
                    name: link.textContent.trim(),
                    href: link.href,
                    path: link.getAttribute('href')
                }));
            }, folderName);

            console.log(`Found ${files.length} files in ${folderName}:`);
            files.forEach(file => console.log(`  - ${file.name}`));

            // Create folder directory
            const folderDir = path.join(outputDir, folderName);
            if (!fs.existsSync(folderDir)) {
                fs.mkdirSync(folderDir, { recursive: true });
            }

            // Scrape each file
            for (const file of files) {
                try {
                    console.log(`  Scraping ${file.name}...`);
                    
                    // Click on the file
                    const fileLink = page.locator(`a[href*="${file.path}"]`);
                    if (await fileLink.count() > 0) {
                        await fileLink.first().click();
                        await page.waitForTimeout(2000);

                        // Wait for code editor to load
                        await page.waitForSelector('pre, .monaco-editor, [data-testid="code-editor"]', { timeout: 10000 });

                        // Extract code content
                        const codeContent = await page.evaluate(() => {
                            // Try different selectors for code content
                            const selectors = [
                                'pre code',
                                '.monaco-editor .view-lines',
                                '[data-testid="code-editor"] pre',
                                '.cm-editor .cm-content',
                                'pre'
                            ];

                            for (const selector of selectors) {
                                const element = document.querySelector(selector);
                                if (element) {
                                    return element.textContent || element.innerText;
                                }
                            }

                            // Fallback: get all text content
                            return document.body.innerText;
                        });

                        // Save file
                        const fileName = file.name.endsWith('.js') ? file.name : `${file.name}.js`;
                        const filePath = path.join(folderDir, fileName);
                        fs.writeFileSync(filePath, codeContent);
                        console.log(`    Saved: ${fileName}`);

                        // Go back to file explorer
                        await page.goBack();
                        await page.waitForTimeout(1000);
                    }
                } catch (error) {
                    console.log(`    Error scraping ${file.name}:`, error.message);
                }
            }
        }

        // Scrape Components folder
        await scrapeFolder('Components');

        // Scrape Entities folder
        await scrapeFolder('Entities');

        console.log('\nScraping completed!');

    } catch (error) {
        console.error('Error during scraping:', error);
    } finally {
        await browser.close();
    }
}

// Run the scraper
scrapeBase44Folders().catch(console.error);
