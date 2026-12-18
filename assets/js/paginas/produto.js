/* PÁGINA DO PRODUTO — lê o produto do endereço (produto.html#<slug>, ou ?p=<slug>), mostra e monta a grade de pessoas */
(function () {
  'use strict';
  const LOJA = window.LOJA;
  const { el, $, $$ } = LOJA;

  const slug = decodeURIComponent(location.hash.slice(1)) || new URLSearchParams(location.search).get('p') || '';
  window.addEventListener('hashchange', () => location.reload());
  const produto = LOJA.produtoPorSlug(slug);
  if (!produto) { $('[data-nao-encontrado]').hidden = false; document.title = 'Produto não encontrado · Loja Everest × ARDOS'; return; }

  // Conteúdo do produto
  $('[data-produto]').hidden = false;
  document.title = `${produto.nome} · Loja oficial Colégio Everest × ARDOS`;
  $('[data-trilha-atual]').textContent = produto.nome;
  $('[data-ref]').textContent = `REF ${produto.ref} · ${LOJA.categorias[produto.categoria]}`;
  $('[data-nome]').textContent = produto.nome;
  $('[data-descricao]').textContent = produto.descricao;
  produto.composicao.forEach(c => $('[data-composicao]').append(el('li', { text: c })));
  // grade_ardos · galeria (fotos, miniaturas e zoom)
  LOJA.gradeArdos.galeria.montar(produto);
  $('[data-foto-aviso]').textContent = produto.imagem.tipo === 'foto-em-breve'
    ? 'Foto do produto em breve.'
    : produto.imagem.tipo === 'mockup'
      ? 'Imagem ilustrativa (mockup neutro). A foto do produto com a arte do Colégio Everest entra aqui.'
      : 'Imagem ilustrativa. A produção segue a arte aprovada.';
  const preco = $('[data-preco]');
  preco.textContent = LOJA.textoPreco(produto) + (Number.isInteger(produto.precoCentavos) ? (produto.composicao.length > 1 ? ' o kit' : ' por peça') : '');
  if (!Number.isInteger(produto.precoCentavos) || produto.precoTeste) preco.classList.add('preco--pendente');
  const M = LOJA.config.mensagens; const situacao = $('[data-situacao]');
  if (produto.situacao === 'em-desenvolvimento') { situacao.hidden = false; situacao.textContent = `${M.emDesenvolvimento}. ${M.emDesenvolvimentoDetalhe}` + (LOJA.podeVender(produto) ? ' Nesta versão de teste, você já pode montar o pedido.' : ''); }
  if (produto.situacao === 'indisponivel') { situacao.hidden = false; situacao.textContent = M.indisponivel + '.'; }
  if (!LOJA.podeVender(produto)) { $('[data-montar]').hidden = true; }
  $('[data-aviso-personalizacao]').hidden = produto.personalizacaoConfirmada;

  // grade_ardos · tabela de medidas (painel) e grade do pedido (tamanhos + lista por atleta)
  LOJA.gradeArdos.medidas.ligarHud();
  const grade = LOJA.gradeArdos.pedido.montar(produto);

  // Carrinho (fora do grade_ardos: regra de compra da loja)
  const erros = $('[data-erros]');
  const sucesso = $('[data-sucesso]');
  $('[data-colocar]').addEventListener('click', () => {
    const { lista, mensagens } = grade.validar();
    if (mensagens.length) { erros.textContent = mensagens.join('\n'); sucesso.textContent = ''; return; }
    LOJA.carrinho.adicionar({ tipo: 'individual', slug: produto.slug, unidades: lista });
    grade.recomecar();
    sucesso.textContent = '';
    sucesso.append(`${lista.length} ${lista.length === 1 ? 'peça adicionada' : 'peças adicionadas'} ao carrinho. `,
      el('a', { href: 'carrinho.html', text: 'Ir para o carrinho' }));
    sucesso.setAttribute('tabindex', '-1'); sucesso.focus();
  });
})();
