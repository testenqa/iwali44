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

        // Function to take a snapshot and analyze the page structure
        async function analyzePageStructure() {
            console.log('\nAnalyzing page structure...');
            
            const structure = await page.evaluate(() => {
                const result = {
                    buttons: [],
                    links: [],
                    allElements: []
                };

                // Get all buttons
                const buttons = Array.from(document.querySelectorAll('button'));
                result.buttons = buttons.map((btn, index) => ({
                    index,
                    text: btn.textContent.trim(),
                    classes: btn.className,
                    dataState: btn.getAttribute('data-state'),
                    ariaExpanded: btn.getAttribute('aria-expanded')
                }));

                // Get all links
                const links = Array.from(document.querySelectorAll('a'));
                result.links = links.map((link, index) => ({
                    index,
                    text: link.textContent.trim(),
                    href: link.href,
                    classes: link.className
                }));

                // Get all clickable elements
                const clickableElements = Array.from(document.querySelectorAll('button, a, [role="button"]'));
                result.allElements = clickableElements.map((el, index) => ({
                    index,
                    tag: el.tagName,
                    text: el.textContent.trim(),
                    classes: el.className,
                    href: el.href || null,
                    dataState: el.getAttribute('data-state'),
                    ariaExpanded: el.getAttribute('aria-expanded')
                }));

                return result;
            });

            console.log('Found buttons:', structure.buttons.length);
            structure.buttons.forEach(btn => {
                if (btn.text.includes('Components') || btn.text.includes('Entities')) {
                    console.log(`  - ${btn.text} (state: ${btn.dataState}, expanded: ${btn.ariaExpanded})`);
                }
            });

            console.log('Found links:', structure.links.length);
            structure.links.forEach(link => {
                if (link.href.includes('/editor/workspace/code/')) {
                    console.log(`  - ${link.text} -> ${link.href}`);
                }
            });

            return structure;
        }

        // Analyze initial structure
        await analyzePageStructure();

        // Function to click folder and scrape contents
        async function scrapeFolder(folderName) {
            console.log(`\nScraping ${folderName} folder...`);
            
            try {
                // Find the folder button
                const folderButton = page.locator(`button:has-text("${folderName}")`).first();
                
                if (await folderButton.count() === 0) {
                    console.log(`Folder ${folderName} not found`);
                    return;
                }

                // Click the folder to expand it
                console.log(`Clicking ${folderName} folder...`);
                await folderButton.click();
                await page.waitForTimeout(3000);

                // Analyze structure after expansion
                console.log(`\nAnalyzing structure after expanding ${folderName}...`);
                const structure = await analyzePageStructure();

                // Look for files that appeared after clicking
                const files = structure.links.filter(link => 
                    link.href.includes('/editor/workspace/code/') && 
                    link.text.trim() !== ''
                );

                console.log(`Found ${files.length} files in ${folderName}:`);
                files.forEach(file => console.log(`  - ${file.text}`));

                // Create folder directory
                const folderDir = path.join(outputDir, folderName);
                if (!fs.existsSync(folderDir)) {
                    fs.mkdirSync(folderDir, { recursive: true });
                }

                // Scrape each file
                for (const file of files) {
                    try {
                        console.log(`  Scraping ${file.text}...`);
                        
                        // Click on the file
                        const fileLink = page.locator(`a[href="${file.href}"]`).first();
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
                                    'code',
                                    '.CodeMirror-code',
                                    '.view-lines'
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
                            const fileName = file.text.endsWith('.js') ? file.text : `${file.text}.js`;
                            const filePath = path.join(folderDir, fileName);
                            fs.writeFileSync(filePath, codeContent);
                            console.log(`    Saved: ${fileName}`);

                            // Go back to file explorer
                            await page.goBack();
                            await page.waitForTimeout(2000);
                        }
                    } catch (error) {
                        console.log(`    Error scraping ${file.text}:`, error.message);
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
