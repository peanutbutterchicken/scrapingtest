import puppeteer from 'puppeteer';

const url = "https://webscraper.io/test-sites/e-commerce/allinone";


const main = async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.goto(url);
    await page.screenshot({
        path: 'hn.png',
    })

    page.close();
    browser.close();
}

main();