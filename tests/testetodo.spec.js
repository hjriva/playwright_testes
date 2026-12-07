//será excluído depois

const {test, expect} = require('@playwright/test')


test('Adicionar tarefa', async function ({page}) {
    await page.goto('https://demo.playwright.dev/todomvc/#/')

    let i = 1;

    const lis = page.getByRole('listitem');

    const input = await page.getByRole('textbox', { name: 'What needs to be done?' })

    const TotalLista = 3
    while (i <= TotalLista) {
        await input.fill('Tarefa ' + i)
        await input.press('Enter')  
        i++

    }

    const contador = page.locator(".todo-count")

    const indice = 1
    let check = page.locator('.toggle').nth(indice)

    await check.click()

    const li = lis.nth(indice);
    await expect(li).toHaveClass('completed')
    await expect(contador).toHaveText('2 items left')
})


test('Toggle Todo', async function ({page}) {

    await page.goto('https://demo.playwright.dev/todomvc/#/')

    const check = await page.locator('.toggle').nth(1).click()
   


})

test('Editar tarefa', async function ({page}) {

     await page.goto('https://demo.playwright.dev/todomvc/#/')

    let i = 1;

    const lis = page.getByRole('listitem');

    const input = await page.getByRole('textbox', { name: 'What needs to be done?' })

    const TotalLista = 3
    while (i <= TotalLista) {
        await input.fill('Tarefa ' + i)
        await input.press('Enter')  
        i++

    }

    const contador = page.locator(".todo-count")

    const indice = 1
    let check = page.locator('.toggle').nth(indice)

    await check.click()

    const li = lis.nth(indice);

    const tituloEditado = page.locator('.todo-title').nth(indice + 1)

   await tituloEditado.dblclick();
  
        const campoEdicao = li.getByRole('textbox', { name: 'Edit' })
     await campoEdicao.fill('Tarefa 2 editada')
        await campoEdicao.press('Enter')

   
        await expect(tituloEditado).toHaveText('Tarefa 2 editada')
      await expect(li).toHaveClass('completed')
    await expect(contador).toHaveText('2 items left')

})


test('Editar tarefa não concluída', async function ({page}) {
    await page.goto('https://demo.playwright.dev/todomvc/#/')

    const input = page.getByRole('textbox', { name: 'What needs to be done?' })

    for (let i = 1; i <= 3; i++) {
        await input.fill('Tarefa ' + i)
        await input.press('Enter')
    }

    const lis = page.getByTestId('todo-item')
    const contador = page.locator('.todo-count')

    const indiceMarcada = 1
    const indiceEditada = 2

    // Marca uma tarefa como feita
    await page.locator('.toggle').nth(indiceMarcada).click()

    // Edita outra, que continua pendente
    const liMarcada = lis.nth(indiceMarcada)
    const liEditada = lis.nth(indiceEditada)
    const tituloEditado = liEditada.getByTestId('todo-title')

    await tituloEditado.dblclick()

    const novoTexto = 'Tarefa ' + (indiceEditada + 1) + ' editada'
    const campoEdicao = liEditada.locator('.edit')
    await campoEdicao.fill(novoTexto)
    await campoEdicao.press('Enter')

    await expect(tituloEditado).toHaveText(novoTexto)
    await expect(liEditada).not.toHaveClass(/completed/)   // continua pendente
    await expect(liMarcada).toHaveClass(/completed/)       // a outra segue concluída
    await expect(contador).toHaveText('2 items left')
})


test.only('Excluir tarefa', async function ({page}) {
    await page.goto('https://demo.playwright.dev/todomvc/#/')

    const input = page.getByRole('textbox', { name: 'What needs to be done?' })

    for (let i = 1; i <= 3; i++) {
        await input.fill('Tarefa ' + i)
        await input.press('Enter')
    }

    const lis = page.getByTestId('todo-item')
    const contador = page.locator('.todo-count')

    const indiceMarcada = 1
    const indiceEditada = 2

    // Marca uma tarefa como feita
    await page.locator('.toggle').nth(indiceMarcada).click()

    // Edita outra, que continua pendente
    const liMarcada = lis.nth(indiceMarcada)
    const liEditada = lis.nth(indiceEditada)
    const tituloEditado = liEditada.getByTestId('todo-title')

    await tituloEditado.dblclick()

    const novoTexto = 'Tarefa ' + (indiceEditada + 1) + ' editada'
    const campoEdicao = liEditada.locator('.edit')
    await campoEdicao.fill(novoTexto)
    await campoEdicao.press('Enter')

   // await expect(tituloEditado).toHaveText(novoTexto)
 //   await expect(liEditada).not.toHaveClass(/completed/)   // continua pendente
  //  await expect(liMarcada).toHaveClass(/completed/)       // a outra segue concluída
   // await expect(contador).toHaveText('2 items left')


    const views = await page.locator('.view').all()

await views[0].hover()
await views[0].locator('.destroy').click()
await expect(contador).toHaveText('1 item left')


// Forma recomendada (pela acessibilidade e texto exato)
await page.getByRole('link', { name: 'Completed', exact: true }).click();



})

