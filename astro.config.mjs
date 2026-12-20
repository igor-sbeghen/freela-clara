import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// O site é publicado em https://freela-clara.deed.page/ (host estático comercial,
// gratuito para projetos e permitido para uso comercial). O build gera arquivos
// estáticos puros em dist/; nenhum servidor nosso é necessário.
export default defineConfig({
  site: 'https://freela-clara.deed.page',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
