// visits the url and takes a screenshot

import puppeteer from 'puppeteer';

const url = "https://www.scrapethissite.com/pages/";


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