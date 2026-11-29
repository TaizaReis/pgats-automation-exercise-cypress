const seletores = {
  tituloLogin: ".login-form h2",
  inputEmail: '[data-qa="login-email"]',
  inputSenha: '[data-qa="login-password"]',
  botaoLogin: '[data-qa="login-button"]',
  mensagemErro: 'form[action="/login"] p',
};

function preencherLogin(email, senha) {
  cy.get(seletores.tituloLogin).should("be.visible");
  cy.get(seletores.inputEmail).type(email);
  cy.get(seletores.inputSenha).type(senha);
  cy.get(seletores.botaoLogin).click();
}

function verificarErroLogin() {
  cy.get(seletores.mensagemErro)
    .should("be.visible")
    .and("contain.text", "Your email or password is incorrect!");
}

function verificarTelaLogin() {
  cy.get(seletores.tituloLogin)
    .should("be.visible")
    .and("contain.text", "Login to your account");
}

module.exports = {
  preencherLogin,
  verificarErroLogin,
  verificarTelaLogin,
};