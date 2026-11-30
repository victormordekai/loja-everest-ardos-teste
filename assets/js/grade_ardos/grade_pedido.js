/* grade_ardos · grade do pedido — tamanhos clicáveis ligados à lista por atleta
 *
 * Marcações esperadas: [data-tam-infantil], [data-tam-adulto], [data-tam-feminino] (onde entram os tamanhos),
 * [data-dica-tamanhos] (linha de dica), [data-pessoas] (lista por atleta), [data-adicionar],
 * [data-resumo], [data-erros], [data-sucesso], [data-montar] (seção do pedido).
 *
 * Comportamento:
 *   clique curto   inclui uma peça: preenche a 1ª linha sem tamanho ou cria uma linha nova
 *   contador       destaque azul e número sobrescrito (M², M³…) pela quantidade de linhas do tamanho
 *   segurar        num tamanho já escolhido: vermelho + bolinha (×); o vermelho dura 1 s após soltar
 *   remover (×)    tremida em vermelho claro; sai a última linha daquele tamanho sem nome e número
 *                  (ou a última, se todas tiverem); aviso com "Desfazer"
 *   teclado        Delete ou Backspace sobre o tamanho remove uma peça
 *   rascunho       a lista fica salva no navegador (LOJA.rascunho), por produto
 */
