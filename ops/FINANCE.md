# Freela Clara — Modelo financeiro e orçamento

**Data-base:** 20/12/2026  
**Preço do Pro:** US$ 6,90 (pagamento único em USDC na rede Base ou USDT na rede Polygon).  
**Referência cambial usada:** US$ 1 ≈ R$ 5,68 (cotação de referência do painel `npm run ops:check`; varia diariamente).  
**Orçamento total disponível:** R$ 50,00. **Gasto até agora:** R$ 0,00.

> Este documento é uma ferramenta de gestão, não consultoria tributária. Impostos, contribuições e obrigações variam conforme o regime e a situação do titular; confirme com contador(a).

## 1. Estrutura de custos e margem

| Item | Custo | Observação |
| --- | --- | --- |
| Hospedagem (deed.page Free) | R$ 0,00/mês | Estático, comercial permitido, 25 MB por site, 10 GB/mês de transferência (uso razoável). Selo “Published with deed.page” incluso. |
| Código e suporte (GitHub) | R$ 0,00/mês | Repositório público e issues. |
| Verificação de pagamento (RPCs públicos da Base e da Polygon) | R$ 0,00 | 4 provedores em cascata na Base e 2 na Polygon; sem chave paga. |
| Ferramentas de build e PDFs | R$ 0,00 | Rodam no navegador do comprador e no build local. |
| Recebimento (USDC na Base ou USDT na Polygon) | Taxa de rede paga pelo comprador | O Freela Clara não paga taxa para receber; pagamento único, sem intermediário. |
| Conversão para BRL (exchange) | Spread/taxa da exchange + eventual taxa de saque | Só ocorre quando o titular converte; estimativa conservadora de 1%–2% para planejamento. |
| Tributos sobre a receita | Variável conforme regime | Não incluídos nas projeções abaixo; reservar conforme orientação contábil. |
| Reembolsos (CDC art. 49) | Até 1 preço por venda, em até 7 dias | Reservar em stablecoins; a taxa de rede do reembolso (na mesma rede do pagamento) é paga pelo Freela Clara. |

**Margem de contribuição antes de conversão e tributos:** aproximadamente 100% (o custo variável é próximo de zero). Isso significa que qualquer venda acima de zero já contribui positivamente; o desafio não é margem, é **volume**.

## 2. Break-even e retorno do orçamento

- **Break-even operacional mensal:** R$ 0,00 de custo fixo → qualquer venda cobre o custo do mês. O primeiro custo relevante só aparece se o titular optar por domínio próprio (~R$ 40/ano), remoção do selo (US$ 8,99 uma vez) ou plano Hobby (US$ 5,99/mês).
- **Payback do orçamento de R$ 50:** com US$ 6,90 ≈ R$ 39,19 por venda, **2 vendas** geram ≈ R$ 78,38 e recuperam o orçamento total. **1 venda** já cobre ≈ 78% dos R$ 50.

## 3. Cenários de receita bruta (sem deduzir tributos)

| Vendas | Receita bruta (USDC ou USDT, em US$) | Equivalente em BRL a 5,68 | Comentário |
| ---: | ---: | ---: | --- |
| 0 | US$ 0,00 | R$ 0,00 | Estado verificado em 20/12/2026 |
| 1 | US$ 6,90 | R$ 39,19 | Primeiro sinal de produto; documentar origem |
| 2 | US$ 13,80 | R$ 78,38 | Recupera o orçamento total de R$ 50 |
| 5 | US$ 34,50 | R$ 195,96 | Validação inicial; ainda insuficiente para pró-labore relevante |
| 10 | US$ 69,00 | R$ 391,92 | Sinal de tração moderada |
| 30 | US$ 207,00 | R$ 1.175,76 | Meta mensal plausível apenas com SEO maduro/parcerias |
| 100 | US$ 690,00 | R$ 3.919,20 | Escala que exigiria novos canais e possivelmente ticket maior |

**Leitura honesta:** o bilhete de US$ 6,90 é ótimo para conversão e para pagar o orçamento, mas o volume necessário para um pró-labore significativo é alto. Depois de validar o checkout e a oferta, as alavancas de receita são: (1) aumentar tráfego orgânico qualificado; (2) elevar ticket com um “Kit Profissional” (ex.: US$ 17,90–19,90) ou licenças em lote; (3) reduzir atrito de pagamento com Pix/cartão via parceiro com KYC, ampliando o público.

