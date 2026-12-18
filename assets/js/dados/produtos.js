/* CATÁLOGO — um registro por produto.
 * situacao:
 *   'disponivel'          à venda
 *   'em-desenvolvimento'  aparece em cinza com o aviso "em breve"; só é vendido na versão de teste
 *   'indisponivel'        aparece em cinza com "sem estoque ou fora do catálogo"; nunca é vendido
 * precoTeste=true: o preço é o valor de teste, não o preço real.
 * imagem.tipo='foto-em-breve': imagem genérica "FOTO EM BREVE" (a mesma do loja_ardos_beta); sem valor exibido.
 * Para trocar a foto: substituir o arquivo em assets/img/produtos/ com o mesmo nome
 * (ou mudar "imagem.src") e trocar "imagem.tipo" para "foto".
 * Lançamento: lancamento=true põe o produto no hero da página inicial e dá ao cartão a classe
 *   card_lancamento. Com mais de um lançamento, o hero alterna as fotos em carrossel.
 * Mais fotos: preencher "fotos" com { src, alt } (arquivos em assets/img/produtos/).
 * A página mostra LOJA.config.fotosPorProduto espaços; os vazios aparecem como "Foto em breve".
 * Para definir o preço: preencher "precoCentavos" (ex.: 18800 = R$ 188,00).
 *
 * campos: o que o comprador informa por peça/pessoa
 *   tamanho   tamanho da peça principal (camisa, calção, calça, agasalho)
 *   nome      nome na peça
 *   numero    número na peça (até 3 dígitos, como no Portal Champions)
 *   posicao   posição no time
 *   tamCalcao tamanho do calção do kit ("igual à camisa" por padrão)
 *   variante  cor/variante
 * personalizacaoConfirmada=false: os campos de personalização são proposta; confirmar com o Design.
 */
window.LOJA = window.LOJA || {};
window.LOJA.categorias = Object.freeze({
  kits: 'Kits',
  camisas: 'Camisas',
  'parte-de-baixo': 'Calções e calças',
  agasalhos: 'Agasalhos'
});

