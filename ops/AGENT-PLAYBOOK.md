# Freela Clara — Manual do agente/operador

Este arquivo é para qualquer agente de IA ou pessoa que for operar, manter ou evoluir o Freela Clara. Leia antes de mexer em qualquer coisa.

## 1. Regras de ouro

1. **Nunca** leia em voz alta, imprima, copie para o repositório, para o `dist/` ou para issues o conteúdo de `C:\dev\freela-clara-vault\` (chave privada da carteira, token do deed.page, link de claim). Para usar o token em scripts, leia do arquivo em memória e nunca o inclua em logs.
2. **Nunca** peça ou aceite frase-semente, chave privada ou senha de comprador. O suporte oficial é público (GitHub Issues) e não deve conter dados pessoais.
3. **Não gaste dinheiro** nem faça upgrade de plano, domínio, anúncio ou remoção de selo sem autorização expressa do titular. Os R$ 50 são reserva; o gasto atual é R$ 0.
4. **Não crie contas** em redes sociais, exchanges, diretórios pagos ou serviços que exijam aceite de termos em nome do titular. Não faça spam, DMs em massa, postagens repetidas, compra de backlinks ou páginas quase idênticas em massa.
5. **Não invente** depoimentos, clientes, estatísticas, salários médios, garantias de renda ou de validade jurídica. Exemplos de cálculo devem ser rotulados como ilustrativos. Conteúdo jurídico/tributário é educativo e recomenda profissional habilitado.
6. **Não altere** o endereço da carteira em `src/config/payment.ts` sem confirmação do titular e sem plano de comunicação aos compradores. O mesmo vale para o preço.
7. **Não publique** nada que quebre os testes ou que inclua segredos. Rode `npm run build`, `npm run check`, `npm test` e `npm run test:e2e` antes de qualquer deploy.
8. O deed.page **proíbe** gambling, phishing, malware, golpes, spam de referência/airdrop, redirects para túneis temporários e conteúdo ilegal. Nosso produto está dentro das regras; mantenha assim.

## 2. Mapa de arquivos que importam

- `src/config/payment.ts` — preço, endereço público, redes aceitas (Base/USDC e Polygon/USDT: contratos, casas decimais, RPCs, exploradores), links. **Fonte da verdade** do checkout.
- `src/lib/pricing.ts` — fórmula de precificação e validação; testes em `tests/unit/pricing.test.ts`.
- `src/lib/money.ts` — parsing pt-BR, formatação BRL, datas, valor por extenso; testes em `tests/unit/money.test.ts`.
- `src/lib/documents.ts` — modelos de orçamento, recibo e contrato; validações.
- `src/lib/contract-clauses.ts` — texto das 13 cláusulas do contrato (sensível juridicamente: mudanças pedem revisão cuidadosa).
- `src/lib/pdf.ts` — geração dos PDFs (jsPDF). PDFs de exemplo em `ops/sample-pdfs.ts`.
- `src/lib/crypto.ts` — verificação on-chain genérica por token/rede (RPC em cascata, confirmações, insuficiência etc.; usada para USDC na Base e USDT na Polygon); testes em `tests/unit/crypto.test.ts`.
- `src/lib/license.ts` + `src/scripts/checkout.ts` + `src/components/PaywallModal.astro` — ativação local do Pro (método/rede `usdc-base`/`base` ou `usdt-polygon`/`polygon`), abas de rede e modal de pagamento.
- `src/scripts/{calculator,orcamento,recibo,contrato}.ts` — interações das ferramentas.
- `src/data/{articles-core,articles-extra,professions}.ts` — conteúdo SEO. HTML autoral; nunca injetar HTML de usuário sem escape.
- `src/pages/` — rotas estáticas; `src/layouts/BaseLayout.astro` — SEO/OG/JSON-LD, script inline de estado Pro, inclusão do modal.
- `ops/` — scripts operacionais e documentação.

## 3. Comandos úteis

```bash
npm install
npm run dev                 # servidor local em http://localhost:4321
npm run build               # gera dist/
npm run check               # astro check (TypeScript + Astro)
npm test                    # Vitest (101 testes, inclui integridade do conteúdo e licença Base/Polygon)
npm run test:e2e            # Playwright: core + mobile + axe (24 testes; pressupõe build)
npm run samples             # regenera PDFs de exemplo em ops/samples/
node ops/make-assets.mjs    # regenera public/og.png e public/apple-touch-icon.png
npm run ops:check           # painel: receita on-chain, visitas, câmbio; grava ops/weekly-report.json
npx tsx ops/verify-live.ts  # prova que o verificador aprova transações reais (USDC na Base e USDT na Polygon) e recusa subpagamento
node ops/verify-live-site.mjs  # auditoria do site público (sitemap, links, imagens, checkout)
npm run deploy              # publica dist/ no deed.page e atualiza a galeria Explore
node ops/indexnow.mjs       # submete o sitemap ao IndexNow (após deploy com URLs novas)
node ops/screenshots.mjs    # capturas desktop/mobile para inspeção visual (ops/screenshots/, fora do git)
```

## 4. Fluxo de publicação

1. Edite apenas o necessário; rode os testes.
2. `npm run build`.
3. `npm run deploy` — o script lê o token do cofre (`C:\dev\freela-clara-vault\deed-token.txt`), empacota `dist/` em tar.gz (< 4 MB) e envia ao deed.page. Em caso de primeira publicação sem token, o script salva o token retornado no cofre; **nunca** imprima o token.
4. `node ops/indexnow.mjs` se houver URLs novas ou conteúdo alterado.
5. `node ops/verify-live-site.mjs` — precisa terminar com “SITE PÚBLICO VERIFICADO”. Se logo após o deploy aparecerem erros 404 de `_astro/*.js`, é cache antigo do edge do deed.page: aguarde alguns segundos e repita. O plano Free limita a 6 publicações por hora por site (HTTP 429 com `retry_after`); aguarde o tempo indicado.
6. `npm run ops:check` — atualiza o painel de receita/visitas.
7. Commit e push no GitHub (`git add`, `git commit`, `git push`). Se o build mudou e o deploy foi feito, o código no repositório precisa refletir o que está no ar.

**Observação:** o deed.page mantém 5 versões no plano Free. Se um deploy quebrar algo, é possível restaurar uma versão anterior pela API (`POST /v1/sites/freela-clara/versions/{n}/restore` com o token do cofre) ou publicar novamente o commit anterior. O script de deploy não implementa rollback automático.

## 5. Rotina semanal (pode ser executada por agente, sem ação humana)

1. `npm run ops:check` e ler `ops/weekly-report.json`: receita recebida, saldo, vendas, visitas, analytics, câmbio.
2. Verificar issues novas em https://github.com/igor-sbeghen/freela-clara/issues (não responder com dados pessoais; nunca pedir seed).
3. Conferir `https://freela-clara.deed.page/` (status 200) e `https://deed.page/explore` (listagem).
4. Se houver vendas: registrar origem (se o comprador contar), atualizar `ops/PLAYBOOK.md` (seção Status) e considerar conversão quando o valor justificar.
5. Se houver visitas mas nenhuma venda: revisar páginas mais vistas, clareza do checkout e objeções; testar uma melhoria por vez.
6. Se houver poucas visitas: publicar 1–2 conteúdos novos e úteis por semana (não páginas rasas), atualizar links internos, rodar IndexNow e medir.
7. Atualizar a documentação e fazer commit.

**O que um agente não deve fazer sozinho:** converter stablecoins (USDC/USDT), movimentar fundos da carteira (exceto devolução de reembolso aprovada pelo titular), comprar planos/domínios, alterar preço/carteira, publicar posts em redes sociais, revisar juridicamente contratos ou prestar consultoria tributária.

## 6. Suporte e reembolso

- Use os modelos em `ops/PLAYBOOK.md` (seção 6).
- Reembolso dentro de 7 dias: confirmar o recebimento on-chain na rede do pagamento (Base, em USDC, ou Polygon, em USDT), devolver o valor integral na mesma rede e moeda para a carteira pagadora em até 5 dias úteis e publicar o hash da devolução na issue. A taxa de rede do reembolso é paga pelo Freela Clara (sai do saldo da carteira).
- Nunca peça dados pessoais em issue pública. O hash da transação é público e suficiente.
- Se o pedido envolver dados pessoais/LGPD, oriente a não publicar o dado e combine um canal seguro com o titular.

## 7. Manutenção técnica

- **Dependências:** `npm audit` pode acusar vulnerabilidades moderadas em dependências transitivas de build (ex.: svgo/css-select via Astro). Avaliar atualização sem quebrar o build; não rodar `npm audit fix --force` sem testar.
- **Pagamento:** se um RPC público começar a falhar, reordene/remova em `src/config/payment.ts` (`rpcUrls` de cada rede) e teste CORS com `OPTIONS` do domínio de produção. Na Base: mainnet.base.org → 1rpc.io/base → base.drpc.org → base-rpc.publicnode.com. Na Polygon: polygon.drpc.org → 1rpc.io/matic. O `polygon-rpc.com` foi removido (retorna 401 “API key disabled” no navegador) e o `polygon-bor-rpc.publicnode.com` ficou fora porque responde 403 a hash inexistente/consulta de arquivo sem token (funciona para logs, mas gerava erro de console no navegador). O drpc responde recibo, bloco e `eth_getLogs`; o 1rpc é o fallback de recibo. O verificador precisa de pelo menos 2 RPCs saudáveis para confirmação.
- **Redes e tokens:** cada rede em `PAYMENT_NETWORK_LIST` define `tokenAddress`, `tokenDecimals`, `priceUnits`, `rpcUrls`, `explorerBase`, `method` e `proofNetwork`. O USDT da Polygon usa o contrato `0xc2132D05D31c914a87C6611C10748AEb04B58e8F` (6 casas), que passou a aparecer como **USDT0** na carteira após atualização in-place da Tether — os textos avisam isso. Não confundir com o USDT0 de outras redes (não suportadas). Ao adicionar uma rede, atualizar `src/config/payment.ts`, o modal/checkout, `/pro`, textos legais, testes, `PAYMENT_NETWORK_LIST` (o painel `ops:check` e `ops/verify-live.ts` iteram sobre ela) e o bloco inicial em `ops/revenue-config.json`.
- **PDFs:** qualquer mudança em `pdf.ts` deve ser acompanhada de `npm run samples` e inspeção visual de `ops/samples/png/`. Não deixar blocos órfãos (ex.: aceite sozinho em página nova) nem texto cortado.
- **Acessibilidade:** axe-core faz parte do `npm run test:e2e`; mantenha contraste AA (o token `--muted` foi escurecido para passar) e não use `aria-label` em `div` sem role.
- **Revelação ao rolar:** `[data-reveal]` usa só transform, nunca opacity 0, para o conteúdo permanecer acessível e detectável.
- **Preço:** alterar `price`/`priceUnits` em **cada rede** de `src/config/payment.ts` (6,90 → `6900000`, pois USDC e USDT têm 6 casas), `priceBrlReference` (referência em reais, hoje R$ 39) e os textos estáticos de preço em `index.astro` (“US$ 6,90” e “R$ 39” na tabela), `termos.astro` e `pro.astro`; o modal de checkout e o restante da página Pro usam `PAYMENT_CONFIG`. Atualizar `ops/PLAYBOOK.md`, `ops/FINANCE.md`, README e testes.
- **Novo conteúdo:** adicionar artigo em `src/data/articles-extra2.ts` (ou criar módulo e importar em `articles.ts`) ou profissão em `src/data/professions-extra.ts` (a lista completa fica em `professions-all.ts`), com `slug`, `title` (≤ 65 chars), `description` (120–165 chars), `sections` com `id` únicos e `relatedSlugs` existentes. Adicionar links internos contextuais. Não usar `<h1>`/`<h2>` dentro de `html`. Rodar `npm test`: `tests/unit/content.test.ts` valida automaticamente títulos, descrições, seções, FAQs, slugs relacionados e exemplos de cálculo.
- **Loop de aquisição:** o rodapé gratuito em `pdf.ts` (`FREE_PDF_FOOTER_URL`) é clicável e faz parte da estratégia; não remover. O botão `[data-share-whatsapp]` na calculadora só monta um link `wa.me` — não envia nada sozinho.
- **Imagens:** exemplos em `public/exemplos/` (PDFs e PNGs gerados de dados fictícios). Atualizar via `npm run samples` + renderização; não usar imagens de terceiros sem licença.
