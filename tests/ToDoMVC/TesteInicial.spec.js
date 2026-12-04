const { test, expect } = require('@playwright/test')
const { TodoPage } = require('../../pages/ToDoMVC.js')

test('Filtro Ativas mostra só pendentes', async ({ page }) => {
  const todo = new TodoPage(page)
  await todo.abrir()

  for (let i = 1; i <= 3; i++) {
    await todo.adicionar('Tarefa ' + i)
  }

  await todo.tarefa(0).marcar()
  await todo.rodape.filtrarPorAtivas()

  await expect(todo.itens).toHaveText(['Tarefa 2', 'Tarefa 3'])
  await expect(todo.rodape.contador).toHaveText('2 items left')
})