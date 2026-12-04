//Adicionar 1 tarefa e verificar se criou lista e contador
const { test, expect } = require('@playwright/test')
const { TodoPage } = require('../../pages/ToDoMVC.js')

// Fora de qualquer describe: cenário com 1 tarefa
test('1 Adicionar tarefa', async ({ page }) => {
  const todo = new TodoPage(page)
  await todo.abrir()
  await todo.adicionar('Tarefa 1')
  

await expect(todo.itens).toHaveCount(1)
  await expect(todo.itens).toHaveText(['Tarefa 1'])
  await expect(todo.rodape.contador).toHaveText('1 item left')

})

