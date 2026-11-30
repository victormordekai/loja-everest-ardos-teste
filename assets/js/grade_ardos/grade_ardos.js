/* grade_ardos · v1.2.0 — componente do design system da loja (decisão de Victor, 30/11/2026)
 *
 * grade_ardos é a arquitetura da página do produto:
 *   galeria.js        foto principal, miniaturas ("Foto em breve") e zoom por mouse ou toque
 *   grade_pedido.js   tamanhos clicáveis (inclui, conta, segura para remover), dica flutuante,
 *                     ligação com a lista por atleta, resumo, rascunho e "Desfazer"
 *   lista_atletas.js  linha por atleta: tamanho, nome, número, posição, calção, variante
 *   tabela_medidas.js tabelas Infantil / Adulto / Feminino, no painel (HUD) e na página própria
 *   grade_ardos.css   diagramação e estados de tudo acima, e o selo do anúncio (.selo-anuncio)
 *
 * Fica FORA do grade_ardos: a animação do cartão do produto na vitrine (versionada por página
 * ou tipo de produto, em loja.css e paginas/inicio.js).
 *
 * Este arquivo carrega primeiro e só cria o espaço de nomes e a versão.
 */
(function () {
  'use strict';
  const LOJA = window.LOJA = window.LOJA || {};
  LOJA.gradeArdos = LOJA.gradeArdos || {};
  LOJA.gradeArdos.versao = 'v1.2.0';
  LOJA.gradeArdos.nome = 'grade_ardos';
})();
