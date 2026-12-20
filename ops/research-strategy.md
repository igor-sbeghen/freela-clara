# Freela Clara — parecer de mercado e plano de 14 dias

**20/12/2026** — validação de mercado e lançamento; sem mudanças de produto.

## 1. Crítica honesta

**Veredito.** “Simples, privado, pago uma vez” é defensável, mas o ICP é amplo demais e USDC na Base bloqueia a maioria antes do checkout. Cenário-base: tráfego baixo e 0–2 vendas.

**ICP e dor.** São 17,56 milhões de MEIs ativos [1], mas a maioria não é freelancer digital de projetos: são negócios locais que orçam pelo WhatsApp. Beachhead: freelancer digital solo (design, social media, tráfego, dev, vídeo, copy, consultoria) que vende projetos de R$ 1,5 mil a R$ 15 mil a PMEs, MEI ou informal. A dor é real, mas episódica, e já é atendida por modelos gratuitos e pelo Freelaê: R$ 9,90/mês no Básico (propostas, contratos, recibo e selo) e R$ 29,90/mês no Pro (sem selo, assinatura, portal, Pix/boleto) [2]. O Pro de R$ 37 se paga em ~4 meses contra o Básico, mas entrega menos e atrai quem evita assinatura. “Remover marca” é upgrade fraco com rodapé discreto; o contrato é o motivo mais forte. “Histórico” sem login é local, não sincronizado.

**Pagamento.** Pesquisa MaisMei com ~6 mil usuários (2023): 93% dos MEIs aceitam Pix, principal meio para ~55% [3]. Só 17,2% dos brasileiros já investiram em cripto; 26% dos investidores têm carteira própria e 77% dos que conhecem cripto a acham complexa (Datafolha/Paradigma 2026) [4]. Carteira autocustodiada + USDC na Base é nicho pequeno, menor ainda entre MEIs. Na Base, taxas são cobradas em ETH; sem paymaster/ERC-4337, o comprador precisa de ETH na Base, não só USDC [5]. Cripto afasta o MEI médio e boa parte dos freelancers. O arrependimento de 7 dias do CDC (art. 49) [6] exigirá reembolso em USDC.

**Plataforma e moat.** GitHub Pages não permite site de negócio/e-commerce; monetização aceita é doação/crowdfunding [7][8] — bloqueio de lançamento. Migre a versão comercial para hospedagem estática que permita uso comercial (ex.: Netlify Free [9]) e deixe o GitHub como vitrine/demo, ou confirme com o Support. Um .com.br custa R$ 40/ano [10] e cabe no orçamento. Repositório público expõe paywall contornável: build comercial privado ou cobrança por confiança. Modelos jurídicos, tributos e KYC na conversão para BRL exigem validação contábil/jurídica. “Sem ação humana” só vale no fluxo feliz; exceções e reembolsos serão manuais.

**Posicionamento alternativo.** (a) Estreitar para “do preço ao contrato em 10 minutos, sem login nem mensalidade, para freelancers que fecham projetos”; privacidade como prova. (b) Com pagamento só em cripto, assumir o subnicho on-chain (guia de 3 passos) ou testar versão em inglês para freelancers cripto-nativos globais. (c) Para o MEI médio, usar parceiro de faturamento brasileiro (recebe Pix/cartão e repassa USDC) ou vender em lote a contabilidades/comunidades. Sem (b) ou (c), o teto é o nicho cripto/privacidade.

## 2. Plano orgânico de 14 dias

**Premissa:** 21/12–03/01/2027 pega Natal/Ano-Novo, período fraco para B2B: use os primeiros dias para fundação e indexação; não conclua falha de oferta antes de 2/jan. Proibido: novas contas sociais, Reddit, Product Hunt, tráfego pago, links comprados, DMs em massa. GitHub, Search Console e analytics: só contas existentes.

| Dias | Ação executável por agentes | Saída |
|---|---|---|
| 0–1 | Destravar ToS (host comercial); testar compra real com carteira externa; publicar preço, pagamento em 3 passos, garantia de 7 dias, privacidade, termos e contato. Analytics privacy-first + eventos (calculadora, PDF, checkout, tx, desbloqueio), UTMs e rodapé dos PDFs com URL curta. | Checkout validado; funil e loop de PDF ativos |
| 2–4 | SEO técnico (títulos/meta únicos, canonical, sitemap, robots, Open Graph, JSON-LD, mobile), IndexNow sem conta [11]. Publicar 6 páginas de profissão com calculadora pré-preenchida e 2 guias (contrato, recibo), sem permutar cidades/profissões — doorway e scaled content são spam [12]. | 8 URLs publicadas |
| 5–6 | GitHub: README com demo, prints, casos de uso, tópicos e release; 1–2 PRs em listas awesome só se open source e conforme as regras. Launching Next (grátis, sem conta) [13] e até 2–3 diretórios sem login; ignorar badge/link recíproco ou upgrade pago. | Vitrine e 2–3 submissões |
| 7 | Checkpoint com os dados; feriado não é veredito. | Diagnóstico e ajustes |
| 8–11 | +4–6 páginas de cauda longa (hora por profissão, recibo, entrada em projeto, reajuste 2027); corrigir atrito do checkout. | 12–14 URLs úteis |
| 12–14 | Revisar funil e decidir próximo teste; não escalar conteúdo raso. | Decisão documentada |

