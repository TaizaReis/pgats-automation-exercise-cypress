const { faker } = require("@faker-js/faker");
const menu = require("../modules/menu");
const cadastro = require("../modules/cadastro");
const login = require("../modules/login");
const produtos = require("../modules/produtos");
const carrinho = require("../modules/carrinho");
const checkout = require("../modules/checkout");
const dadosPadrao = require("../fixtures/usuario.json");

function gerarUsuarioFake() {
  const primeiroNome = faker.person.firstName();
  const sobrenome = faker.person.lastName();
  return {
    nome: `${primeiroNome} ${sobrenome}`,
    primeiroNome,
    sobrenome,
    email: `pgats_${Date.now()}_${faker.string.alphanumeric(5)}@teste.com`,
    senha: dadosPadrao.senhaPadrao,
  };
}

describe("Trabalho Final - Automation Exercise", () => {
  let usuarioCadastrado;

  before(() => {
    usuarioCadastrado = gerarUsuarioFake();
    cy.visit("/");
    menu.irParaLoginCadastro();
    cadastro.iniciarCadastro(usuarioCadastrado.nome, usuarioCadastrado.email);
    cadastro.preencherFormularioCompleto(usuarioCadastrado);
    cadastro.verificarCadastroSucesso();
    menu.efetuarLogout();
  });

  beforeEach(() => {
    cy.visit("/");
  });

  it("TC 1 - Cadastrar novo usuário com sucesso", () => {
    const novoUsuario = gerarUsuarioFake();
    menu.irParaLoginCadastro();
    cadastro.iniciarCadastro(novoUsuario.nome, novoUsuario.email);
    cadastro.preencherFormularioCompleto(novoUsuario);
    cadastro.verificarCadastroSucesso();
    menu.verificarUsuarioLogado(novoUsuario.nome);
  });

  it("TC 2 - Efetuar login com e-mail e senha válidos", () => {
    menu.irParaLoginCadastro();
    login.preencherLogin(usuarioCadastrado.email, usuarioCadastrado.senha);
    menu.verificarUsuarioLogado(usuarioCadastrado.nome);
  });

  it("TC 3 - Tentar efetuar login com credenciais inválidas", () => {
    menu.irParaLoginCadastro();
    login.preencherLogin("invalido@teste.com", "senhaErrada123");
    login.verificarErroLogin();
  });

  it("TC 4 - Efetuar logout do usuário", () => {
    menu.irParaLoginCadastro();
    login.preencherLogin(usuarioCadastrado.email, usuarioCadastrado.senha);
    menu.verificarUsuarioLogado(usuarioCadastrado.nome);
    menu.efetuarLogout();
    menu.verificarUsuarioDeslogado();
    login.verificarTelaLogin();
  });

  it("TC 5 - Tentar cadastrar usuário com e-mail já existente", () => {
    menu.irParaLoginCadastro();
    cadastro.iniciarCadastro(usuarioCadastrado.nome, usuarioCadastrado.email);
    cadastro.verificarErroEmailExistente();
  });

  it("TC 8 - Verificar todos os produtos e detalhes do produto", () => {
    menu.irParaProdutos();
    produtos.verificarPaginaTodosProdutos();
    produtos.abrirPrimeiroProduto();
    produtos.verificarDetalhesProduto();
  });

  it("TC 9 - Pesquisar produto com sucesso", () => {
    menu.irParaProdutos();
    produtos.verificarPaginaTodosProdutos();
    produtos.buscarProduto("Top");
    produtos.verificarResultadoBusca();
  });

  it("TC 10 - Verificar inscrição na newsletter da página inicial", () => {
    menu.assinarNewsletter(`newsletter_${Date.now()}@teste.com`);
    menu.verificarNewsletterSucesso();
  });

  it("TC 15 - Realizar pedido registrando conta antes do checkout", () => {
    const novoUsuario = gerarUsuarioFake();
    menu.irParaLoginCadastro();
    cadastro.iniciarCadastro(novoUsuario.nome, novoUsuario.email);
    cadastro.preencherFormularioCompleto(novoUsuario);
    cadastro.verificarCadastroSucesso();
    menu.verificarUsuarioLogado(novoUsuario.nome);

    menu.irParaProdutos();
    produtos.adicionarPrimeiroProdutoAoCarrinho();
    carrinho.verificarPaginaCarrinho();
    carrinho.prosseguirParaCheckout();
    checkout.revisarPedidoEAvancar();
    checkout.preencherPagamentoEConfirmar();
    checkout.verificarPedidoConfirmado();
  });

  it("TC 16 - Realizar pedido efetuando login antes do checkout", () => {
    menu.irParaLoginCadastro();
    login.preencherLogin(usuarioCadastrado.email, usuarioCadastrado.senha);
    menu.verificarUsuarioLogado(usuarioCadastrado.nome);

    menu.irParaProdutos();
    produtos.adicionarPrimeiroProdutoAoCarrinho();
    carrinho.verificarPaginaCarrinho();
    carrinho.prosseguirParaCheckout();
    checkout.revisarPedidoEAvancar();
    checkout.preencherPagamentoEConfirmar();
    checkout.verificarPedidoConfirmado();
  });
});