## 4. Exemplo de apuração por venda (ilustrativo)

| Etapa | Valor para 1 venda | Observação |
| --- | ---: | --- |
| Preço recebido (USDC na Base ou USDT na Polygon) | US$ 6,90 | Fica na carteira até a conversão |
| Equivalente em BRL (referência) | R$ 39,19 | Cotação de 20/12/2026 |
| Reserva para tributos (exemplo hipotético de 10%) | −R$ 3,92 | Percentual apenas ilustrativo; definir com contador(a) |
| Custo de conversão (exemplo hipotético de 1,5%) | −R$ 0,59 | Varia por exchange e volume |
| **Contribuição líquida ilustrativa** | **R$ 34,68** | Antes de IR pessoal e de eventual domínio |

Os percentuais de tributos e conversão são hipóteses de planejamento, não orientação fiscal. O painel `npm run ops:check` registra a receita bruta em stablecoins por rede (USDC na Base e USDT na Polygon) e a referência em BRL; a apuração líquida depende da exchange e da contabilidade do titular.

## 5. Pró-labore: regra de retirada sugerida

1. **Reserva de reembolso:** manter em stablecoins o equivalente a 2–3 preços (≈ US$ 14–21) enquanto houver vendas recentes, na mesma rede/moeda em que as vendas foram recebidas.
2. **Reserva de tributos:** separar o percentual definido com contador(a) antes de qualquer retirada.
3. **Conversão em lote:** converter para BRL quando o valor acumulado justificar a taxa fixa da exchange (ex.: a cada 5–10 vendas ou mensalmente).
4. **Pró-labore:** retirar periodicamente o valor que exceder as reservas, como remuneração do titular; não confundir receita bruta com renda disponível.
5. **Reinvestimento mínimo:** não há custo fixo; se quiser reinvestir, priorizar domínio próprio (~R$ 40/ano) e, só depois de validação, remoção do selo do deed.page (US$ 8,99) ou plano Hobby (US$ 5,99/mês).

## 6. Uso planejado do orçamento de R$ 50

| Prioridade | Item | Custo | Quando | Status |
| --- | --- | ---: | --- | --- |
| 1 | Hospedagem, código e checkout | R$ 0 | Já em uso | Ativo, R$ 0 |
| 2 | Reserva de reembolso/conversão | Dentro dos R$ 50 se necessário | Somente se houver venda e imprevisto | Não utilizado |
| 3 | Domínio próprio `.com.br` | ~R$ 40/ano | Opcional, após primeira venda ou decisão do titular | Não contratado |
| 4 | Remover selo deed.page | US$ 8,99 (~R$ 51) | Não cabe no orçamento atual; só com receita | Não contratado |
| 5 | Anúncios | R$ 0 por enquanto | Somente com produto validado e CAC comprovadamente menor que a margem | Não contratado |

**Decisão padrão:** não gastar nada antes da primeira venda; manter o orçamento como reserva. Nenhum script do projeto realiza compras.

## 7. Indicadores para acompanhar toda semana

Comando: `npm run ops:check` (gera `ops/weekly-report.json`).

- **Receita recebida por rede** (USDC na Base + USDT na Polygon) e número de transferências desde o bloco inicial de cada rede.
- **Saldo da carteira** por token (USDC e USDT).
- **Visitas humanas (7 dias):** visitantes, páginas vistas e páginas mais acessadas.
- **Checkouts e vendas:** abertos, pagos, abandono; quando houver venda, registrar origem (SEO, Explore, PDF, GitHub).
- **Reembolsos:** quantidade e valor; manter sempre abaixo da reserva.
- **Taxa de conversão:** vendas ÷ visitantes e vendas ÷ checkouts abertos.

## 8. Metas financeiras conservadoras

- **14 dias:** 0–2 vendas; receita bruta de até ~R$ 78; orçamento de R$ 50 recuperado se 2 vendas.
- **60 dias:** 5–15 vendas acumuladas (≈ R$ 196–588 brutos) e definição sobre ticket maior e/ou parceiro Pix/cartão.
- **90 dias:** decidir com dados se o negócio escala com SEO/parcerias, se muda de oferta ou se é mantido como renda complementar. Sem vendas após tráfego relevante, revisar canal e oferta antes de qualquer desconto.
