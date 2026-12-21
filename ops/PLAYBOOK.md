# Freela Clara — Playbook do negócio

**Última revisão:** 21/12/2026  
**Site:** https://freela-clara.deed.page/  
**Status:** no ar, verificado, sem vendas ainda (receita registrada em 20–21/12/2026: 0,00 USD em USDC na Base e USDT na Polygon).  
**Orçamento gasto até aqui:** R$ 0,00 de R$ 50,00.

---

## 1. Tese em uma página

**Problema.** Freelancers e MEIs digitais perdem dinheiro de três formas silenciosas: cobram pouco porque não sabem sua hora real; perdem tempo montando propostas e recibos em Word; e fecham projetos sem contrato ou com escopo vago. Ao mesmo tempo, evitam mensalidades e desconfiam de ferramentas que pedem login e guardam dados de clientes.

**Solução.** O Freela Clara reúne, em um site estático e sem login:

1. **Precificador** gratuito e completo (faturamento necessário, hora, diária, preço de projeto e composição do faturamento).
2. **Gerador de orçamento** e **gerador de recibo** em PDF, com prévia ao vivo, que funcionam de graça com um rodapé discreto da marca.
3. **Contrato de prestação de serviços** em PDF (13 cláusulas + quadro-resumo), **PDFs sem marca** e **relatório de precificação em PDF** no **Pro**, por **US$ 6,90 em pagamento único**.
4. **Conteúdo orgânico** (6 guias + 6 páginas de profissão) que atrai buscas de cauda longa e alimenta as ferramentas.

**ICP (público prioritário).** Freelancer(a) digital solo — design, desenvolvimento, social media, redação, fotografia, gestão de tráfego e áreas próximas — que vende projetos de aproximadamente R$ 1,5 mil a R$ 15 mil para pequenas e médias empresas, muitas vezes como MEI ou pessoa física. Não é o MEI de comércio local nem a agência estruturada; esses podem comprar, mas não são o alvo da comunicação.

**Por que pagar uma vez.** O concorrente mais próximo cobra mensalidade; o Freela Clara se paga em menos de um mês de assinatura e não pede login. O upgrade não é só “remover marca”: o principal motivo de compra é o **contrato completo**, seguido de documentos sem marca e relatório de preço.

**Fosso defensável (moat) inicial.** Privacidade por padrão (dados só no navegador), ausência de conta, pagamento único, foco no mercado brasileiro e velocidade de uso. O código é simples; a vantagem real virá de execução de conteúdo, confiança e marca.

---

## 2. Oferta, preço e empacotamento

| Plano | Preço | O que inclui | Papel na jornada |
| --- | --- | --- | --- |
| Grátis | R$ 0 | Calculadora completa; orçamento e recibo em PDF com rodapé “Feito com Freela Clara · versão gratuita” | Aquisição, utilidade e loop viral: cada PDF grátis enviado a um cliente leva a marca |
| Pro vitalício | **US$ 6,90** (≈ R$ 39 na referência; ≈ R$ 39,20 a US$ 5,68) em USDC na rede Base ou USDT na rede Polygon, pagamento único | Contrato completo; orçamento e recibo sem marca; relatório de precificação; uso ilimitado; atualizações | Monetização principal |
| Futuro (não implementado) | A validar | “Kit Profissional” com modelos por nicho, guia de escopo e licenças em lote para contabilidades/comunidades | Aumento de ticket depois de validar demanda |

**Regras de preço.**
- Não esconder o pagamento em cripto: a home, o FAQ e a página `/pro` explicam USDC na Base, USDT na Polygon (contrato que pode aparecer como USDT0 na carteira), necessidade de ETH ou POL para taxa e riscos. Isso filtra curiosos e reduz frustração/refund.
- Não dar desconto antes de ter sinal de demanda; preço baixo não resolve falta de tráfego.
- Não criar escassez falsa, depoimento falso, número de clientes inventado ou “de R$ 197 por R$ 37”.

---

