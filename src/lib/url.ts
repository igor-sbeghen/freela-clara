export const SITE_ORIGIN = 'https://freela-clara.deed.page';
export const SITE_HOST = 'freela-clara.deed.page';

/**
 * Resolve um caminho interno. O site é publicado na raiz do domínio próprio
 * (https://freela-clara.deed.page/), então links internos são absolutos a partir de "/".
 */
export function url(path = '/'): string {
  if (!path) return '/';
  if (/^(https?:|mailto:|tel:|data:|blob:|#)/i.test(path)) return path;
  return path.startsWith('/') ? path : `/${path}`;
}

/**
 * URL absoluta de uma página, para canonical, Open Graph e dados estruturados.
 * Páginas internas terminam com "/" (mesmo formato do sitemap e das rotas geradas);
 * arquivos com extensão (ex.: /og.png) ficam como estão.
 */
export function absoluteUrl(path = '/'): string {
  const resolved = new URL(url(path), SITE_ORIGIN);
  if (!/\.[a-z0-9]+$/i.test(resolved.pathname) && !resolved.pathname.endsWith('/')) {
    resolved.pathname = `${resolved.pathname}/`;
  }
  return resolved.href;
}
