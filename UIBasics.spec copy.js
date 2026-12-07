const {test} = require('@playwright/test')


test('First Playwright test', async function({browser, page}) {
   
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
})