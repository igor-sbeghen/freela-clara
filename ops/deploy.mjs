/**
 * Publica o build (dist/) no deed.page e atualiza a listagem na galeria Explore.
 *
 * - Primeira publicação: sem token, o deed.page devolve um token de dono que é salvo
 *   FORA do repositório (C:\dev\freela-clara-vault\deed-token.txt).
 * - Publicações seguintes: usam o token salvo para atualizar o mesmo slug.
 * - O token nunca é impresso nem incluído no pacote publicado.
 *
 * Uso: npm run build && npm run deploy
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const SLUG = process.env.FREELA_SLUG || 'freela-clara';
const SITE_URL = `https://${SLUG}.deed.page/`;
const VAULT_DIR = process.env.FREELA_VAULT_DIR || 'C:/dev/freela-clara-vault';
const TOKEN_FILE = path.join(VAULT_DIR, 'deed-token.txt');
const stateFile = path.resolve('ops/deploy-state.json');
const distDir = path.resolve('dist');

const listing = {
  listed: true,
  category: 'Apps & tools',
  title: 'Freela Clara — orçamento, recibo e contrato em PDF',
  description:
    'Calcule sua hora, monte orçamento e recibo em PDF e gere contrato de freelancer. Grátis para começar, sem login; seus dados ficam no navegador.',
  tags: ['freelancer', 'mei', 'orcamento', 'contrato', 'pdf'],
};

function fail(message) {
  console.error(`Erro: ${message}`);
  process.exit(1);
}

async function readToken() {
  if (process.env.DEEDPAGE_TOKEN) return process.env.DEEDPAGE_TOKEN.trim();
  try {
    return (await fsp.readFile(TOKEN_FILE, 'utf8')).trim();
  } catch {
    return '';
  }
}

async function saveToken(token) {
  await fsp.mkdir(VAULT_DIR, { recursive: true });
  await fsp.writeFile(TOKEN_FILE, token, { encoding: 'utf8', mode: 0o600 });
  try {
    const { execFileSync } = await import('node:child_process');
    execFileSync('icacls', [TOKEN_FILE, '/inheritance:r', '/grant:r', `${os.userInfo().username}:F`], { stdio: 'ignore' });
  } catch {
    /* ambiente sem icacls */
  }
  console.log(`Token de dono salvo fora do repositório em: ${TOKEN_FILE}`);
}

if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  fail('dist/index.html não existe. Rode "npm run build" antes de publicar.');
}

// Empacota o conteúdo de dist/ na raiz do tar.gz (sem diretório superior).
const tmpTar = path.join(os.tmpdir(), `freela-clara-site-${Date.now()}.tar.gz`);
const tar = spawnSync('tar', ['-czf', tmpTar, '-C', distDir, '.'], { stdio: 'inherit' });
if (tar.status !== 0) fail('Falha ao criar o tar.gz do site.');
const bytes = await fsp.readFile(tmpTar);
await fsp.rm(tmpTar, { force: true });
const sizeMB = bytes.length / (1024 * 1024);
console.log(`Pacote: ${(bytes.length / 1024).toFixed(0)} KB (${sizeMB.toFixed(2)} MB) — limite de 1 requisição: 4 MB`);
if (sizeMB > 4) fail('O pacote passou de 4 MB; é preciso usar o upload por manifesto do deed.page.');

let token = await readToken();
const headers = {
  'content-type': 'application/gzip',
  'x-client': 'OpenCode Agent',
  ...(token ? { authorization: `Bearer ${token}` } : {}),
};

console.log(`${token ? 'Atualizando' : 'Publicando pela primeira vez'} ${SLUG}.deed.page ...`);
const publishRes = await fetch(`https://deed.page/v1/sites/${SLUG}?ref=opencode&via=freela-clara-deploy`, {
  method: 'PUT',
  headers,
  body: bytes,
});
const publishJson = await publishRes.json().catch(() => ({}));
if (!publishRes.ok) {
  fail(`deed.page respondeu ${publishRes.status}: ${JSON.stringify(publishJson).slice(0, 700)}`);
}

if (publishJson.token) {
  token = publishJson.token;
  await saveToken(token);
}

const sanitized = { ...publishJson };
delete sanitized.token;
delete sanitized.token_note;
delete sanitized.agent_hint;
delete sanitized.agent_note;
console.log('Resposta do deed.page:', JSON.stringify(sanitized, null, 2));

// Atualiza a listagem na galeria Explore (opcional; falha não impede o deploy).
if (token && process.env.FREELA_SKIP_LISTING !== '1') {
  try {
    const patchRes = await fetch(`https://deed.page/v1/sites/${SLUG}`, {
      method: 'PATCH',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json', 'x-client': 'OpenCode Agent' },
      body: JSON.stringify(listing),
    });
    const patchJson = await patchRes.json().catch(() => ({}));
    console.log(`Galeria Explore: HTTP ${patchRes.status} — ${JSON.stringify(patchJson).slice(0, 300)}`);
  } catch (error) {
    console.warn('Não foi possível atualizar a galeria agora:', error instanceof Error ? error.message : String(error));
  }
}

// Verificação pública imediata.
try {
  const live = await fetch(SITE_URL, { headers: { 'cache-control': 'no-cache' } });
  const html = await live.text();
  const title = /<title>([^<]+)<\/title>/i.exec(html)?.[1] ?? '';
  console.log(`Site público: HTTP ${live.status} | título: ${title}`);
  if (!live.ok || !html.includes('Freela Clara')) fail('A verificação pública não encontrou o site esperado.');
} catch (error) {
  fail(`Não foi possível verificar o site público: ${error instanceof Error ? error.message : String(error)}`);
}

const state = {
  slug: SLUG,
  url: SITE_URL,
  version: publishJson.version ?? null,
  bytes: publishJson.bytes ?? bytes.length,
  files: publishJson.files ?? null,
  publishedAt: new Date().toISOString(),
  host: 'deed.page (Avatar 8 LLC)',
  listing,
};
await fsp.writeFile(stateFile, `${JSON.stringify(state, null, 2)}\n`, 'utf8');
console.log(`Estado do deploy salvo em ${stateFile}`);
