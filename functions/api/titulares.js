// Titulares de Aviacionline para el mapa del juego.
// Lee la portada del sitio del lado del servidor (el navegador no puede, por ser otro subdominio)
// y devuelve [{t, url}] en JSON, guardado 10 minutos en la caché de Cloudflare.
const HOME = 'https://www.aviacionline.com/';

export async function onRequestGet({request, waitUntil}){
  const lang = new URL(request.url).searchParams.get('lang') === 'en' ? 'en' : 'es';
  const cache = caches.default, key = new Request(HOME + '__vpa_titulares_' + lang);
  const hit = await cache.match(key);
  if (hit) return hit;

  let items = [];
  try {
    const res = await fetch(HOME + (lang === 'en' ? 'english' : ''), {headers: {'User-Agent': 'VueltaPorAmerica/1.0 (+https://juegos.aviacionline.com)'}, cf: {cacheTtl: 300}});
    if (res.ok) items = await extract(res, lang);
  } catch (e) {}

  const out = new Response(JSON.stringify(items), {headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': items.length ? 'public, max-age=600' : 'public, max-age=60',
  }});
  if (items.length) waitUntil(cache.put(key, out.clone()));
  return out;
}

// recorre los enlaces de la portada y se queda con los que apuntan a notas (terminan en _a + id hexadecimal)
async function extract(res, lang){
  const want = lang === 'en' ? /\/english\// : /\/espanol\//;
  const seen = new Set(), items = [];
  let cur = null;
  const rw = new HTMLRewriter().on('a[href]', {
    element(el){
      let href = el.getAttribute('href') || '';
      try { href = new URL(href, HOME).href; } catch (e) { cur = null; return; }
      cur = {href, title: el.getAttribute('title') || '', text: ''};
      const done = cur;
      el.onEndTag(() => {
        const t = (done.title || done.text).replace(/\s+/g, ' ').trim();
        if (/_a[0-9a-f]{16,}\/?$/.test(done.href) && want.test(done.href) && !seen.has(done.href) && t.length >= 25 && t.length <= 160 && items.length < 10){
          seen.add(done.href); items.push({t, url: done.href});
        }
        if (cur === done) cur = null;
      });
    },
    text(chunk){ if (cur) cur.text += chunk.text; },
  });
  await rw.transform(res).arrayBuffer();
  return items;
}
