const seletores = {
  linkLoginCadastro: 'a[href="/login"]',
  linkLogout: 'a[href="/logout"]',
  linkProdutos: 'a[href="/products"]',
  linkCarrinho: 'header a[href="/view_cart"]',
  usuarioLogado: "a b",
  tituloNewsletter: ".single-widget h2",
  inputNewsletter: "#susbscribe_email",
  botaoNewsletter: "#subscribe",
  mensagemSucessoNewsletter: "#success-subscribe",
};

function irParaLoginCadastro() {
  cy.get(seletores.linkLoginCadastro).click();
}

function irParaProdutos() {
  cy.get(seletores.linkProdutos).click();
}

function irParaCarrinho() {
  cy.get(seletores.linkCarrinho).click();
}

function efetuarLogout() {
  cy.get(seletores.linkLogout).should("be.visible").click();
}

function verificarUsuarioLogado(nomeUsuario) {
  cy.get(seletores.usuarioLogado)
    .should("be.visible")
    .and("have.text", nomeUsuario);
}

function verificarUsuarioDeslogado() {
  cy.url().should("include", "/login");
  cy.get(seletores.linkLogout).should("not.exist");
}

function assinarNewsletter(email) {
  cy.get(seletores.tituloNewsletter)
    .scrollIntoView()
    .should("be.visible")
    .and("contain.text", "Subscription");
  cy.get(seletores.inputNewsletter).type(email);
  cy.get(seletores.botaoNewsletter).click();
}

function verificarNewsletterSucesso() {
  cy.get(seletores.mensagemSucessoNewsletter)
    .should("be.visible")
    .and("contain.text", "You have been successfully subscribed!");
}

module.exports = {
  irParaLoginCadastro,
  irParaProdutos,
  irParaCarrinho,
  efetuarLogout,
  verificarUsuarioLogado,
  verificarUsuarioDeslogado,
  assinarNewsletter,
  verificarNewsletterSucesso,
};