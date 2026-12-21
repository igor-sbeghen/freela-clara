# Freela Clara — Lançamento e plano orgânico de 14 dias

**Data do lançamento:** 20/12/2026  
**Site:** https://freela-clara.deed.page/ (deploy `v7` no deed.page: checkout com USDC na Base e USDT na Polygon)  
**Código:** https://github.com/igor-sbeghen/freela-clara (público; issues abertas para suporte, com modelos prontos)  
**Galeria:** listagem “Freela Clara” aprovada em https://deed.page/explore (categoria Apps & tools)  
**Indexação:** IndexNow submetido em 20/12/2026 para as 35 URLs do sitemap; `api.indexnow.org` e `bing.com/indexnow` responderam 200 na última rodada.  
**Receita em 20/12/2026:** 0,00 USD (nenhuma venda em USDC na Base nem em USDT na Polygon). **Orçamento gasto:** R$ 0,00.

---

## 1. O que já está ativo (sem ação humana)

- **Produto completo:** calculadora gratuita; gerador de orçamento e recibo em PDF (grátis com marca); contrato de 13 cláusulas, PDFs sem marca e relatório de preço no Pro.
- **Checkout funcional (duas redes):** USDC na rede Base ou USDT na rede Polygon, com abas de rede acessíveis por teclado, QR Code, cópia de endereço, verificação on-chain por RPC público em cascata, 2 confirmações, ativação automática, restauração por hash (escolhendo a rede usada), bloqueio de hash inválido e de pagamento insuficiente. Testado com transações reais das duas redes (sem movimentar fundos nossos: 2 USDC na Base e 2 USDT na Polygon, com subpagamento recusado) e com RPC mockado no E2E (Base e Polygon). O contrato USDT da Polygon pode aparecer como USDT0 na carteira; o contrato oficial é o mesmo `0xc2132D05D31c914a87C6611C10748AEb04B58e8F`.
- **Conteúdo:** 10 guias longos (precificação, preço de projeto, finanças, recibo MEI, orçamento, contrato, entrada/sinal, reajuste 2027, taxas de cartão/boleto/Pix e escopo aberto) e 14 páginas de profissão (designer, desenvolvedor, social media, redator, fotógrafo, gestor de tráfego, videomaker, editor de vídeo, consultor, tradutor, arquiteto, professor particular, ilustrador e assistente virtual), todas com FAQ, dados estruturados e links para as ferramentas.
- **Loop de aquisição:** o rodapé de todo PDF gratuito exibe e vincula `freela-clara.deed.page`; a calculadora tem botão para compartilhar o resultado no WhatsApp; as issues de suporte têm modelos de suporte, acesso Pro e reembolso.
- **Confiança/legal:** Termos, Privacidade, Reembolso (7 dias – CDC art. 49), Suporte, avisos de risco cripto e disclaimers jurídicos/contábeis.
- **SEO técnico:** sitemap-index.xml + sitemap-0.xml (35 URLs), robots.txt, canonicals, Open Graph com imagem 1200×630, JSON-LD (Organization, WebSite, WebApplication, Article, FAQPage, BreadcrumbList, Product/Offer), `llms.txt` automático do deed.page, versões em markdown para agentes. Títulos e descrições das principais páginas comerciais foram encurtados para caber melhor nos resultados de busca.
- **Operação:** `npm run ops:check` (receita on-chain nas duas redes, visitas, analytics, câmbio), `ops/deploy.mjs`, `ops/indexnow.mjs`, `ops/verify-live-site.mjs`, `ops/verify-live.ts`.
- **Qualidade:** `astro check` sem erros/avisos; 101 testes unitários (Vitest), incluindo verificação e licença para Base/Polygon; 24 testes E2E (Playwright), incluindo compra simulada em USDT na Polygon; auditoria de acessibilidade axe-core sem violações graves.
- **Segurança:** segredos fora do repositório e do build; varredura do `dist/` sem tokens/chaves; site estático sem backend nem banco de dados.

## 2. Diagnóstico inicial

- **Visitas:** 1 visitante e 1 página vista nos primeiros registros (7 dias), 210 robôs filtrados e 240 visualizações no analytics (quase todas de rastreadores). O deed.page já registra rastreadores de IA e buscadores; IndexNow foi aceito para 35 URLs. Ainda não há tráfego humano relevante.
- **Conversão:** não mensurável com 1 visita. Nenhum checkout aberto por visitante real até o fechamento. O checkout foi testado no navegador contra RPCs reais com hash inexistente e respondeu corretamente.
- **Listagem:** aprovada na galeria Explore; pode gerar algumas visitas qualificadas, mas é uma fonte pequena.
- **Conclusão:** o produto, o checkout e a base de conteúdo estão prontos; o trabalho dos próximos 14 dias é **distribuição orgânica e indexação**, sem confundir ausência de tráfego com falha de oferta.

