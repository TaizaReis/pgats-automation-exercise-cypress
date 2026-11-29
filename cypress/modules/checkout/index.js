const dadosPagamento = require("../../fixtures/pagamento.json");

const seletores = {
  enderecoEntrega: "#address_delivery",
  revisaoPedido: "#cart_info",
  campoComentario: 'textarea[name="message"]',
  botaoFinalizarPedido: 'a[href="/payment"]',
  inputNomeCartao: '[data-qa="name-on-card"]',
  inputNumeroCartao: '[data-qa="card-number"]',
  inputCvc: '[data-qa="cvc"]',
  inputMesExpiracao: '[data-qa="expiry-month"]',
  inputAnoExpiracao: '[data-qa="expiry-year"]',
  botaoPagarConfirmar: '[data-qa="pay-button"]',
  tituloPedidoConfirmado: '[data-qa="order-placed"]',
};

function revisarPedidoEAvancar() {
  cy.get(seletores.enderecoEntrega).should("be.visible");
  cy.get(seletores.revisaoPedido).should("be.visible");
  cy.get(seletores.campoComentario).type(dadosPagamento.comentarioPedido);
  cy.get(seletores.botaoFinalizarPedido).click();
}

function preencherPagamentoEConfirmar() {
  cy.get(seletores.inputNomeCartao).type(dadosPagamento.nomeCartao);
  cy.get(seletores.inputNumeroCartao).type(dadosPagamento.numeroCartao);
  cy.get(seletores.inputCvc).type(dadosPagamento.cvc);
  cy.get(seletores.inputMesExpiracao).type(dadosPagamento.mesExpiracao);
  cy.get(seletores.inputAnoExpiracao).type(dadosPagamento.anoExpiracao);
  cy.get(seletores.botaoPagarConfirmar).click();
}

function verificarPedidoConfirmado() {
  cy.get(seletores.tituloPedidoConfirmado)
    .should("be.visible")
    .and("contain.text", "Order Placed!");
}

module.exports = {
  revisarPedidoEAvancar,
  preencherPagamentoEConfirmar,
  verificarPedidoConfirmado,
};