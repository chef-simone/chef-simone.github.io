// Chef Simone: WhatsApp com mensagem pronta e animações da página
(() => {
  const FONE = '5511934027107';
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // de onde a pessoa veio (Google, Instagram ou direto): entra na mensagem do WhatsApp
  const q = new URLSearchParams(location.search), fonte = (q.get('utm_source') || '').toLowerCase(), ref = document.referrer;
  const origem = (q.has('gclid') || /google|gmb/.test(fonte) || /\/\/(www\.)?google\./.test(ref)) ? 'pelo Google'
    : (q.has('fbclid') || /instagram|facebook|^ig$|^fb$/.test(fonte) || /(instagram|facebook)\.com/.test(ref)) ? 'pelo Instagram' : 'pelo seu site';
  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = 'https://wa.me/' + FONE + '?text=' + encodeURIComponent(a.dataset.wa.replace('pelo seu site', origem));
  });

  // faixas correndo (aceleram com a rolagem)
  const palavras = ['Esfirra aberta','Esfirra fechada','Salgados','Pães caseiros','Doces','Sob encomenda'];
  const montaTrilho = t => {
    const html = palavras.map(p => '<span>' + p + '</span><i>✦</i>').join('');
    t.innerHTML = html + html + html + html;
  };
  const trilhos = [...document.querySelectorAll('.faixa .trilho')];
  trilhos.forEach(montaTrilho);
  let pos = [0, 0], ultimoY = scrollY, vel = 0;

  // frase que se pinta
  const frase = document.getElementById('frasePinta');
  const quebra = el => {
    [...el.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(w => {
          if (!w.trim()) { frag.append(w); return; }
          const s = document.createElement('span'); s.className = 'p'; s.textContent = w; frag.append(s);
        });
        n.replaceWith(frag);
      } else quebra(n);
    });
  };
  quebra(frase);
  const pedacos = [...frase.querySelectorAll('.p')];

  // zoom da fornada
  const fornada = document.getElementById('fornada');
  const camadas = [...fornada.querySelectorAll('.camada')];
  const escalas = [4, 5, 6, 5, 6, 8, 9];
  const tituloZoom = document.getElementById('tituloZoom');

  const fotoHero = document.getElementById('fotoHero');
  const flutua = document.getElementById('flutua');
  const hero = document.querySelector('.hero');
  const rodape = document.querySelector('.rodape');

  const limita = (v, a, b) => Math.min(b, Math.max(a, v));

  function quadro() {
    const y = scrollY, vh = innerHeight;
    vel = vel * 0.9 + (y - ultimoY) * 0.1; ultimoY = y;

    if (!reduz) {
      const base = 0.6, extra = limita(Math.abs(vel) * 0.35, 0, 14), dir = vel < 0 ? -1 : 1;
      trilhos.forEach((t, i) => {
        const w = t.scrollWidth / 4;
        const sentido = i === 0 ? -1 : 1;
        pos[i] += sentido * (base + extra) * (i === 0 ? dir : dir);
        if (pos[i] <= -w) pos[i] += w; if (pos[i] > 0) pos[i] -= w;
        t.style.transform = 'translate3d(' + pos[i] + 'px,0,0)';
      });

      // parallax da foto do hero
      if (y < vh * 1.2) fotoHero.style.translate = '0 ' + (y * 0.18) + 'px';

      // frase pinta
      const r = frase.getBoundingClientRect();
      const prog = limita((vh * 0.85 - r.top) / (r.height + vh * 0.45), 0, 1);
      const n = Math.round(prog * pedacos.length);
      pedacos.forEach((p, i) => p.classList.toggle('ok', i < n));

      // zoom
      const fr = fornada.getBoundingClientRect();
      const pz = limita(-fr.top / (fr.height - vh), 0, 1);
      camadas.forEach((c, i) => { c.style.transform = 'scale(' + (1 + (escalas[i] - 1) * pz) + ')'; });
      tituloZoom.style.opacity = limita((pz - 0.62) / 0.25, 0, 1);
    }

    // botão flutuante: aparece depois do hero e some no rodapé
    const passouHero = hero.getBoundingClientRect().bottom < vh * 0.35;
    const noRodape = rodape.getBoundingClientRect().top < vh * 0.75;
    flutua.classList.toggle('mostra', passouHero && !noRodape);

    requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);

  // cardápio: abre o card tocado
  const cards = [...document.querySelectorAll('.card')];
  const abre = c => { cards.forEach(x => x.classList.toggle('ativo', x === c)); };
  cards.forEach(c => {
    c.addEventListener('click', e => { if (!e.target.closest('.quero')) abre(c); });
    c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abre(c); } });
    if (matchMedia('(hover:hover) and (min-width:861px)').matches) c.addEventListener('mouseenter', () => abre(c));
  });

  // passos aparecem
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: .25 });
  document.querySelectorAll('.passo').forEach(p => io.observe(p));

  // borda com as cidades girando
  const anel = document.getElementById('anel');
  const caminho = document.getElementById('caminhoAnel');
  const textoAnel = document.getElementById('textoAnel');
  const frasesAnel = 'Ribeirão Pires ✦ Mauá ✦ Santo André ✦ Rio Grande da Serra ✦ Encomendas de Natal ✦ Seg a sáb, 8h às 18h ✦ ';
  let compAnel = 0, offAnel = 0;
  function montaAnel() {
    const w = anel.clientWidth, h = anel.clientHeight, m = 22, r = 22;
    const x0 = m, y0 = m, x1 = w - m, y1 = h - m;
    caminho.setAttribute('d', `M${x0 + r},${y0} H${x1 - r} A${r},${r} 0 0 1 ${x1},${y0 + r} V${y1 - r} A${r},${r} 0 0 1 ${x1 - r},${y1} H${x0 + r} A${r},${r} 0 0 1 ${x0},${y1 - r} V${y0 + r} A${r},${r} 0 0 1 ${x0 + r},${y0} Z`);
    compAnel = caminho.getTotalLength();
    textoAnel.textContent = frasesAnel;
    const um = textoAnel.getComputedTextLength() || 1;
    const vezes = Math.ceil((compAnel * 2) / um) + 1;
    textoAnel.textContent = frasesAnel.repeat(vezes);
    anel._um = um;
  }
  montaAnel();
  addEventListener('resize', montaAnel);
  document.fonts && document.fonts.ready.then(montaAnel);
  (function giraAnel() {
    if (!reduz) {
      offAnel -= 0.5;
      if (anel._um && offAnel <= -anel._um) offAnel += anel._um;
      textoAnel.setAttribute('startOffset', offAnel);
    }
    requestAnimationFrame(giraAnel);
  })();

  // adesivos do rodapé dão um pulinho ao tocar
  document.querySelectorAll('.rodape .adesivo').forEach(a => a.addEventListener('click', () => {
    a.animate([{ scale: 1 }, { scale: 1.3 }, { scale: 1 }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }));
})();
