# grade_ardos · v1.2.0

Componente do design system da Loja oficial Colégio Everest × ARDOS.
Nome e escopo definidos por Victor em 30/11/2026.

## O que é

`grade_ardos` é a arquitetura da página do produto: tudo o que leva a pessoa da foto da peça até a grade pronta do pedido.

| Parte | O que faz | Arquivo |
|---|---|---|
| Núcleo | Espaço de nomes `LOJA.gradeArdos`, nome e versão | `assets/js/grade_ardos/grade_ardos.js` |
| Galeria | Foto principal, miniaturas (espaços vazios com "Foto em breve") e zoom por mouse ou toque | `assets/js/grade_ardos/galeria.js` |
| Grade do pedido | Tamanhos clicáveis Infantil → Adulto → Feminino; contador sobrescrito (M², M³…); segurar para remover (vermelho, bolinha ×, tremida, Desfazer); dica flutuante; ligação com a lista por atleta; resumo; rascunho no navegador | `assets/js/grade_ardos/grade_pedido.js` |
| Lista por atleta | Linha por pessoa: tamanho, nome, número, posição, calção, cor/variante; validação; leitura para rascunho | `assets/js/grade_ardos/lista_atletas.js` |
| Tabela de medidas | Infantil / Adulto / Feminino (abrir uma fecha a anterior), no painel (HUD) e em página própria, com rolagem horizontal e primeira coluna fixa no celular | `assets/js/grade_ardos/tabela_medidas.js` |
| Diagramação | Layout produto/galeria, pedido em largura total, estados dos tamanhos, lista por atleta, HUD e tabelas | `assets/css/grade_ardos.css` |
| Selo do anúncio | Pílula de descrição ("Imagem ilustrativa", "Lançado na escola"): fica acima do cartão, alinhada à esquerda, encostando só no canto da foto, sem cobrir o produto; igual em celular e computador. Uso: `<span class="selo-anuncio">` (ou `selo-anuncio--oficial`) como filho direto do cartão, que precisa de `position: relative` e `overflow: visible` | `assets/css/grade_ardos.css` |

## O que fica fora

- **Animação do cartão do produto na vitrine** (entrada em cascata, inclinação, brilho, faixa): continua em `loja.css` e `paginas/inicio.js`, para ser versionada por página ou por tipo de produto.
- **Regra de compra** (botão "Adicionar ao carrinho", carrinho, divisão de pagamento): é da loja (`paginas/produto.js`, `nucleo/carrinho.js`, `nucleo/divisao.js`).
- **Dados**: catálogo (`dados/produtos.js`), medidas (`dados/medidas.js`) e configuração (`config.js`) alimentam o componente, mas não fazem parte dele.

## Como usar numa página

1. Carregar os scripts nesta ordem, depois dos utilitários da loja:
   `grade_ardos.js`, `dados/medidas.js`, `tabela_medidas.js`, `lista_atletas.js`, `galeria.js`, `grade_pedido.js`.
2. Ter na página as marcações `data-*` que cada parte usa (lista no topo de cada arquivo).
3. Chamar:
   ```js
   LOJA.gradeArdos.galeria.montar(produto);
   LOJA.gradeArdos.medidas.ligarHud();
   const grade = LOJA.gradeArdos.pedido.montar(produto);
   // grade.validar() → { lista, mensagens }   ·   grade.recomecar()
   ```

## Versionamento

- Rótulo: `grade_ardos · vMAIOR.MENOR.CORREÇÃO`, no cabeçalho de `grade_ardos.js` e `grade_ardos.css`.
- Mudança de comportamento ou de diagramação sobe o MENOR; correção sem mudança visível sobe a CORREÇÃO; quebra de marcação (`data-*`) ou da API sobe o MAIOR.
- A versão do componente é independente da versão da loja (a loja v0.6.2 usa grade_ardos v1.2.0).
- v1.1.0 (30/11/2026): selo do anúncio passa a ficar acima da foto (pedido de Victor).
- v1.2.0 (30/11/2026): selo do anúncio passa para o lado esquerdo do cartão (pedido de Victor).

## Nomes parecidos (não confundir)

- **grade_ardos**: este componente de interface da loja.
- **Core_ARDOS_grade**: núcleo do Core que recebe a grade no Champions.
- **Grade Web**: página de envio de grade do Portal Champions ARDOS, de onde veio o padrão da linha por atleta.

## Próximo destino

Na versão WordPress, o grade_ardos vira o bloco da página do produto (tema e plugin próprio da ARDOS), mantendo as mesmas partes, marcações e comportamentos.
