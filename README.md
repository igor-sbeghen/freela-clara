# Freela Clara

> **Projeto descontinuado e arquivado (21/12/2026).** O site foi retirado do ar no deed.page, a listagem na galeria Explore foi removida, o token de publicação foi revogado e os pull requests em listas de terceiros foram fechados. O código permanece aqui apenas como registro histórico; os links abaixo para o site não funcionam mais.

**Site público (fora do ar):** https://freela-clara.deed.page/  
**Produto:** calculadora de preço, gerador de orçamento, recibo e contrato de prestação de serviços em PDF para freelancers e MEIs brasileiros.  
**Modelo:** grátis para calcular e gerar PDFs com marca; **Pro vitalício por US$ 6,90** (≈ R$ 39 na cotação de referência), pagamento único em **USDC na rede Base** ou **USDT na rede Polygon**, sem assinatura e sem login.

> O Freela Clara é uma ferramenta de apoio à precificação e à geração de documentos. Não substitui contador(a), advogado(a) ou consultoria tributária. Os documentos gerados são de responsabilidade de quem os utiliza.

## O que está pronto

| Área | Estado | Onde |
| --- | --- | --- |
| Site institucional, SEO técnico (canonical, OG, JSON-LD, sitemap, robots) | No ar em produção | `src/pages/`, `src/layouts/BaseLayout.astro` |
| Calculadora de preço (hora, diária, projeto, composição do faturamento) | Completa e gratuita | `/precificador` — `src/lib/pricing.ts`, `src/scripts/calculator.ts` |
| Gerador de orçamento/proposta em PDF com prévia ao vivo, itens, desconto, Pix, logo | Completo; grátis com marca, Pro sem marca | `/orcamento` — `src/lib/pdf.ts`, `src/scripts/orcamento.ts` |
| Gerador de recibo em PDF com valor por extenso | Completo; grátis com marca, Pro sem marca | `/recibo` — `src/scripts/recibo.ts`, `src/lib/money.ts` |
| Contrato de prestação de serviços em PDF (13 cláusulas + quadro-resumo) | Completo; incluído no Pro | `/contrato` — `src/lib/contract-clauses.ts`, `src/scripts/contrato.ts` |
| Relatório de precificação em PDF | Completo; incluído no Pro | `/precificador` — `src/lib/pdf.ts` |
| Checkout cripto nativo (USDC na Base ou USDT na Polygon): abas de rede, QR, cópia de endereço, verificação on-chain por RPC público, ativação automática, restauração por hash | Funcional, sem intermédio e sem KYC | `src/scripts/checkout.ts`, `src/lib/crypto.ts`, `src/lib/license.ts` |
| Conteúdo orgânico | 10 guias + 14 páginas de profissão (35 URLs no sitemap) | `src/data/`, `/conteudo`, `/quanto-cobrar/[slug]` |
| Loop de aquisição no PDF grátis | Rodapé com `freela-clara.deed.page` clicável + botão de compartilhar resultado no WhatsApp | `src/lib/pdf.ts`, `/precificador` |
| Termos, privacidade, reembolso e suporte | Publicados | `/termos`, `/privacidade`, `/reembolso`, `/suporte` |
| Deploy gratuito com uso comercial permitido | Publicado no deed.page, listado na galeria Explore | `ops/deploy.mjs`, `ops/deploy-state.json` |
| Painel operacional (receita on-chain + visitas + câmbio) | Script de linha de comando | `npm run ops:check` — `ops/weekly-check.ts` |
| Documentação de negócio, finanças e operação | Neste repositório | `ops/PLAYBOOK.md`, `ops/FINANCE.md`, `ops/LAUNCH.md`, `ops/AGENT-PLAYBOOK.md` |

## Como o Pro é pago (e como o dinheiro chega até você)

1. Na janela de pagamento, o comprador escolhe a rede e envia **6,90 USDC pela rede Base** ou **6,90 USDT pela rede Polygon** para a mesma carteira pública do Freela Clara (endereço EVM único):
   `0x71d66f16243D85E1dE55D1e4ca0C011FEFE894b7`.
