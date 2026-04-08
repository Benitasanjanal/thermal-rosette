const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  try {
    const browser = await puppeteer.launch({ headless: "new" });
    const page = await browser.newPage();
    
    // Set a very tall viewport so "Zoom to Fit" shows everything clearly
    await page.setViewport({ width: 1440, height: 4000 });
    
    console.log('Navigating to local index.html...');
    await page.goto('file:///C:/Users/SANJANA/.gemini/antigravity/playground/thermal-rosette/index.html', {
      waitUntil: 'networkidle2',
      timeout: 60000
    });
    
    console.log('Waiting 2 seconds for canvas to render...');
    await new Promise(r => setTimeout(r, 2000));
    
    console.log('Capturing screenshot...');
    await page.screenshot({ 
        path: 'C:/Users/SANJANA/.gemini/antigravity/playground/thermal-rosette/local_screenshot.png',
        fullPage: true 
    });
    
    await browser.close();
    console.log('Success! Screenshot saved as local_screenshot.png');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
})();
