
const { test, expect } = require('@playwright/test')
const { TodoPage } = require('../../pages/ToDoMVC.js')

// precisa ser o numero maior

const numeroTestes = 5;

// precisam ser diferentes

let tarefaConcluir = 1;

let tarefaEditar = 2;

let tarefaExcluir = 0;

// calcula o contador esperado
function contadorEsperado(total, concluidas = 0) {
  return `${total - concluidas} items left`
}

test.describe('Com mais tarefas', () => {
  let todo

  test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page)
    await todo.abrir()

    for (let i = 1; i <= numeroTestes; i++) {
      await todo.adicionar('Tarefa ' + i)
    }
  })

  test('Verificar contador', async () => {
    await expect(todo.rodape.contador)
      .toHaveText(contadorEsperado(numeroTestes))
  })

  test('Marcar como concluída', async () => {

    const tarefa = todo.tarefa(tarefaConcluir)
    await tarefa.marcar()

    await expect(tarefa.raiz).toHaveClass(/completed/)
    await expect(todo.rodape.contador)
      .toHaveText(contadorEsperado(numeroTestes, 1))

  })

  test('Editar com duplo clique', async () => {

    const tarefa = todo.tarefa(tarefaEditar)
    const novoTexto = `Tarefa ${tarefaEditar + 1} editada`

    await tarefa.editar(novoTexto)

    await expect(tarefa.titulo).toHaveText(novoTexto)
    await expect(todo.rodape.contador)
      .toHaveText(contadorEsperado(numeroTestes))

  })

  test('Tarefa excluir', async () => {
    await todo.tarefa(tarefaExcluir).excluir();

    await expect(todo.rodape.contador)
      .toHaveText(contadorEsperado(numeroTestes - 1))

  })

  test.describe('Filtros', () => {
    // Roda depois do beforeEach de fora (5 tarefas criadas)
    test.beforeEach(async () => {
      await todo.adicionar('Tarefa 6')

      await todo.tarefa(1).marcar()   // Tarefa 2
      await todo.tarefa(3).marcar()   // Tarefa 4
    })

    test('Filtro All', async () => {
      await todo.rodape.filtrarPorTodas()

      await expect(todo.itens).toHaveCount(numeroTestes + 1)
      await expect(todo.rodape.contador)
        .toHaveText(contadorEsperado(numeroTestes + 1, 2))
      await expect(todo.rodape.filtroTodas).toHaveClass(/selected/)

      await todo.verificarBotoesExcluir(expect)

    })

    test('Filtro Active', async () => {
      await todo.rodape.filtrarPorAtivas()

      await expect(todo.itens).toHaveText([
        'Tarefa 1',
        'Tarefa 3',
        'Tarefa 5',
        'Tarefa 6'
      ])

      await expect(todo.rodape.contador)
        .toHaveText(contadorEsperado(numeroTestes + 1, 2))
      await expect(todo.rodape.filtroAtivas).toHaveClass(/selected/)

      await todo.verificarBotoesExcluir(expect)

    })

    test('Filtro Completed', async () => {
      await todo.rodape.filtrarPorConcluidas()

      await expect(todo.itens).toHaveText(['Tarefa 2', 'Tarefa 4'])

      await expect(todo.rodape.contador)
        .toHaveText(contadorEsperado(numeroTestes + 1, 2))
      await expect(todo.rodape.filtroConcluidas).toHaveClass(/selected/)

      await todo.verificarBotoesExcluir(expect)

    })
  })

  test('Clear completed', async () => {
  await todo.tarefa(1).marcar()

  await todo.rodape.limparConcluidas()

  // Verifica se a tarefa concluída foi removida
  await expect(todo.itens).toHaveCount(numeroTestes - 1)

  // Verifica se restaram apenas tarefas ativas
  await expect(todo.rodape.contador)
    .toHaveText(contadorEsperado(numeroTestes - 1))

  // Verifica se o botão Clear completed desapareceu
  await expect(todo.rodape.botaoLimparConcluidas).toBeHidden()
})

test.describe('Finalizar todas', async () => { 
  test.beforeEach(async () => {
  await todo.toggleAll.click()
  await expect(todo.rodape.contador).toHaveText('0 items left')
  await expect(todo.itens).toHaveClass(/completed/)
})
  

}
)

})