2. O comprador cola o **hash da transação** na janela de pagamento. O site consulta, direto em RPCs públicos da rede escolhida, o recibo da transação e confere se houve transferência do token oficial — USDC na Base (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`) ou USDT na Polygon (`0xc2132D05D31c914a87C6611C10748AEb04B58e8F`, que pode aparecer como USDT0 na carteira) — para a carteira, com no mínimo 2 confirmações. A taxa de rede é paga pelo comprador em ETH (Base) ou POL (Polygon).
3. Se o pagamento estiver correto, o Pro é ativado automaticamente no navegador (sem login, sem servidor nosso). Em outro navegador, o acesso é restaurado pelo mesmo hash, escolhendo a mesma rede.
4. O dinheiro fica em stablecoins (USDC e/ou USDT) na carteira autocustodiada. **A conversão para reais e a retirada do pró-labore exigem uma conta de exchange/corretora com KYC do titular** — nenhum sistema técnico substitui esse passo regulatório. O passo a passo está em `ops/PLAYBOOK.md` e `ops/FINANCE.md`.

A carteira e a chave privada **não ficam no repositório**. Elas estão no cofre local `C:\dev\freela-clara-vault\` (fora do git); o mesmo vale para o token de dono do deed.page. Veja `C:\dev\freela-clara-vault\README.txt`. Faça backup offline.

## Stack

- **Astro 7** (site estático, sem servidor de aplicação) + TypeScript
- **CSS próprio** com fontes variáveis locais (Fraunces + Inter via `@fontsource-variable`)
- **jsPDF + jsPDF-AutoTable** para os PDFs gerados no navegador
- **qrcode** para o QR Code do endereço no checkout
- **ethers** apenas nos scripts operacionais (criar carteira; verificação on-chain usa JSON-RPC puro)
- **Vitest** (unidade), **Playwright** (E2E, mobile e axe-core)
- **deed.page** (hospedagem estática gratuita para projetos e uso comercial, com analytics sem cookies)

## Estrutura

```
src/
  components/        Header, Footer, Icon, Logo, FAQ, CTA, modal de checkout
  config/payment.ts  preço, endereço público, redes Base/USDC e Polygon/USDT, RPCs, contratos, links
  data/              artigos (10) e profissões (14), com testes de integridade em tests/unit/content.test.ts
  layouts/           BaseLayout (SEO/OG/JSON-LD), LegalLayout
  lib/               pricing, money, documents, contract-clauses, pdf, crypto, license, seo, url, storage
  pages/             home, ferramentas, pro, conteúdo, profissões, legal, 404, robots
  scripts/           calculator, orcamento, recibo, contrato, checkout, global, profile-editor
  styles/            global.css, tools.css
tests/
  unit/              101 testes (Vitest), incluindo integridade do conteúdo e licença Base/Polygon
  e2e/               core, mobile, a11y (Playwright)
ops/
  deploy.mjs         publica dist/ no deed.page e atualiza a galeria
  weekly-check.ts    painel: receita on-chain (USDC na Base + USDT na Polygon), visitas, câmbio
  verify-live.ts     verifica o verificador contra transações reais das redes aceitas (sem mover fundos)
  verify-live-site.mjs  auditoria do site público (sitemap, links, imagens, checkout)
  make-assets.mjs    gera og.png e apple-touch-icon.png
  sample-pdfs.ts     gera PDFs de exemplo para inspeção
  PLAYBOOK.md, FINANCE.md, LAUNCH.md, AGENT-PLAYBOOK.md
  research-strategy.md, legal-notes.md (insumos dos subagentes)
```

## Rodar localmente

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # gera dist/
npm run preview    # serve dist/
```

## Testes e verificações

```bash
npm run check          # astro check (TypeScript + Astro)
npm test               # 101 testes unitários (Vitest)
npm run test:e2e       # 24 testes Playwright (desktop, mobile e axe-core)
npm run ops:check      # painel de receita/visitas/câmbio (lê o token no cofre)
npx tsx ops/verify-live.ts        # verificação on-chain real (não movimenta fundos)
node ops/verify-live-site.mjs     # auditoria do site público
```

Cobertura dos testes E2E: home e navegação; calculadora com validação, composição e link de compartilhamento no WhatsApp; **compra do Pro com RPC mockado** (hash inválido → hash válido → ativação → download do relatório → persistência); compra em **USDT na Polygon** (troca de aba por teclado, contrato oficial, USDT0, verificação, comprovante e método gravado); orçamento com upload de logo e persistência de perfil; recibo com valor por extenso; contrato bloqueado no grátis e liberado no Pro; página Pro (preço, QR, cópia, restauração); 35 rotas com canonical/JSON-LD; artigos e profissões; 404; mobile 390×844 sem overflow; acessibilidade WCAG 2.2 A/AA com axe-core nas páginas principais.

## Publicar

O deploy é feito no deed.page (arquivos estáticos, gratuito, uso comercial permitido):

```bash
npm run build
npm run deploy
```

O script empacota `dist/` em tar.gz (< 4 MB), envia para `https://deed.page/v1/sites/freela-clara`, salva o token no cofre fora do repositório e atualiza a listagem na galeria Explore. O site fica em https://freela-clara.deed.page/. O selo “Published with deed.page” no canto é do plano gratuito; remover (US$ 8,99 uma vez) ou assinar Hobby (US$ 5,99/mês) é opcional e só faz sentido depois de receita. As issues de suporte usam modelos prontos em `.github/ISSUE_TEMPLATE/` (suporte, acesso Pro e reembolso).

**Por que não GitHub Pages?** A documentação do GitHub Pages proíbe uso como hospedagem de negócio online/e-commerce. O GitHub é usado apenas como vitrine de código e canal de suporte; a hospedagem comercial está no deed.page, cujos termos permitem uso comercial em todos os planos.

## Limitações e pendências do dono

O produto está no ar e o fluxo de compra funciona tecnicamente sem ação humana. Para escalar e converter receita em pró-labore com segurança regulatória, estas são as únicas pendências que dependem do titular:

1. **KYC em exchange/corretora** para converter USDC (rede Base) e/ou USDT (rede Polygon) em BRL e transferir para conta bancária; sem isso, o valor fica em stablecoins na carteira.
2. **Identidade legal e canal privado**: os Termos identificam o operador como Igor Sbeghen, pessoa física. Para volume maior, avaliar CNPJ/MEI, e-mail privado de suporte/privacidade e revisão por advogado(a)/contador(a). O suporte atual é por issues públicas do GitHub, sem dados pessoais.
3. **Reivindicar o site no deed.page** (link no cofre) se quiser painel próprio e recuperação de acesso; o token já permite deploy e o site funciona sem isso.
4. **Domínio próprio** (opcional): o plano Free do deed.page inclui 1 domínio, sujeito à disponibilidade da API; `.com.br` custa cerca de R$ 40/ano (caberia nos R$ 50, que seguem intactos).
5. **Revisão jurídica** dos termos, da política de privacidade e do modelo de contrato antes de escalar.

Detalhes completos em `ops/PLAYBOOK.md`.