**Expectativa realista:** SEO novo leva semanas; diretórios sem login trazem pouco tráfego e compradores improváveis. O canal mais alinhado é o loop do PDF (cada orçamento grátis enviado a um cliente é uma impressão) e a cauda longa; GitHub e diretórios geram indexação, não volume.

## 3. Métricas e metas conservadoras

Metas de 14 dias (hipóteses): **120–250 sessões; 20–40 PDFs grátis; 4–8 checkouts abertos; 0–2 vendas**. Sinal verde: ≥1 venda e ≥4 checkouts. Referências: sessão→checkout ≥2%; checkout→venda ≥20%.

**Dia 7 sem venda** (provável no feriado): <80 sessões ou 0–1 checkout = visibilidade; não mexa no preço — corrija hero/CTA, indexação e rodapé. ≥3 checkouts e 0 venda = pagamento: veja onde abandonam, publique guia de 3 passos e ofereça compra assistida aos 5 primeiros.

**Dia 14 sem venda:**
- **<100 sessões:** teste inválido; distribuição. Não reduza preço nem adicione features; estenda SEO por 30–60 dias ou busque parceiro com audiência.
- **≥100 sessões e <3 checkouts:** oferta/confiança. Estreite o ICP, mostre exemplos, garantia e autor; teste o pacote B2B.
- **≥3–5 checkouts e 0 venda:** pagamento. Priorize Pix via parceiro/merchant of record (com KYC) ou pivote para o nicho cripto-nativo/inglês. Não corte preço.
- **1 venda:** entreviste o comprador, documente a origem e repita o caminho.

## 4. Cinco mudanças de oferta, preço e copy

1. **Hero com ICP estreito e resultado:** “Proposta, contrato e recibo em 10 minutos para freelancers que vendem projetos. Sem login, sem mensalidade. Seus dados não saem do navegador.” Abaixo, print do PDF e CTA para a calculadora.
2. **Pro em torno do contrato:** comparativo Free×Pro com amostra real; Pro = contrato + documentos sem marca + relatório e histórico local exportável. O rodapé discreto é motor de aquisição, não o principal upgrade.
3. **Dois degraus de preço + B2B:** manter US$ 6,90 como entrada e criar “Kit Profissional/MEI” (US$ 14,90–19,90) com contrato, modelos por nicho, guia de escopo/revisões e atualizações; testar “10 licenças” (~US$ 49) para contabilidades/comunidades. Ticket maior dilui taxa de rede e custo da venda.
4. **Transparência de pagamento:** na home, “pagamento único em USDC na Base; requer carteira e ETH na Base para a taxa”, com guia em 3 passos, checagem de rede, aviso de irreversibilidade e garantia de 7 dias. Esconder cripto até o checkout gera abandono; mostrar “Pix via parceiro” quando existir.
5. **Prova e risco:** documentos de exemplo, demo em 3 imagens, identidade/contato do responsável, termos, privacidade e política de reembolso; garantia de 7 dias (CDC art. 49). Sem depoimentos, números ou escassez inventados.

## 5. Fontes consultadas

1. Exame, 13/10/2026 — 17,56 milhões de MEIs ativos: https://exame.com/brasil/impacto-do-pix-mei-deve-ser-de-r-5-bilhoes-ao-longo-de-quatro-anos-diz-governo/
2. Freelaê — planos e preços: https://freelae.com.br/ ; para freelancers: https://freelae.com.br/para-freelancers
3. Terra/Homework, 26/10/2023 — pesquisa MaisMei sobre Pix: https://www.terra.com.br/economia/mesmo-com-risco-tributario-pix-e-o-meio-mais-aceito-por-meis,2d2e4360d31cddc8b2db8431619ffb946rty178w.html
4. Exame/Future of Money, 18/08/2026 — Datafolha/Paradigma cripto: https://exame.com/future-of-money/numero-de-brasileiros-que-ja-investiram-em-criptomoedas-supera-torcida-do-corinthians-diz-datafolha/
5. Base Docs — Network Fees (gás em ETH, paymaster): https://docs.base.org/specifications/transactions/network-fees
6. Brasil — Código de Defesa do Consumidor, art. 49: https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm
7. GitHub Docs — GitHub Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
8. GitHub — Terms for Additional Products and Features (Pages): https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features
9. Netlify — Introducing Netlify’s Free plan: https://www.netlify.com/blog/introducing-netlify-free-plan/
10. Registro.br — registro de domínio R$ 40/ano: https://registro.br/
11. IndexNow — documentação: https://www.indexnow.org/documentation
12. Google Search Central — Spam policies (doorway abuse, scaled content abuse): https://developers.google.com/search/docs/essentials/spam-policies
13. Launching Next — Submit Your Project: https://launchingnext.com/submit/
