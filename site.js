// Counts, video link and testimonials are edited at https://saraideshmukh7.github.io/awardspage/admin/
(() => {
  const BASE = 'https://saraideshmukh7.github.io/awardspage/';
  const src = p => /^https?:/.test(p) ? p : BASE + String(p).replace(/^\/+/, '');
  const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);

  function video(url) {
    const player = document.getElementById('player');
    if (!player || !url || /\/edit/i.test(url)) return;
    const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/);
    const drive = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/);
    const canva = url.match(/canva\.com\/design\/([\w-]+\/(?:[\w-]+\/)?(?:view|watch))/);
    const link = yt ? 'https://www.youtube-nocookie.com/embed/' + yt[1] : drive ? 'https://drive.google.com/file/d/' + drive[1] + '/preview' : canva ? 'https://www.canva.com/design/' + canva[1] + '?embed' : '';
    if (link) player.replaceWith(el('iframe', { src: link, title: 'Explainer video', className: 'video', allow: 'fullscreen; encrypted-media; picture-in-picture', allowFullscreen: true }));
  }

  function testimonials(list) {
    const items = (list || []).filter(t => t && (t.photo || (t.text || '').trim() || (t.name || '').trim()));
    if (!items.length) return;
    const box = document.getElementById('quotes');
    for (const t of items) {
      const fig = el('figure', { className: 'quote' });
      const words = el('div');
      if (t.photo) fig.append(el('img', { src: src(t.photo), alt: (t.name || '').trim(), loading: 'lazy' }));
      if ((t.text || '').trim()) words.append(el('blockquote', { textContent: t.text.trim() }));
      if ((t.name || '').trim()) words.append(el('figcaption', { textContent: t.name.trim() }));
      fig.append(words);
      box.append(fig);
    }
    document.getElementById('testimonials').hidden = false;
  }

  fetch(BASE + 'content/' + document.body.dataset.content + '.json', { cache: 'no-cache' }).then(r => r.json()).then(d => {
    const count = document.getElementById('count');
    const n = d.hospitals_live ?? d.shops_live;
    if (count && n !== undefined && n !== null && n !== '') {
      count.textContent = n;
      count.parentElement.hidden = false;
    }
    video((d.video_url || '').trim());
    testimonials(d.testimonials);
  }).catch(() => {});
})();