(function () {
  'use strict';
  const LOJA = window.LOJA;
  const { el, $, $$ } = LOJA;
  const SEGURAR_MS = 450, VERMELHO_MS = 1000, TREMIDA_MS = 450;
  const FAIXAS = [
    ['infantil', t => t + ' INF', t => t],
    ['adulto', t => t, t => t],
    ['feminino', t => t + ' FEM', t => t + ' FEM']
  ];

  /** Monta a grade do pedido para um produto. Devolve a API usada pela página (validar e recomeçar). */
  function montar(produto) {
    const caixa = $('[data-pessoas]');
    const resumo = $('[data-resumo]');
    const erros = $('[data-erros]');
    const sucesso = $('[data-sucesso]');
    const CHAVE_RASCUNHO = 'produto:' + produto.slug;
    const vende = LOJA.podeVender(produto);
    let ignorarClique = false;

    // ---------- Tamanhos ----------
    FAIXAS.forEach(([faixa, valorDe, rotuloDe]) => {
      const alvo = $(`[data-tam-${faixa}]`);
      LOJA.config.tamanhos[faixa].forEach(t => {
        const rotulo = rotuloDe(t), valor = valorDe(t);
        if (!vende) { alvo.append(el('span', { text: rotulo })); return; }
        const chip = el('button', { type: 'button', class: 'tamanho-chip', dataset: { valor, rotulo }, 'aria-label': `Adicionar tamanho ${rotulo} à grade` },
          el('span', { text: rotulo }), el('sup', { class: 'tamanho-chip__conta', 'aria-hidden': 'true' }));
        const remover = el('button', { type: 'button', class: 'tamanho-remover', tabindex: '-1', 'aria-label': `Remover uma peça ${rotulo} da grade`, text: '×' });
        const item = el('span', { class: 'tamanho-item' }, chip, remover);
        ligarRemocao(item, chip, remover, valor, rotulo);
        chip.addEventListener('click', () => { if (ignorarClique) { ignorarClique = false; return; } colocarTamanho(valor); });
        alvo.append(item);
      });
    });
    if (vende) ligarDica();

    // ---------- Dica flutuante ----------
    function ligarDica() {
      $('[data-dica-tamanhos]').hidden = false;
      const dica = el('div', { class: 'tamanho-dica', id: 'dica-tamanhos', role: 'tooltip',
        text: 'Clique no tamanho para incluir uma peça na grade. Segure o tamanho para remover uma peça. Depois, desça até "Monte seu pedido" para completar nome e número.' });
      document.body.append(dica);
      const mostrar = chip => {
        const r = chip.getBoundingClientRect();
        dica.style.left = '0px'; dica.style.top = '0px'; dica.classList.add('visivel');
        const largura = dica.offsetWidth, altura = dica.offsetHeight;
        const x = Math.min(Math.max(8, r.left + r.width / 2 - 24), window.innerWidth - largura - 8);
        dica.style.left = x + 'px'; dica.style.top = (r.top - altura - 12) + 'px';
        dica.style.setProperty('--seta-x', Math.max(14, Math.min(largura - 14, r.left + r.width / 2 - x)) + 'px');
      };
      const esconder = () => dica.classList.remove('visivel');
      $$('.tamanho-chip').forEach(chip => {
        chip.setAttribute('aria-describedby', 'dica-tamanhos');
        chip.addEventListener('mouseenter', () => { if (!chip.classList.contains('tamanho-chip--armado')) mostrar(chip); });
        chip.addEventListener('mouseleave', esconder);
        chip.addEventListener('focus', () => mostrar(chip));
        chip.addEventListener('blur', esconder);
      });
      window.addEventListener('scroll', esconder, { passive: true });
      document.addEventListener('keydown', ev => { if (ev.key === 'Escape') esconder(); });
    }

    // ---------- Remoção pelo próprio tamanho ----------
    function ligarRemocao(item, chip, remover, valor, rotulo) {
      let timerSegurar = null, timerDesarmar = null;
      const armado = () => item.classList.contains('armado');
      const desarmar = () => { item.classList.remove('armado'); chip.classList.remove('tamanho-chip--armado'); remover.setAttribute('tabindex', '-1'); };
      const agendarDesarme = () => { clearTimeout(timerDesarmar); timerDesarmar = setTimeout(desarmar, VERMELHO_MS); };
      const armar = () => {
        $$('.tamanho-item.armado').forEach(outro => { if (outro !== item) outro.querySelector('.tamanho-chip').dispatchEvent(new CustomEvent('tamanho:desarmar')); });
        item.classList.add('armado'); chip.classList.add('tamanho-chip--armado'); remover.setAttribute('tabindex', '0');
        ignorarClique = true;
        const dica = $('#dica-tamanhos'); if (dica) dica.classList.remove('visivel');
      };
      chip.addEventListener('tamanho:desarmar', () => { clearTimeout(timerDesarmar); desarmar(); });
      chip.addEventListener('pointerdown', ev => {
        if (ev.button !== 0 || !chip.classList.contains('tamanho-chip--ativo')) return;
        clearTimeout(timerDesarmar);
        timerSegurar = setTimeout(armar, SEGURAR_MS);
      });
      const soltar = () => { clearTimeout(timerSegurar); if (armado()) agendarDesarme(); };
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => chip.addEventListener(t, soltar));
      chip.addEventListener('contextmenu', ev => ev.preventDefault());   // segurar no celular não abre menu
      remover.addEventListener('pointerenter', () => clearTimeout(timerDesarmar));
      remover.addEventListener('pointerleave', () => { if (armado()) agendarDesarme(); });
      remover.addEventListener('focus', () => clearTimeout(timerDesarmar));
      remover.addEventListener('click', () => { clearTimeout(timerDesarmar); removerTamanho(valor, rotulo, item); chip.focus(); });
      chip.addEventListener('keydown', ev => {
        if ((ev.key === 'Delete' || ev.key === 'Backspace') && chip.classList.contains('tamanho-chip--ativo')) { ev.preventDefault(); removerTamanho(valor, rotulo, item); }
      });
    }

    function removerTamanho(valor, rotulo, item) {
      const linhas = $$('.pessoa', caixa).filter(l => l.querySelector('[name="tamanho"]').value === valor);
      if (!linhas.length) return;
      const semPersonalizacao = l => !(l.querySelector('[name="nome"]') || {}).value && !(l.querySelector('[name="numero"]') || {}).value;
      const alvo = linhas.slice().reverse().find(semPersonalizacao) || linhas[linhas.length - 1];
      const indice = $$('.pessoa', caixa).indexOf(alvo);
      const dados = LOJA.pessoas.lerBruto(alvo);
      const chip = item.querySelector('.tamanho-chip');
      item.classList.add('saindo');
      setTimeout(() => {
        item.classList.remove('saindo', 'armado'); chip.classList.remove('tamanho-chip--armado');
        item.querySelector('.tamanho-remover').setAttribute('tabindex', '-1');
        if ($$('.pessoa', caixa).length > 1) alvo.remove();
        else { alvo.querySelectorAll('input').forEach(i => { i.value = ''; }); alvo.querySelector('[name="tamanho"]').value = ''; }
        atualizar();
        const desfazer = el('button', { type: 'button', class: 'botao botao--texto', text: 'Desfazer' });
        desfazer.addEventListener('click', () => {
          const unica = $$('.pessoa', caixa);
          if (unica.length === 1 && !LOJA.pessoas.lerBruto(unica[0]).tamanho) unica[0].remove();
          const nova = adicionarPessoa(dados, false);
          const referencia = $$('.pessoa', caixa)[indice];
          if (referencia && referencia !== nova) caixa.insertBefore(nova, referencia);
          atualizar();
        });
        sucesso.textContent = '';
        sucesso.append(`Uma peça ${rotulo} saiu da grade. `, desfazer);
      }, LOJA.reduzirMovimento() ? 0 : TREMIDA_MS);
    }

    // ---------- Lista por atleta ----------
    function contarTamanhos() {
      const contagem = {};
      $$('.pessoa [name="tamanho"]', caixa).forEach(s => { if (s.value) contagem[s.value] = (contagem[s.value] || 0) + 1; });
      $$('.tamanho-chip').forEach(chip => {
        const n = contagem[chip.dataset.valor] || 0;
        chip.classList.toggle('tamanho-chip--ativo', n > 0);
        chip.setAttribute('aria-pressed', String(n > 0));
        chip.querySelector('.tamanho-chip__conta').textContent = n > 1 ? String(n) : '';
        chip.setAttribute('aria-label', `Adicionar tamanho ${chip.dataset.rotulo} à grade` + (n ? ` (${n} na grade)` : ''));
      });
    }

    function atualizar() {
      LOJA.pessoas.renumerar(caixa, 'Pessoa');
      const n = $$('.pessoa', caixa).length;
      const unitario = LOJA.carrinho.precoUnidade(produto, false);
      resumo.textContent = `${n} ${n === 1 ? 'peça' : 'peças'}` + (unitario === null ? ' · preço a definir' : ' · ' + LOJA.divisao.formatarBRL(unitario * n));
      erros.textContent = ''; sucesso.textContent = '';
      contarTamanhos();
      LOJA.rascunho.salvar(CHAVE_RASCUNHO, $$('.pessoa', caixa).map(LOJA.pessoas.lerBruto));
    }

    function adicionarPessoa(dados, focar) {
      const linha = LOJA.pessoas.criarLinha(produto, dados, atualizar, alvo => {
        if ($$('.pessoa', caixa).length > 1) { alvo.remove(); atualizar(); $('[data-adicionar]').focus(); }
        else { alvo.querySelectorAll('input').forEach(i => { i.value = ''; }); alvo.querySelector('[name="tamanho"]').value = ''; atualizar(); }
      });
      caixa.append(linha); atualizar();
      if (focar) linha.querySelector('select, input').focus();
      return linha;
    }

    function colocarTamanho(valor) {
      const vazia = $$('.pessoa [name="tamanho"]', caixa).find(s => !s.value);
      if (vazia) { vazia.value = valor; vazia.removeAttribute('aria-invalid'); atualizar(); return; }
      adicionarPessoa({ tamanho: valor }, false);
    }

    $('[data-adicionar]').addEventListener('click', () => adicionarPessoa({}, true));

    // Volta o rascunho (dentro do prazo) ou começa com uma linha
    const salvo = LOJA.rascunho.ler(CHAVE_RASCUNHO);
    if (Array.isArray(salvo) && salvo.length) salvo.forEach(d => adicionarPessoa(d, false));
    else adicionarPessoa({}, false);
    $('[data-montar]').append(LOJA.rascunho.aviso());

    // ---------- API para a página ----------
    return {
      /** Confere todas as linhas; devolve { lista, mensagens } e marca os campos com problema. */
      validar() {
        const lista = [], mensagens = [];
        $$('.pessoa', caixa).forEach((linha, i) => { const r = LOJA.pessoas.validarLinha(produto, linha, `Pessoa ${i + 1}`); lista.push(r.unidade); mensagens.push(...r.erros); });
        if (mensagens.length) { const p = caixa.querySelector('[aria-invalid="true"]'); if (p) p.focus(); }
        return { lista, mensagens };
      },
      /** Depois de ir para o carrinho: limpa a lista, apaga o rascunho e começa de novo. */
      recomecar() { caixa.textContent = ''; LOJA.rascunho.apagar(CHAVE_RASCUNHO); adicionarPessoa({}, false); LOJA.rascunho.apagar(CHAVE_RASCUNHO); }
    };
  }

  LOJA.gradeArdos.pedido = { montar };
})();
