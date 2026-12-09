const {test, expect} = require('@playwright/test')


let novoMail = 'helena3@gmail.com'

test('Browser Context Playwright test', async function({browser}) {
    
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username')
    const signIn = page.locator('#signInBtn')
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());

    //css, xpath not suggested

    //await userName.fill('rahulshetty');
    //await page.locator("[type='password']").fill("learning")
    //await signIn.click();

    
    //console.log(await page.locator("[style*='block']").textContent())

    //await expect(page.locator("[style*='block']")).toContainText('Incorrect')

    //await userName.fill("");
    await userName.fill("rahulshettyacademy")
    await page.locator("[type='password']").fill('Learning@830$3mK2')
    await signIn.click();

   // console.log(
    //await page.locator(".card-body a").nth(0).textContent())

    const allTitles = await page.locator(".card-body a").allTextContents();
    console.log(allTitles)

})


test('Page playwright test', async function({page}) {
    
    await page.goto('https://google.com/');
    //get title - assertion
    console.log(await page.title());

    await expect(page).toHaveTitle("Google")
    //
})


test('Criar Conta', async function ({page}) {

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator("#userEmail").fill("anshika@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("[value='Login']").click();

    

    await page.waitForLoadState('networkidle') //espera as calls

    const titles = await page.locator(".card-body b").allTextContents();

    console.log(titles)


})


test('Criar Conta2', async function ({page}) {

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator("#userEmail").fill("anshika@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("[value='Login']").click();

    await page.locator(".card-body b").first().waitFor()

    //await page.waitForLoadState('networkidle') //espera as calls

    const titles = await page.locator(".card-body b").allTextContents();

    console.log(titles)


})


/*

test.only('Criar Conta', async function ({browser}) {
const context = await browser.newContext();
const page = await context.newPage();



  await page.goto('https://rahulshettyacademy.com/client/#/auth/register');
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'First Name' }).fill('H');
  await page.getByRole('textbox', { name: 'First Name' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'First Name' }).fill('Helena');
  await page.getByRole('textbox', { name: 'Last Name' }).click();
  await page.getByRole('textbox', { name: 'Last Name' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('J');
  await page.getByRole('textbox', { name: 'Last Name' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Jung');
  await page.getByRole('textbox', { name: 'Last Name' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Jung R');
  await page.getByRole('textbox', { name: 'Last Name' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Jung Riva');
  await page.getByRole('textbox', { name: 'email@example.com' }).click();
  await page.getByRole('textbox', { name: 'email@example.com' }).fill(novoMail);
  await page.getByRole('textbox', { name: 'enter your number' }).click();
  await page.getByRole('textbox', { name: 'enter your number' }).fill('5191911234');
  await page.getByRole('combobox').selectOption('2: Student');
  await page.getByRole('radio', { name: 'Female' }).check();
  await page.getByRole('textbox', { name: 'Passsword' }).click();
  await page.getByRole('textbox', { name: 'Passsword' }).fill('teste123');
  await page.getByRole('textbox', { name: 'Confirm Password' }).click();
  await page.getByRole('textbox', { name: 'Confirm Password' }).fill('teste123');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Register' }).click();
  await page.getByRole('textbox', { name: 'Passsword' }).click();
  await page.getByRole('textbox', { name: 'Passsword' }).press('ControlOrMeta+a');
  await page.getByRole('textbox', { name: 'Passsword' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Passsword' }).fill('T');
  await page.getByRole('textbox', { name: 'Passsword' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Passsword' }).fill('Teste123');
  await page.getByRole('textbox', { name: 'Confirm Password' }).dblclick();
  await page.getByRole('textbox', { name: 'Confirm Password' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Confirm Password' }).fill('T');
  await page.getByRole('textbox', { name: 'Confirm Password' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Confirm Password' }).fill('Teste123!');
  await page.getByRole('textbox', { name: 'Passsword' }).click();
  await page.getByRole('textbox', { name: 'Passsword' }).fill('Teste123!');
  await page.getByRole('button', { name: 'Register' }).click();
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('textbox', { name: 'email@example.com' }).click();
  await page.getByRole('textbox', { name: 'email@example.com' }).fill(novoMail);
  await page.getByRole('textbox', { name: 'enter your passsword' }).click();
  await page.getByRole('textbox', { name: 'enter your passsword' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'enter your passsword' }).fill('T');
  await page.getByRole('textbox', { name: 'enter your passsword' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'enter your passsword' }).fill('Teste123!');
  await page.getByRole('textbox', { name: 'enter your passsword' }).press('Enter');
  await page.getByRole('button', { name: 'Login' }).click();

  let firstProduct = await page.locator(".card h5").nth(0).textContent()

  console.log(firstProduct)


})*/


test('UI controls', async({page}) => {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName = page.locator('#username');
    const signIn = page.locator("#signInBtn")

    const documentLink = page.locator("[href*='documents-request']")

    const dropdown = page.locator("select.form-control")

    await dropdown.selectOption("consult");


   await page.locator(".radiotextsty").last().click()
    
    await page.locator("#okayBtn").click()

    console.log(await page.locator(".radiotextsty").last().isChecked())

    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    //await page.pause();

    await page.locator("#terms").click();
    
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck()
    expect(await page.locator("#terms").isChecked)

    await expect(page.locator(documentLink)).toHaveAttribute("class", "blinkingText")

})


test.only('Child windows hadl', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const documentLink = page.locator("[href*='documents-request']");

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    documentLink.click(),
  ]);

  const text = await newPage.locator(".red").textContent();
  const arrayText = text.split("@")
  const email = arrayText[1].split(" ")[0]
  console.log(email);

  await page.locator("#username").fill(email)

  await page.pause()
  console.log(await page.locator("#username").inputValue());
  
});