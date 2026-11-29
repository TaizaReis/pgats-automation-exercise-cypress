const seletores = {
  tituloPagina: ".title.text-center",
  listaProdutos: ".features_items",
  itensProduto: ".features_items .product-image-wrapper",
  verPrimeiroProduto: '.choose a[href*="/product_details/"]',
  detalhesContainer: ".product-information",
  nomeProduto: ".product-information h2",
  precoProduto: ".product-information span span",
  inputBusca: "#search_product",
  botaoBusca: "#submit_search",
  botaoAdicionarCarrinho: ".productinfo .add-to-cart",
  linkVerCarrinhoModal: '#cartModal a[href="/view_cart"]',
};

function verificarPaginaTodosProdutos() {
  cy.url().should("include", "/products");
  cy.get(seletores.tituloPagina)
    .should("be.visible")
    .and("contain.text", "All Products");
  cy.get(seletores.listaProdutos).should("be.visible");
}

function abrirPrimeiroProduto() {
  cy.get(seletores.verPrimeiroProduto).first().click();
}

function verificarDetalhesProduto() {
  cy.url().should("include", "/product_details/");
  cy.get(seletores.nomeProduto).should("be.visible");
  cy.get(seletores.precoProduto).should("be.visible");
  cy.get(seletores.detalhesContainer)
    .should("contain.text", "Category:")
    .and("contain.text", "Availability:")
    .and("contain.text", "Condition:")
    .and("contain.text", "Brand:");
}

function buscarProduto(termo) {
  cy.get(seletores.inputBusca).type(termo);
  cy.get(seletores.botaoBusca).click();
}

function verificarResultadoBusca() {
  cy.get(seletores.tituloPagina)
    .should("be.visible")
    .and("contain.text", "Searched Products");
  cy.get(seletores.itensProduto).should("have.length.greaterThan", 0);
}

function adicionarPrimeiroProdutoAoCarrinho() {
  cy.get(seletores.botaoAdicionarCarrinho).first().click();
  cy.get(seletores.linkVerCarrinhoModal).should("be.visible").click();
}

module.exports = {
  verificarPaginaTodosProdutos,
  abrirPrimeiroProduto,
  verificarDetalhesProduto,
  buscarProduto,
  verificarResultadoBusca,
  adicionarPrimeiroProdutoAoCarrinho,
};