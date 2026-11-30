/* grade_ardos · galeria — foto principal, miniaturas e zoom
 *
 * Marcações esperadas na página: [data-foto-caixa] com <img data-foto>, [data-miniaturas] (lista),
 * [data-zoom-dica] (texto da dica). Os espaços de foto vêm de LOJA.config.fotosPorProduto;
 * os vazios aparecem como "Foto em breve".
 * Zoom: com mouse, acompanha o ponteiro; no toque, um toque liga e o dedo arrasta; outro toque desliga.
 */
(function () {
  'use strict';
  const LOJA = window.LOJA;
  const { el, $, $$ } = LOJA;

  function montar(produto) {
    const foto = $('[data-foto]');
    const caixaFoto = $('[data-foto-caixa]');
    const listaMini = $('[data-miniaturas]');
    const fotos = [produto.imagem].concat(produto.fotos || []);
    const fundoDe = f => f.fundo || produto.imagem.fundo;
    const caminho = f => LOJA.raiz() + 'assets/img/produtos/' + f.src;

    function mostrarFoto(i) {
      foto.src = caminho(fotos[i]); foto.alt = fotos[i].alt;
      caixaFoto.classList.toggle('produto__foto--clara', fundoDe(fotos[i]) === 'claro');
      $$('button', listaMini).forEach((b, j) => b.setAttribute('aria-current', String(j === i)));
    }
    for (let i = 0; i < Math.max(LOJA.config.fotosPorProduto, fotos.length); i++) {
      if (fotos[i]) {
        const b = el('button', { type: 'button', class: 'miniatura' + (fundoDe(fotos[i]) === 'claro' ? ' miniatura--clara' : ''), 'aria-label': `Ver foto ${i + 1}` },
          el('img', { src: caminho(fotos[i]), alt: '', loading: 'lazy', width: '96', height: '72' }));
        b.addEventListener('click', () => mostrarFoto(i));
        listaMini.append(el('li', {}, b));
      } else {
        listaMini.append(el('li', {}, el('span', { class: 'miniatura miniatura--vazia', text: 'Foto em breve' })));
      }
    }
    mostrarFoto(0);

    function moverZoom(ev) {
      const r = caixaFoto.getBoundingClientRect();
      caixaFoto.style.setProperty('--zx', ((ev.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      caixaFoto.style.setProperty('--zy', ((ev.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    }
    caixaFoto.addEventListener('pointerenter', ev => { if (ev.pointerType === 'mouse') { caixaFoto.classList.add('zoom'); moverZoom(ev); } });
    caixaFoto.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') caixaFoto.classList.remove('zoom'); });
    caixaFoto.addEventListener('pointermove', ev => { if (caixaFoto.classList.contains('zoom')) moverZoom(ev); });
    caixaFoto.addEventListener('pointerdown', ev => {
      if (ev.pointerType === 'mouse') return;
      const ligar = !caixaFoto.classList.contains('zoom');
      caixaFoto.classList.toggle('zoom', ligar); caixaFoto.classList.toggle('zoom-toque', ligar);
      if (ligar) moverZoom(ev);
    });
    $('[data-zoom-dica]').textContent = window.matchMedia('(hover: hover)').matches
      ? 'Passe o mouse na foto para ampliar.' : 'Toque na foto para ampliar e arraste o dedo.';
    return { mostrarFoto };
  }

  LOJA.gradeArdos.galeria = { montar };
})();