### Rodada 2 — melhorias já entregues (20/12/2026)

- 4 novos guias (entrada/sinal, reajuste 2027, taxas de cartão/boleto/Pix e escopo aberto) e 8 novas páginas de profissão, totalizando 35 URLs no sitemap.
- Rodapé dos PDFs gratuitos com o endereço clicável do site (loop de aquisição) e botão de compartilhar o resultado no WhatsApp na calculadora.
- Links para os PDFs de exemplo (orçamento, recibo, contrato e relatório) na home, na página Pro, no contrato e no precificador, para reduzir a desconfiança antes da compra.
- Modelos de issue no GitHub para suporte, acesso Pro e reembolso; ordem dos RPCs ajustada após teste real no navegador (mainnet → 1rpc → drpc → publicnode).
- Títulos e descrições comerciais encurtados; referência em reais atualizada para ≈ R$ 39 (US$ 6,90 × 5,68).
- Distribuição sem criação de contas: 3 pull requests abertos em listas colaborativas de ferramentas — `juniorabranches/ferramentas-uteis-gratuitas#3` (lista brasileira de ferramentas gratuitas para empreendedores), `gmartins-dev/links#39` (lista brasileira de recursos para devs, 400+ estrelas) e `kleogeos/awesome-freelance-tools#39` (lista internacional de ferramentas para freelancers). Todos descrevem com transparência o plano gratuito e o Pro opcional, sem links de afiliado.
- Release `v1.0.0` publicada no GitHub com notas do produto e links para a documentação.
- Listagem na galeria Explore atualizada para um título mais descritivo (“Freela Clara — orçamento, recibo e contrato em PDF”) e descrição com chamada para o teste gratuito; status permanece aprovado.

### Rodada 3 — segunda opção de pagamento: USDT na Polygon (21/12/2026)

- Checkout com abas **USDC · Base** (padrão) e **USDT · Polygon**, navegáveis por teclado (setas/Home/End), com valor, contrato oficial, taxa de rede (ETH ou POL), explorador (Basescan ou Polygonscan) e aviso de que o USDT da Polygon pode aparecer como **USDT0** na carteira (mesmo contrato `0xc2132D05D31c914a87C6611C10748AEb04B58e8F`, 6 casas). O endereço de recebimento é o mesmo EVM nas duas redes.
- Prova local passa a gravar método e rede (`usdc-base`/`base` ou `usdt-polygon`/`polygon`); comprovantes antigos continuam válidos. Restauração por hash exige escolher a mesma rede do pagamento.
- Termos, Privacidade, Reembolso, Suporte, FAQ da home, `/pro`, rodapé e modelos de issue atualizados: reembolso é devolvido na mesma rede e moeda do pagamento.
- `ops/verify-live.ts` aprova transações reais nas duas redes (2 USDC na Base + 2 USDT na Polygon) e recusa subpagamento. `npm run ops:check` acompanha saldo e transferências por rede (`startBlocks` em `ops/revenue-config.json`).
- RPCs da Polygon no navegador: `polygon.drpc.org` → `1rpc.io/matic` (o `polygon-rpc.com` retornou 401 e o publicnode responde 403 a hash inexistente). Para `eth_getLogs` em faixas grandes, os scripts de ops usam `logsRpcUrls` (publicnode).
- Testes: 101 unitários (novos casos de USDT/Polygon e licença) e 24 E2E (novo fluxo de compra em USDT na Polygon com RPC mockado). `astro check` sem erros/avisos. Publicação no deed.page tem limite de 6 deploys por hora no plano Free — se ocorrer 429, aguardar o `retry_after`; logo após o deploy pode haver alguns segundos de cache antigo no edge (repetir a auditoria).

## 3. Plano de 14 dias (21/12/2026 a 03/01/2027)

O período pega Natal e Ano-Novo (semana fraca para B2B). Use os primeiros dias para consolidar indexação e conteúdo; não conclua que a oferta falhou antes de 2/jan.

