// Avisa a Bing (y a otros buscadores de IndexNow) de todas las páginas del mapa del sitio.
// Uso, después de publicar: node scripts/indexnow.mjs
import fs from 'node:fs';
import { business as B } from './content.mjs';
const urls = [...fs.readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: B.domain, key: B.indexNowKey, keyLocation: `https://${B.domain}/${B.indexNowKey}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} URL enviadas → respuesta ${res.status} ${res.statusText}`);
