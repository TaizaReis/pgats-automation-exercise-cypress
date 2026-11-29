const dadosPadrao = require("../../fixtures/usuario.json");

const seletores = {
  tituloNovoUsuario: ".signup-form h2",
  inputNome: '[data-qa="signup-name"]',
  inputEmail: '[data-qa="signup-email"]',
  botaoSignup: '[data-qa="signup-button"]',
  mensagemErroEmail: 'form[action="/signup"] p',
  radioGeneroMrs: "#id_gender2",
  inputSenha: '[data-qa="password"]',
  selectDia: '[data-qa="days"]',
  selectMes: '[data-qa="months"]',
  selectAno: '[data-qa="years"]',
  checkNewsletter: "#newsletter",
  checkOfertas: "#optin",
  inputPrimeiroNome: '[data-qa="first_name"]',
  inputSobrenome: '[data-qa="last_name"]',
  inputEmpresa: '[data-qa="company"]',
  inputEndereco: '[data-qa="address"]',
  selectPais: '[data-qa="country"]',
  inputEstado: '[data-qa="state"]',
  inputCidade: '[data-qa="city"]',
  inputCep: '[data-qa="zipcode"]',
  inputTelefone: '[data-qa="mobile_number"]',
  botaoCriarConta: '[data-qa="create-account"]',
  tituloContaCriada: '[data-qa="account-created"]',
  botaoContinuar: '[data-qa="continue-button"]',
};

function iniciarCadastro(nome, email) {
  cy.get(seletores.tituloNovoUsuario).should("be.visible");
  cy.get(seletores.inputNome).type(nome);
  cy.get(seletores.inputEmail).type(email);
  cy.get(seletores.botaoSignup).click();
}

function preencherFormularioCompleto(usuario) {
  cy.get(seletores.radioGeneroMrs).check();
  cy.get(seletores.inputSenha).type(usuario.senha || dadosPadrao.senhaPadrao);
  cy.get(seletores.selectDia).select(dadosPadrao.diaNascimento);
  cy.get(seletores.selectMes).select(dadosPadrao.mesNascimento);
  cy.get(seletores.selectAno).select(dadosPadrao.anoNascimento);
  cy.get(seletores.checkNewsletter).check();
  cy.get(seletores.checkOfertas).check();

  cy.get(seletores.inputPrimeiroNome).type(usuario.primeiroNome);
  cy.get(seletores.inputSobrenome).type(usuario.sobrenome);
  cy.get(seletores.inputEmpresa).type(dadosPadrao.empresa);
  cy.get(seletores.inputEndereco).type(dadosPadrao.endereco);
  cy.get(seletores.selectPais).select(dadosPadrao.pais);
  cy.get(seletores.inputEstado).type(dadosPadrao.estado);
  cy.get(seletores.inputCidade).type(dadosPadrao.cidade);
  cy.get(seletores.inputCep).type(dadosPadrao.cep);
  cy.get(seletores.inputTelefone).type(dadosPadrao.telefone);

  cy.get(seletores.botaoCriarConta).click();
}

function verificarCadastroSucesso() {
  cy.get(seletores.tituloContaCriada)
    .should("be.visible")
    .and("contain.text", "Account Created!");
  cy.get(seletores.botaoContinuar).click();
}

function verificarErroEmailExistente() {
  cy.get(seletores.mensagemErroEmail)
    .should("be.visible")
    .and("contain.text", "Email Address already exist!");
}

module.exports = {
  iniciarCadastro,
  preencherFormularioCompleto,
  verificarCadastroSucesso,
  verificarErroEmailExistente,
};