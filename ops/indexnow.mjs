/**
 * Submete todas as URLs do sitemap público ao IndexNow (Bing, DuckDuckGo, Yandex e parceiros).
 * O IndexNow é gratuito, sem conta, e usa o arquivo de chave hospedado em /<chave>.txt.
 * Uso: node ops/indexnow.mjs        (rodar após cada deploy com conteúdo novo)
 */
const ORIGIN = process.env.FREELA_LIVE_ORIGIN || 'https://freela-clara.deed.page';
const HOST = new URL(ORIGIN).host;
const KEY = 'f4c1a7e9b2d8463fa1c95e0b7d2f6a83';

async function collectUrls() {
  const indexXml = await (await fetch(`${ORIGIN}/sitemap-index.xml`)).text();
  const children = [...indexXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const urls = new Set();
  for (const child of children) {
    const xml = await (await fetch(child)).text();
    for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.add(match[1]);
  }
  return [...urls];
}

const keyFile = await fetch(`${ORIGIN}/${KEY}.txt`);
const keyBody = (await keyFile.text()).trim();
if (keyFile.status !== 200 || keyBody !== KEY) {
  console.error(`Arquivo de chave inválido em ${ORIGIN}/${KEY}.txt (HTTP ${keyFile.status}). Publique o site antes de rodar o IndexNow.`);
  process.exit(1);
}

const urlList = await collectUrls();
const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `${ORIGIN}/${KEY}.txt`,
  urlList,
};

const endpoints = ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow'];
let anySuccess = false;
for (const endpoint of endpoints) {
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });
    const text = (await res.text()).slice(0, 200);
    console.log(`${endpoint} -> HTTP ${res.status} ${res.statusText} ${text}`);
    if (res.ok) anySuccess = true;
  } catch (error) {
    console.warn(`${endpoint} falhou: ${error instanceof Error ? error.message : String(error)}`);
  }
}

console.log(`URLs submetidas: ${urlList.length} | host: ${HOST} | chave: ${KEY}.txt`);
if (!anySuccess) {
  console.error('Nenhum endpoint do IndexNow aceitou a submissão agora. Tente novamente mais tarde.');
  process.exit(1);
}
