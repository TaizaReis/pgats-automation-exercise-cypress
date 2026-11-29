const seletores = {
  tabelaCarrinho: "#cart_info_table",
  botaoProsseguirCheckout: ".check_out",
};

function verificarPaginaCarrinho() {
  cy.url().should("include", "/view_cart");
  cy.get(seletores.tabelaCarrinho).should("be.visible");
}

function prosseguirParaCheckout() {
  cy.get(seletores.botaoProsseguirCheckout).should("be.visible").click();
}

module.exports = {
  verificarPaginaCarrinho,
  prosseguirParaCheckout,
};