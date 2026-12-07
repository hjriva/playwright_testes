const { test, expect } = require('@playwright/test')
const { TodoPage } = require('../../pages/ToDoMVC.js')

const numeroTestes = 5

const tarefaConcluir = 1
const tarefaEditar = 2
const tarefaExcluir = 0

function contadorEsperado(total, concluidas = 0) {
  const restantes = total - concluidas
  return `${restantes} ${restantes === 1 ? 'item' : 'items'} left`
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
    await expect(todo.rodape.contador).toHaveText(contadorEsperado(numeroTestes))
  })

  test('Marcar como concluída', async () => {
    const tarefa = todo.tarefa(tarefaConcluir)
    await tarefa.marcar()

    await expect(tarefa.raiz).toHaveClass(/completed/)
    await expect(todo.rodape.contador).toHaveText(contadorEsperado(numeroTestes, 1))
  })

  test('Editar com duplo clique', async () => {
    const tarefa = todo.tarefa(tarefaEditar)
    const novoTexto = `Tarefa ${tarefaEditar + 1} editada`

    await tarefa.editar(novoTexto)

    await expect(tarefa.titulo).toHaveText(novoTexto)
    await expect(todo.rodape.contador).toHaveText(contadorEsperado(numeroTestes))
  })

  test('Tarefa excluir', async () => {
    await todo.tarefa(tarefaExcluir).excluir()

    await expect(todo.rodape.contador).toHaveText(contadorEsperado(numeroTestes - 1))
  })

   test.describe('Filtros', () => {
    test.beforeEach(async () => {
      await todo.adicionar('Tarefa 6')
      await todo.tarefa(1).marcar()
      await todo.tarefa(3).marcar()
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

    await expect(todo.itens).toHaveCount(numeroTestes - 1)
    await expect(todo.rodape.contador).toHaveText(contadorEsperado(numeroTestes - 1))
    await expect(todo.rodape.botaoLimparConcluidas).toBeHidden()
  })

  test.describe('Finalizar todas', () => {
    test.beforeEach(async () => {
      await todo.toggleAll.check()
    })

    test('Todas ficam concluídas', async () => {
      await expect(todo.itens).toHaveClass(Array(numeroTestes).fill(/completed/))
      await expect(todo.rodape.contador).toHaveText('0 items left')
    })

    test('Filtro Completed', async () => {
      await todo.rodape.filtrarPorConcluidas()

      await expect(todo.itens).toHaveCount(numeroTestes)
      await expect(todo.rodape.contador).toHaveText('0 items left')
    })

    test('Filtro Active', async () => {
      await todo.rodape.filtrarPorAtivas()

      await expect(todo.itens).toHaveCount(0)
      await expect(todo.rodape.contador).toHaveText('0 items left')
    })
  })
})