window.LOJA.produtos = Object.freeze([
  {
    slug: 'kit-oficial-everest',
    ref: 'KT · MC + CL',
    nome: 'Kit Oficial Colégio Everest × ARDOS',
    categoria: 'kits',
    resumo: 'Uniforme Premium: Camisa manga curta e calção Everest. JÁ DISPONÍVEL! Produto em lançamento, arte oficial do Colégio Everest temporada 2027.',
    descricao: 'Uniforme Premium: Camisa manga curta e calção Everest. JÁ DISPONÍVEL! Produto em lançamento, arte oficial do Colégio Everest temporada 2027. Camisa manga curta e calção personalizados com nome e número.',
    composicao: ['Camisa manga curta (MC)', 'Calção (CL)'],
    imagem: { src: 'kit-oficial-everest.webp', tipo: 'arte', fundo: 'claro',
      alt: 'Kit oficial: camisa azul-marinho com pinceladas bordô e brancas, frente e costas com nome e número 6, e calção azul-marinho com número 6.' },
    selo: 'Lançado na escola',
    lancamento: true,             // aparece no hero da página inicial (vários = carrossel)
    situacao: 'disponivel',
    fotos: [],
    precoCentavos: 22000,           // R$ 220,00 (Rafael, 18/12/2026 11:27; igual ao loja_ardos_beta 001.31)
    precoTeste: false,
    campos: ['tamanho', 'nome', 'numero', 'posicao', 'tamCalcao', 'variante'],
    rotuloTamanho: 'Camisa',
    variantes: ['PADRÃO DA ARTE'],
    personalizacaoConfirmada: true,
    destaque: true
  },
  {
    slug: 'kit-manga-longa',
    ref: 'KT · ML + CL',
    nome: 'Kit Manga Longa',
    categoria: 'kits',
    resumo: 'Camisa manga longa e calção para treinos e jogos em dias frios.',
    descricao: 'Camisa manga longa e calção com a identidade do Colégio Everest. A arte final segue o padrão aprovado pela escola.',
    composicao: ['Camisa manga longa (ML)', 'Calção (CL)'],
    situacao: 'em-desenvolvimento',
    imagem: { src: '_foto-em-breve.webp', tipo: 'foto-em-breve', alt: 'Foto em breve' },
    fotos: [],
    precoCentavos: null,           // lançamento futuro: sem valor na vitrine
    precoTeste: false,
    campos: ['tamanho', 'nome', 'numero', 'posicao', 'tamCalcao', 'variante'],
    rotuloTamanho: 'Camisa',
    variantes: ['PADRÃO DA ARTE'],
    personalizacaoConfirmada: false
  },
  {
    slug: 'camisa-babylook',
    ref: 'BL',
    nome: 'Camisa Babylook',
    categoria: 'camisas',
    resumo: 'Camisa de modelagem feminina, manga curta.',
    descricao: 'Camisa babylook com a identidade do Colégio Everest, para atletas e torcida.',
    composicao: ['Camisa babylook (BL)'],
    situacao: 'em-desenvolvimento',
    imagem: { src: '_foto-em-breve.webp', tipo: 'foto-em-breve', alt: 'Foto em breve' },
    fotos: [],
    precoCentavos: null,           // lançamento futuro: sem valor na vitrine
    precoTeste: false,
    campos: ['tamanho', 'nome', 'numero', 'variante'],
    rotuloTamanho: 'Tamanho',
    variantes: ['PADRÃO DA ARTE'],
    personalizacaoConfirmada: false
  },
  {
    slug: 'camisa-regata',
    ref: 'REG',
    nome: 'Camisa Regata',
    categoria: 'camisas',
    resumo: 'Regata leve para basquete, vôlei e treinos.',
    descricao: 'Regata com a identidade do Colégio Everest, para modalidades de quadra e treinos.',
    composicao: ['Regata (REG)'],
    situacao: 'em-desenvolvimento',
    imagem: { src: '_foto-em-breve.webp', tipo: 'foto-em-breve', alt: 'Foto em breve' },
    fotos: [],
    precoCentavos: null,           // lançamento futuro: sem valor na vitrine
    precoTeste: false,
    campos: ['tamanho', 'nome', 'numero', 'posicao', 'variante'],
    rotuloTamanho: 'Tamanho',
    variantes: ['PADRÃO DA ARTE'],
    personalizacaoConfirmada: false
  },
  {
    slug: 'calcao',
    ref: 'CL',
    nome: 'Calção',
    categoria: 'parte-de-baixo',
    resumo: 'Calção avulso para completar o uniforme.',
    descricao: 'Calção esportivo com a identidade do Colégio Everest, vendido separadamente.',
    composicao: ['Calção (CL)'],
    situacao: 'em-desenvolvimento',
    imagem: { src: '_foto-em-breve.webp', tipo: 'foto-em-breve', alt: 'Foto em breve' },
    fotos: [],
    precoCentavos: null,           // lançamento futuro: sem valor na vitrine
    precoTeste: false,
    campos: ['tamanho', 'numero', 'variante'],
    rotuloTamanho: 'Tamanho',
    variantes: ['PADRÃO DA ARTE'],
    personalizacaoConfirmada: false
  },
  {
    slug: 'calca',
    ref: 'CA',
    nome: 'Calça',
    categoria: 'parte-de-baixo',
    resumo: 'Calça de agasalho com punho no tornozelo.',
    descricao: 'Calça para aquecimento e uso no dia a dia esportivo, com a identidade do Colégio Everest.',
    composicao: ['Calça (CA)'],
    situacao: 'em-desenvolvimento',
    imagem: { src: '_foto-em-breve.webp', tipo: 'foto-em-breve', alt: 'Foto em breve' },
    fotos: [],
    precoCentavos: null,           // lançamento futuro: sem valor na vitrine
    precoTeste: false,
    campos: ['tamanho', 'variante'],
    rotuloTamanho: 'Tamanho',
    variantes: ['PADRÃO DA ARTE'],
    personalizacaoConfirmada: false
  },
  {
    slug: 'corta-vento',
    ref: 'CV',
    nome: 'Corta-vento',
    categoria: 'agasalhos',
    resumo: 'Jaqueta corta-vento com capuz e zíper frontal.',
    descricao: 'Corta-vento com capuz para treinos, viagens e torcida, com a identidade do Colégio Everest.',
    composicao: ['Corta-vento (CV)'],
    situacao: 'em-desenvolvimento',
    imagem: { src: '_foto-em-breve.webp', tipo: 'foto-em-breve', alt: 'Foto em breve' },
    fotos: [],
    precoCentavos: null,           // lançamento futuro: sem valor na vitrine
    precoTeste: false,
    campos: ['tamanho', 'nome', 'variante'],
    rotuloTamanho: 'Tamanho',
    variantes: ['PADRÃO DA ARTE'],
    personalizacaoConfirmada: false
  }
]);
