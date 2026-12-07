// pages/TodoPage.js

class Tarefa {
  constructor(raiz) {
    this.raiz = raiz
    this.titulo = raiz.getByTestId('todo-title')
    this.checkbox = raiz.locator('.toggle')
    this.botaoExcluir = raiz.locator('.destroy')
    this.campoEdicao = raiz.locator('.edit')
    this.view = raiz.locator('.view')
  }

  async marcar() {
    await this.checkbox.check()
  }

  async desmarcar() {
    await this.checkbox.uncheck()
  }

  async editar(novoTexto) {
    await this.titulo.dblclick()
    await this.campoEdicao.fill(novoTexto)
    await this.campoEdicao.press('Enter')
  }

  async excluir() {
    await this.raiz.hover()
    await this.botaoExcluir.click()
  }


}

class Rodape {
  constructor(page) {
    this.raiz = page.locator('footer.footer')

    this.contador = this.raiz.locator('.todo-count')
    this.filtroTodas = this.raiz.getByRole('link', { name: 'All' })
    this.filtroAtivas = this.raiz.getByRole('link', { name: 'Active' })
    this.filtroConcluidas = this.raiz.getByRole('link', { name: 'Completed' })
    this.botaoLimparConcluidas = this.raiz.getByRole('button', { name: 'Clear completed' })
  }

  async filtrarPorTodas() {
    await this.filtroTodas.click()
  }

  async filtrarPorAtivas() {
    await this.filtroAtivas.click()
  }

  async filtrarPorConcluidas() {
    await this.filtroConcluidas.click()
  }

  async limparConcluidas() {
    await this.botaoLimparConcluidas.click()
  }
}

class TodoPage {
  constructor(page) {
    this.page = page
    this.input = page.getByRole('textbox', { name: 'What needs to be done?' })
    this.itens = page.getByTestId('todo-item')
    this.rodape = new Rodape(page)
    this.toggleAll = page.locator('#toggle-all')
  }

  async abrir() {
    await this.page.goto('https://demo.playwright.dev/todomvc/#/')
  }

  async adicionar(titulo) {
    await this.input.fill(titulo)
    await this.input.press('Enter')
  }

  tarefa(indice) {
    return new Tarefa(this.itens.nth(indice))
  }

    async verificarBotoesExcluir(expect) {
  const total = await this.itens.count()

  for (let i = 0; i < total; i++) {
    const tarefa = this.tarefa(i)
    await tarefa.raiz.hover()
    await expect(tarefa.botaoExcluir).toBeVisible()
  }
}
}

module.exports = { TodoPage, Tarefa, Rodape }