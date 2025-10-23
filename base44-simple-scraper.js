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
        await page.waitForTimeout(5000);

        // Check if we're on login page
        const isLoginPage = await page.locator('input[type="email"]').count() > 0;
        if (isLoginPage) {
            console.log('Login required. Please log in manually...');
            // Wait for user to log in
            await page.waitForFunction(() => {
                return document.querySelector('input[type="email"]') === null;
            }, { timeout: 120000 });
        }

        // Wait for the file explorer to load
        await page.waitForTimeout(3000);

        // Create output directories
        const outputDir = path.join(__dirname, 'scraped-folders');
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        // Function to click folder and scrape contents
        async function scrapeFolder(folderName) {
            console.log(`\nScraping ${folderName} folder...`);
            
            try {
                // Find the folder button by the specific class and text
                const folderButton = page.locator(`button:has-text("${folderName}")`).first();
                
                if (await folderButton.count() === 0) {
                    console.log(`Folder ${folderName} not found`);
                    return;
                }

                // Click the folder to expand it
                console.log(`Clicking ${folderName} folder...`);
                await folderButton.click();
                await page.waitForTimeout(2000);

                // Check if folder is expanded
                const isExpanded = await folderButton.getAttribute('data-state') === 'open';
                console.log(`${folderName} folder expanded: ${isExpanded}`);

                if (!isExpanded) {
                    // Try clicking again
                    await folderButton.click();
                    await page.waitForTimeout(2000);
                }

                // Get all files in the expanded folder
                const files = await page.evaluate((folderName) => {
                    // Find all file links that appear after the folder button
                    const allLinks = Array.from(document.querySelectorAll('a[href*="/editor/workspace/code/"]'));
                    
                    // Filter links that are likely in the current folder
                    // This is a heuristic approach since we can't easily determine parent-child relationships
                    const folderButton = Array.from(document.querySelectorAll('button')).find(btn => 
                        btn.textContent.includes(folderName)
                    );
                    
                    if (!folderButton) return [];

                    // Get the index of the folder button
                    const folderIndex = Array.from(document.querySelectorAll('button')).indexOf(folderButton);
                    
                    // Find links that come after this folder button
                    const folderLinks = allLinks.filter(link => {
                        const linkIndex = Array.from(document.querySelectorAll('a')).indexOf(link);
                        return linkIndex > folderIndex;
                    });

                    return folderLinks.map(link => ({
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

                // Scrape each file (limit to first 5 files to avoid timeout)
                const filesToScrape = files.slice(0, 5);
                for (const file of filesToScrape) {
                    try {
                        console.log(`  Scraping ${file.name}...`);
                        
                        // Click on the file
                        const fileLink = page.locator(`a[href*="${file.path}"]`).first();
                        if (await fileLink.count() > 0) {
                            await fileLink.click();
                            await page.waitForTimeout(3000);

                            // Extract code content
                            const codeContent = await page.evaluate(() => {
                                // Try different selectors for code content
                                const selectors = [
                                    'pre code',
                                    '.monaco-editor .view-lines',
                                    '[data-testid="code-editor"] pre',
                                    '.cm-editor .cm-content',
                                    'pre',
                                    'code'
                                ];

                                for (const selector of selectors) {
                                    const element = document.querySelector(selector);
                                    if (element && element.textContent.trim()) {
                                        return element.textContent;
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
                            await page.waitForTimeout(2000);
                        }
                    } catch (error) {
                        console.log(`    Error scraping ${file.name}:`, error.message);
                    }
                }

            } catch (error) {
                console.log(`Error scraping ${folderName} folder:`, error.message);
            }
        }

        // Scrape Components folder
        await scrapeFolder('Components');

        // Scrape Entities folder
        await scrapeFolder('Entities');

        console.log('\nScraping completed! Check the scraped-folders directory for results.');

    } catch (error) {
        console.error('Error during scraping:', error);
    } finally {
        // Keep browser open for manual inspection
        console.log('Browser will remain open for 30 seconds for manual inspection...');
        await page.waitForTimeout(30000);
        await browser.close();
    }
}

// Run the scraper
scrapeBase44Folders().catch(console.error);