| Dia | Ação (executável por agente, sem criar contas) | Saída / verificação |
| --- | --- | --- |
| 0 (feito) | Site no ar, verificação pública completa, IndexNow, galeria Explore, GitHub público com README e tópicos | `ops/live-verification.json`, `ops/deploy-state.json`, este arquivo |
| 1 | Conferir indexação: pesquisar `site:freela-clara.deed.page` no Bing/DuckDuckGo e verificar se o deed.page lista as páginas em `/llms.txt` e nos arquivos `.md`; revisar `ops/weekly-report.json` | Captura do resultado e eventuais URLs ausentes |
| 2–3 | Publicar 2 novos guias de cauda longa com procura real e link para as ferramentas (sugestões abaixo); atualizar links internos de artigos existentes | 2 URLs novas, `npm run check/test/e2e`, deploy, IndexNow |
| 4–5 | Melhorar prova na home e nas páginas de ferramenta: incluir exemplos de PDF (recibo e relatório) na seção de amostra e conferir mensagem de primeira dobra | Build + screenshots + teste E2E |
| 6 | Publicar 1–2 páginas de profissão adicionais (ex.: videomaker, consultor) se as 6 atuais já estiverem indexadas; evitar páginas rasas | Páginas novas úteis + FAQ + exemplo |
| 7 | Checkpoint com dados de `npm run ops:check`: visitas, páginas, checkouts, vendas | Diagnóstico escrito em `ops/weekly-report.json` (não mudar preço no feriado) |
| 8–9 | Conteúdo de fundo de funil: “Como cobrar entrada/sinal em projeto de freelancer”, “Como reajustar seus preços em 2027”, “Taxa de cartão e boleto: como embutir no preço” | 2–3 guias com CTA para orçamento/calculadora |
| 10–11 | Revisar atrito do checkout com sessões gravadas localmente (Playwright): clareza do valor, do QR e do hash; testar em celular real se possível | Checklist de UX e correções |
| 12 | Verificar menções/referrers no deed.page e issues do GitHub; responder dúvidas sem dados pessoais | Relatório semanal atualizado |
| 13–14 | Fechar diagnóstico: (a) tráfego, (b) oferta, (c) pagamento; decidir próximo teste (novo conteúdo, parceria, guia de compra) | Decisão registrada e plano de 30 dias |

**Sugestões de pauta (não publicar todas de uma vez):**
1. Como cobrar entrada (sinal) em projetos de freelancer — com modelo de texto para o cliente.
2. Como reajustar o preço dos seus serviços em 2027 sem perder clientes.
3. Taxa de cartão, boleto e Pix: como considerar no preço do projeto.
4. Escopo aberto: como identificar e cobrar pedidos extras antes que virem prejuízo.
5. Quanto cobrar por dia como freelancer (diária x meia diária).
6. Contrato para designer/social media: o que adaptar no modelo padrão.

## 4. Canais e regras

- **SEO orgânico:** prioridade. Publicar menos e melhor; cada guia precisa de exemplos, FAQ e links contextuais. Atualizar `sitemap`/IndexNow após cada deploy.
- **Loop do PDF:** cada orçamento ou recibo grátis leva o rodapé do Freela Clara; é o canal mais alinhado ao produto. Não remover.
- **Galeria Explore:** manter a listagem; responder a feedbacks; monitorar referrer `deed.page`.
- **GitHub:** repositório público, tópicos e README; issues como suporte. Não usar GitHub Pages para o site comercial.
- **Parcerias (depois da primeira venda):** contabilidades digitais, comunidades de freelancers, criadores de conteúdo sobre freelance/MEI. Abordagem humana, personalizada e sem spam; oferecer licenças em lote ou comissão apenas se houver acordo claro e autorização do titular.
- **Proibido:** criar contas em redes sociais, DMs em massa, posts repetidos, comprar tráfego/backlinks, usar escassez ou depoimentos falsos, ocultar que o pagamento é em cripto.

## 5. Metas e regra de decisão

**Metas conservadoras de 14 dias:** 120–250 sessões; 20–40 PDFs grátis; 4–8 checkouts abertos; 0–2 vendas.

- **Dia 7 sem venda (esperado no feriado):** menos de 80 sessões ou 0–1 checkout → foco em visibilidade/indexação; não alterar preço. 3+ checkouts e 0 venda → investigar pagamento.
- **Dia 14 sem venda:**
  - **Menos de 100 sessões:** teste de tráfego inválido; continuar SEO por 30–60 dias e buscar parceiro com audiência. Não cortar preço.
  - **100+ sessões e menos de 3 checkouts:** problema de oferta/confiança; ajustar primeira dobra, prova e chamada para o contrato (principal motivo de compra).
  - **3–5 checkouts e 0 venda:** problema de pagamento; publicar guia visual de compra, revisar mensagens de erro/RPC e considerar parceiro Pix/cartão (exige KYC do titular).
  - **1+ venda:** documentar origem, pedir feedback opcional e repetir o caminho.

## 6. Checklist para o titular (quando quiser sair do orgânico e escalar)

- [ ] KYC em exchange/corretora para converter USDC (Base) e/ou USDT (Polygon) em BRL e retirar pró-labore.
- [ ] Reivindicar o site no deed.page (link no cofre) ou guardar bem o token; ambos já garantem o deploy atual.
- [ ] Definir CNPJ/MEI, e-mail privado de suporte/privacidade e revisão jurídica/contábil antes de volume maior.
- [ ] Decidir sobre domínio próprio (~R$ 40/ano) e uso dos R$ 50.
- [ ] Se quiser anúncios ou parcerias, participar da criação de conta/negociação; nenhum valor será gasto sem autorização.