## 3. Status verificado em 21/12/2026

- **Site:** publicado no deed.page, versão `v7` (checkout com USDC na Base e USDT na Polygon), 80 arquivos, ~3,5 MB, 35 URLs no sitemap.
- **Conteúdo:** 10 guias e 14 páginas de profissão (designer, desenvolvedor, social media, redator, fotógrafo, gestor de tráfego, videomaker, editor de vídeo, consultor, tradutor, arquiteto, professor particular, ilustrador e assistente virtual), com FAQ, dados estruturados e links para as ferramentas.
- **Indexação:** IndexNow aceito para as 35 URLs (`api.indexnow.org` e Bing); o deed.page expõe `llms.txt`, `llms-full.txt` e versões `.md` de todas as páginas para buscadores e agentes de IA.
- **Listagem:** aprovada na galeria **Explore** do deed.page (categoria “Apps & tools”, tags freelancer, mei, orcamento, contrato, pdf). Isso dá uma fonte pequena, mas real, de descoberta orgânica.
- **Auditoria do site público:** 35 páginas do sitemap com status 200, título, description, canonical e um `<h1>`; 39 links internos verificados; nenhuma imagem quebrada; nenhum erro de console; página 404 correta; checkout com QR carregando e erro de hash inválido funcionando. Na aba Polygon, o contrato oficial é exibido e um hash inexistente consulta os RPCs reais da Polygon no navegador, retornando a mensagem correta de “ainda não encontramos essa transação na rede Polygon”.
- **Verificação on-chain real:** `ops/verify-live.ts` aprovou 4 transações reais — 2 de USDC na Base e 2 de USDT na Polygon (com o destinatário real usado apenas como teste) — e recusou cada uma quando o valor exigido era 1 unidade maior.
- **Pagamento:** endereço público `0x71d66f16243D85E1dE55D1e4ca0C011FEFE894b7` nas redes Base (USDC) e Polygon (USDT); saldo e receita recebida até o fechamento: **0,00 USD**; nenhuma venda.
- **Visitas (7 dias, painel deed.page):** 1 visitante, 1 página vista, 210 robôs filtrados (240 visualizações no analytics, majoritariamente rastreadores). O tráfego humano ainda é essencialmente inexistente — é o gargalo número 1.
- **Loop de aquisição:** todo PDF gratuito leva no rodapé o endereço clicável `freela-clara.deed.page`; a calculadora tem botão de compartilhar o resultado no WhatsApp; as issues de suporte têm modelos prontos (suporte, acesso Pro e reembolso).
- **Segredos:** carteira e token do deed.page fora do repositório, em `C:\dev\freela-clara-vault\` com ACL restrita; nenhum segredo no `dist` publicado.

---

## 4. Como o dinheiro entra e vira pró-labore

### 4.1 Antes da primeira venda (zero ação humana)

1. Comprador abre `/pro` ou uma ação bloqueada (contrato) e clica em comprar.
2. Escolhe a rede na janela de pagamento e envia 6,90 USDC pela Base (taxa em ETH) ou 6,90 USDT pela Polygon (taxa em POL) para a carteira do Freela Clara. O endereço EVM é o mesmo nas duas redes.
3. Cola o hash da transação. O site verifica em RPCs públicos da rede escolhida se houve transferência de pelo menos 6,90 do token oficial para a carteira, com 2 confirmações, e ativa o Pro no navegador.
4. O valor fica em stablecoins na carteira autocustodiada (USDC e/ou USDT conforme a rede do pagamento). O comprador baixa os PDFs; nenhum funcionário ou servidor nosso participa.

### 4.2 Conversão para BRL e pró-labore (exige o titular — KYC)

O Freela Clara não custodia, não converte e não intermedeia criptoativos. Para transformar as stablecoins recebidas em reais e pagar pró-labore, o titular precisa, uma única vez:

1. Abrir conta em uma exchange/corretora brasileira ou global que aceite depósito em **USDC na rede Base** e/ou **USDT na rede Polygon** e permita saque para conta bancária brasileira (verificar rede suportada antes de enviar; algumas corretoras brasileiras podem não listar a Base — nesse caso, usar uma corretora global com KYC ou uma ponte de rede suportada, avaliando custos).
2. Concluir o KYC (documento, selfie, dados bancários). Isso não é terceirizável a um agente e é a única etapa que impede o fluxo 100% autônomo até o pró-labore.
3. Enviar o USDC (rede Base) e/ou o USDT (rede Polygon) da carteira do Freela Clara para o endereço de depósito da exchange, sempre conferindo rede e endereço.
4. Vender as stablecoins por BRL e transferir o valor para a conta bancária do titular.
5. Registrar a operação para fins de IR/impostos e separar uma reserva para tributos sobre a atividade (confirmar com contador). O pró-labore é a retirada periódica desse caixa após reservar tributos e uma reserva de reembolso.

**Recomendação de rotina:** converter somente quando houver um valor que justifique a taxa fixa da exchange (por exemplo, a cada 5–10 vendas ou mensalmente) e manter uma reserva em stablecoins equivalente a 2–3 reembolsos para honrar a garantia de 7 dias sem depender de nova venda.

**Chaves e segurança.** A chave privada da carteira está em `C:\dev\freela-clara-vault\merchant-wallet.json`. Quem tiver acesso a esse arquivo controla os fundos. Faça backup offline em pelo menos dois locais seguros; nunca envie o arquivo por mensagem, e-mail, issue ou repositório. Para valores maiores, considerar migrar para carteira hardware/multisig e atualizar `src/config/payment.ts` (endereço público) — nesse caso, pagamentos antigos continuam válidos porque o comprovante local já foi ativado; novas verificações usarão o novo endereço.

---

## 5. Aquisição sem ação humana rotineira

O produto está pronto; o desafio é distribuição. Sem audiência e sem verba de mídia, o crescimento inicial é lento e composto. As alavancas, em ordem de prioridade:

1. **SEO de cauda longa e utilidade real.** 35 URLs já publicadas (home, 4 ferramentas, Pro, 10 guias, 14 profissões, índice de conteúdo, 4 páginas legais, suporte). Cada página tem título/description próprios, canonical, JSON-LD, links internos e CTA para a ferramenta. O próximo passo é medir indexação e ampliar apenas conteúdo que responda a dúvidas reais (ex.: “quanto cobrar por dia”, “recibo para MEI”, “contrato de design”, “como reajustar preço”).
2. **Loop do PDF grátis.** Todo orçamento/recibo gratuito enviado a um cliente leva o rodapé “Feito com Freela Clara · versão gratuita”. É publicidade orgânica, contextual e não intrusiva. Não remova esse rodapé do plano grátis.
3. **Galeria Explore do deed.page.** Já aprovada. Monitorar se aparece em `/explore` e se gera visitas/referrer `deed.page`.
4. **IndexNow e sitemap.** Submissão das URLs novas a cada publicação (IndexNow é gratuito e sem conta). O Google depende de rastreamento orgânico do sitemap; Search Console exigiria uma conta do titular.
5. **GitHub como vitrine e suporte.** Repositório público com README claro, descrição, tópicos e issues abertas para suporte. Não usar GitHub Pages para o site comercial (proibido nos termos).
6. **Conteúdo em comunidades só onde divulgação é permitida.** Não fazer spam, DMs em massa, posts repetidos, criação de contas falsas ou automação de redes sociais. Se no futuro o titular quiser divulgar em sua rede, usar os textos prontos e ser transparente sobre ser o autor.
7. **Parcerias B2B (quando houver tração).** Contabilidades, comunidades de freelancers, escolas e plataformas podem receber licenças em lote ou link de afiliado; isso exige conversa humana e contrato, então fica para depois de validação.

**O que não fazer:** comprar tráfego antes de validar checkout e oferta; pagar por backlinks; publicar dezenas de páginas quase idênticas (doorway/scaled content); prometer renda; usar prints ou depoimentos falsos; esconder que o pagamento é em cripto.

**Metas conservadoras de 14 dias (hipóteses):** 120–250 sessões, 20–40 PDFs grátis gerados, 4–8 checkouts abertos, 0–2 vendas. Um primeiro sinal verde é **≥1 venda** e **≥3 checkouts**. Sem vendas em 14 dias, diagnosticar separadamente tráfego (poucas sessões), oferta (muitas sessões e pouco checkout) e pagamento (checkouts abertos sem conversão) antes de mexer no preço.

---

## 6. Suporte, reembolso e exceções

- **Canal oficial:** issues em https://github.com/igor-sbeghen/freela-clara/issues (público). Nunca pedir senha, chave privada ou frase-semente; nunca publicar dados de clientes.
- **Bug/PDF:** pedir página, navegador, passos e mensagem de erro; reproduzir localmente com dados fictícios.
- **Pagamento não reconhecido:** pedir apenas hash, valor, rede (Base ou Polygon), token e mensagem exibida; conferir on-chain com `npm run ops:check` e/ou `verifyUsdcPayment` com o contrato/RPCs da rede informada. Se o pagamento chegou e o acesso não liberou, orientar restaurar pelo hash escolhendo a mesma rede; se persistir, gerar nova tentativa ou reembolsar.
- **Rede/token errado:** não houve compra concluída; explicar com empatia que não recebemos os fundos e que a blockchain é irreversível; não prometer recuperação.
- **Reembolso (CDC art. 49):** até 7 dias, sem justificativa. Pedir hash + frase explícita de desistência. Confirmar que o pagamento é nosso, enviar de volta o valor integral na mesma rede e moeda do pagamento — USDC na Base ou USDT na Polygon — para a carteira pagadora (ou endereço indicado) em até 5 dias úteis, cobrindo a taxa de rede do reembolso. Registrar a transação de devolução. Não fazer perguntas invasivas nem exigir dados pessoais.
- **Defeito:** corrigir ou reembolsar; se for bug, criar teste que reproduza antes de fechar a issue.
- **Reclamação sobre contrato/consultoria:** reafirmar que é modelo editável, não é parecer jurídico, e que o contrato é entre usuário e cliente.

**Macro de resposta a reembolso (issue pública):**

> Olá! Recebemos o pedido de reembolso da transação `0x…`. Confirmamos o recebimento de X USDC na rede Base [ou X USDT na rede Polygon]. Vamos devolver o valor integral na mesma rede e moeda para a carteira pagadora (ou para o endereço que você indicar) em até 5 dias úteis, conforme a Política de Reembolso. Assim que o envio for feito, publicamos o hash da devolução aqui. Obrigado por avisar.

---

## 7. Riscos e mitigação

| Risco | Probabilidade | Impacto | Mitigação |
| --- | --- | --- | --- |
| Sem tráfego / sem vendas | Alta no curto prazo | Alto | SEO contínuo, loop do PDF, Explore, GitHub, parcerias; não confundir falta de tráfego com preço |
| Pagamento em cripto afasta o MEI médio | Alta | Alto | Transparência na home/FAQ; testar parceiro Pix/cartão (exige KYC) ou nicho cripto-nativo se houver many checkouts e poucas vendas |
| Queda de RPC público ou congestionamento | Média | Médio | 4 RPCs em cascata na Base e 2 na Polygon (drpc + 1rpc), mensagens claras de “tente novamente”, verificação idempotente; considerar RPC pago só com receita |
| Envio em rede errada / golpe | Média | Médio | Aviso destacado, abas de rede com contrato oficial do token, “nunca pedimos frase-semente”, suporte sem pedir chaves |
| Reembolso ou defeito | Baixa | Médio | Reserva em stablecoins, política clara, processo em 5 dias úteis |
| Perda do token do deed.page | Baixa | Alto | Token no cofre com backup; link de claim como alternativa; site continua no ar mesmo sem token |
| Perda da chave da carteira | Baixa | Muito alto | Backup offline em 2 locais; considerar hardware wallet/multisig ao acumular valor relevante |
| Token de terceiros / golpe de “suporte” | Baixa | Alto | Só usamos issues oficiais; nunca pedimos seed; não clicar em links de “suporte” não solicitados |
| Concorrência (Freelaê etc.) | Alta | Médio | Foco em privacidade, pagamento único, contrato e velocidade; não competir por preço |
| Regulatório/tributário | Média | Médio | Modelo sem custódia/intermediação; consultar contador(a) e advogado(a) antes de escalar; KYC na conversão |
| Dependência do deed.page (Free) | Baixa/média | Médio | Build estático em `dist/` portável para qualquer host comercial; guardar o pacote e o repositório |

---

## 8. Orçamento de R$ 50,00

**Gasto até agora: R$ 0,00.** O produto inteiro roda em planos gratuitos permitidos para uso comercial (deed.page Free + GitHub + RPCs públicos) e o checkout não tem taxa de intermediário.

**Recomendação:** manter os R$ 50 intactos até a primeira venda. Depois, usar no máximo:

- **R$ 0–40/ano** em domínio próprio `.com.br` ou `.com` (opcional; o endereço `freela-clara.deed.page` funciona e o plano Free do deed.page inclui 1 domínio, sujeito à disponibilidade da API). Um domínio melhora confiança e e-mail, mas não traz tráfego por si só.
- **R$ 0** em anúncios antes de pelo menos 3–5 vendas orgânicas; com ticket de ~R$ 39, anúncio pago só fecha a conta com taxa de conversão e público muito bem definidos.
- **Reserva total** dos R$ 50 para reembolsos/custos de conversão se necessário — embora a reserva ideal venha das próprias vendas.

Nada deve ser gasto sem aprovação do titular; os scripts não fazem compras.

---

## 9. Roteiro de 30/60/90 dias

**Dias 1–14 (feito + próximos):** site no ar; verificação completa; IndexNow; GitHub público com README; acompanhar visitas/receita semanalmente; publicar 2–4 novos guias de cauda longa se houver sinal de indexação; revisar copy do checkout conforme abandono.

**Dias 15–30:** analisar `weekly-report.json` (visitas, páginas, checkouts, vendas). Se houver ≥1 venda: documentar origem, pedir feedback opcional ao comprador e repetir o canal. Se houver ≥3 checkouts abertos e 0 vendas: investigar pagamento (guia de compra, RPC, clareza do hash) antes de qualquer outra coisa. Se houver tráfego e pouco checkout: ajustar oferta/hero e provas.

**Dias 31–60:** se vendas orgânicas ≥3/mês, considerar (com o titular) checklist de KYC para parceiro Pix/cartão, que amplia o mercado; testar segundo degrau de preço (kit profissional) ou licenças em lote. Continuar conteúdo apenas com qualidade.

**Dias 61–90:** decidir com dados: (a) escalar SEO/conteúdo e parcerias; (b) pivotar oferta para o público que converteu; (c) se nenhuma venda após tráfego relevante e checkout testado, rever problema de oferta/canal, não cortar preço.

---

## 10. Pendências do titular (o que só o dono pode fazer)

1. KYC em exchange/corretora para converter USDC (Base) e/ou USDT (Polygon) em BRL e retirar pró-labore.
2. Definir e publicar identidade fiscal completa (CNPJ/MEI, se aplicável) e e-mail privado de suporte/privacidade antes de volume maior; revisar Termos, Privacidade, Reembolso e contrato com advogado(a) e contador(a).
3. Fazer backup offline do cofre (`merchant-wallet.json`, `deed-token.txt`) e, se quiser, reivindicar o site no deed.page.
4. Decidir sobre domínio próprio e sobre qualquer gasto dos R$ 50.
5. Se quiser escalar além do boca a boca, autorizar e participar de divulgação em canais com regras próprias (o agente não cria contas nem faz spam).
