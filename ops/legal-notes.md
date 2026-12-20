# Freela Clara — notas de apoio (não é parecer jurídico)

**Data-base:** dezembro/2026. **Uso:** embasar textos e modelos do site; não é parecer jurídico nem garantia de resultado. Leis e interpretação mudam; valide com advogado(a) e contador(a) antes de publicar ou escalar.

## 1. Contrato de prestação de serviços (B2B e atenção ao consumidor)

**Regime.** Liberdade contratual limitada pela função social e boa-fé (CC, arts. 421–422); serviços civis seguem os arts. 593 e ss. do CC. Se o cliente é destinatário final, incide o CDC (Lei 8.078/1990); a aplicação a pessoa jurídica é controvertida. Cláusulas abusivas são nulas (art. 51). Em B2B há mais liberdade, mas limites imperativos permanecem.

**Estrutura recomendada:**
1. **Partes e qualificação:** nome/razão social, CPF/CNPJ, endereço, e-mail e representante, se houver.
2. **Objeto e escopo:** entregáveis, prazos, dependências do cliente, exclusões, critérios de aceite e revisões. Mudanças por aditivo; evite escopo aberto.
3. **Pagamento:** preço, vencimentos, marcos, forma, despesas, reajuste, tributos e retenções aplicáveis (ISS, IRRF, INSS etc.). Em cripto, defina moeda, rede, risco cambial e comprovante.
4. **Atraso:** juros, correção e multa; no consumo, multa moratória de até 2% (CDC, art. 52, §1º); em B2B, proporcionalidade. Preveja suspensão e rescisão (CC, art. 475), pagando o executado.
5. **PI:** Leis 9.610/1998, 9.609/1998 (software) e 9.279/1996. Separe materiais preexistentes, componentes de terceiros, código-fonte e dados do cliente; delimite cessão ou licença escrita (direitos, prazo, território, preço). Direitos morais são inalienáveis; evite cessão de obras futuras.
6. **Confidencialidade:** informação protegida, exceções (domínio público, ordem legal), prazo, devolução/destruição e extensão à equipe/subcontratados.
7. **LGPD (Lei 13.709/2018):** defina papéis (controlador, operador ou independentes), finalidades, bases legais, segurança, direitos do titular, incidentes, transferência internacional e devolução/eliminação; anexe termos de tratamento se houver dados pessoais.
8. **Cancelamento e rescisão:** aviso prévio, hipóteses de rescisão imediata, pagamento proporcional, entrega de arquivos, transição e cláusulas sobreviventes. No consumo, respeite o arrependimento de 7 dias (CDC, art. 49).
9. **Independência:** sem vínculo empregatício, subordinação, pessoalidade, habitualidade ou exclusividade (CLT, arts. 3º e 442-B). O rótulo não basta: ordens diretas, jornada fixa e controle podem gerar vínculo (pejotização), com efeitos trabalhistas/previdenciários.
10. **Limitação de responsabilidade:** em B2B, pode-se tentar limitar a danos diretos e ao valor do contrato, com ressalvas para dolo, culpa grave, confidencialidade, PI e LGPD; a validade é casuística. No consumo, não se afasta responsabilidade por vícios e danos (CDC, arts. 25 e 51, I).
11. **Foro e assinatura:** no consumo, foro do domicílio do consumidor (CDC, art. 101, I); em B2B, foro de eleição escrito e específico (CPC, art. 63). Assinatura eletrônica com identificação, vontade, versão, data/hora e trilha de auditoria; MP 2.200-2/2001 e Lei 14.063/2020 dão suporte, mas não tornam qualquer clique incontestável — alguns atos exigem forma específica.

**Armadilhas comuns:** escopo vago; aceite tácito; multa desproporcional; cessão total de direitos futuros; confidencialidade sem exceções; LGPD genérica; rescisão sem pagar o executado; foro de eleição em consumo; cláusula que exclui o CDC; autonomia nominal com subordinação real. Os modelos são entre usuário e cliente: a Freela Clara não é parte nem substitui advogado(a).

## 2. Recibo de prestação de serviços

**Conteúdo útil:** número e data; identificação das partes (nome/razão social, CPF/CNPJ, endereço); descrição do serviço e período; valor em número e por extenso; forma de pagamento; quitação total ou saldo remanescente; local, data e assinatura; referência a contrato, proposta ou nota fiscal.

**Cuidados:** não há recibo oficial federal único para serviços. O recibo não substitui a NFS-e nem comprova recolhimento de tributos; regras fiscais variam por regime (inclusive MEI) e município. Emita quitação só após o pagamento; se parcial, indique o saldo. Evite prometer “validade fiscal”, “quitação de tributos”, “cancelamento de cobrança” ou eficácia que não tem. O recibo não afasta direitos do consumidor nem prova, por si, a qualidade do serviço.

## 3. Termos de uso, privacidade e reembolso

**Termos de uso.** Identifique o fornecedor e o canal de atendimento (avaliar o Decreto 7.962/2013, quando aplicável). Exija 18 anos ou mais; menores de 16 são absolutamente incapazes e, entre 16 e 18, relativamente incapazes (CC, arts. 3º e 4º). Havendo dados de crianças e adolescentes, redobre o cuidado (LGPD, art. 14). Preveja aceite registrado (versão, data/hora), licença de uso do software e dos modelos, propriedade dos documentos gerados pelo usuário, restrições de revenda, componentes de terceiros, disponibilidade, alterações e descontinuação, limitações de responsabilidade sem afastar o CDC, indenização cabível, legislação brasileira e foro. Deixe claro que o contrato gerado vincula usuário e cliente, não a Freela Clara; que não é consultoria jurídica, contábil ou tributária; e que não garante aprovação de proposta ou resultado econômico.

**Privacidade.** Identifique o controlador (hoje, pessoa física) e canal privado para solicitações. Descreva o fluxo real: documentos ficam em `localStorage`; o site não os envia a servidor próprio, mas hospedagem, CDN, GitHub, RPC/carteira, analytics (se houver) e blockchain podem tratar IP, metadados e carteira. Não afirme “nenhum dado é coletado” nem “100% seguro”. Informe finalidades e bases legais (LGPD, arts. 7º e 11), compartilhamento, retenção, direitos do titular (art. 18), segurança e incidentes (arts. 46 e 48), transferência internacional (art. 33) e encarregado (art. 41), verificando dispensa para agente de pequeno porte na regulamentação da ANPD. Cookies/localStorage: descreva os estritamente necessários; analytics/marketing exigem base legal adequada e recusa tão fácil quanto o aceite, sem pré-marcação. Carteira e transação são públicas e permanentes: não prometa apagar dados on-chain; oriente a não inserir dados pessoais em campos livres ou em issues públicas. Issues do GitHub são públicas: não servem para direitos da LGPD nem para suporte com dados sensíveis.

**Reembolso.** “Sem reembolso” absoluto é risco. Compras online fora do estabelecimento têm arrependimento em 7 dias (CDC, art. 49), com devolução dos valores; renúncia por “acesso imediato” a conteúdo digital é controvertida e não deve ser presumida. Defeitos, não entrega e cobrança indevida atraem os arts. 18 a 20 do CDC. Separe: (i) arrependimento; (ii) falha do produto; (iii) pagamento duplicado ou token/rede/carteira errada. Para cripto: pedido por canal privado, comprovação da compra, devolução em USDC na Base para carteira indicada ou outro meio acordado, sem nova compra nem renúncia de direitos. A irreversibilidade on-chain não elimina deveres de devolução; trate gas e câmbio com transparência, sem dedução arbitrária. Não há assinatura nem cobrança recorrente.

## 4. Riscos de vender em cripto sem KYC

O modelo atual — pagamento direto à carteira do titular, sem custódia, troca ou intermediação — reduz riscos, mas não os elimina. Riscos: (i) **PLD/FT e sanções**: sem KYC não há verificação de identidade, idade, residência ou origem dos fundos; a Lei 9.613/1998 e o marco de ativos virtuais (Lei 14.478/2022 e normas aplicáveis) podem alcançar a atividade se houver intermediação, custódia ou conversão; (ii) **tributário**: receber cripto não extingue ISS/IR nem obrigações acessórias; apuração em reais, nota fiscal e conversão exigem contador; (iii) **consumidor**: a ausência de chargeback não afasta o CDC; (iv) **operacional**: rede errada, token falso, carteira incompatível, perda de chave, depeg do USDC, congestão e taxa de rede; (v) **privacidade**: carteira e valor ficam públicos e podem revelar relações comerciais; (vi) **fraude**: pedidos de “estorno” para outras carteiras e engenharia social.

**Transparência mínima:** quem vende (nome/CPF e CNPJ quando houver); o que se compra (licença Pro, pagamento único, sem assinatura); preço exato em USDC; rede Base; endereço e contrato oficial do USDC (conferir na Circle); estimativa em reais com fonte e data/hora; gas por conta do comprador; risco de rede errada e irreversibilidade; risco de câmbio e depeg; USDC não tem garantia do FGC nem é investimento; dados on-chain públicos; política de reembolso e prazo de 7 dias; canal de suporte. Nunca pedir frase-semente. Recomenda-se carteira dedicada, multisig/hardware, conferência dupla de endereço, conciliação por pedido, reserva de reembolso e triagem de risco.

## 5. Avisos curtos para telas

- **Calculadora:** “Simulação educativa; não é consultoria contábil, tributária ou jurídica. Impostos, taxas e margem variam; confirme com profissional.”
- **Contrato:** “Modelo editável; não é parecer jurídico nem garante validade em todo caso. Revise com advogado(a) e adapte escopo, foro e dados.”
- **Contrato — consumo:** “Se seu cliente for consumidor, os direitos do CDC — inclusive arrependimento em até 7 dias, quando cabível — não podem ser afastados.”
- **Recibo:** “Comprovante de pagamento; não substitui NFS-e. Regras fiscais variam conforme regime e município.”
- **Checkout — pagamento:** “Pagamento único em USDC na Base, sem assinatura. Envie só USDC pelo contrato oficial; taxa de rede sua. A transação é irreversível, o valor em reais é estimativa e o USDC pode variar. Nunca pedimos frase-semente.”
- **Checkout — reembolso:** “Você pode desistir em até 7 dias (CDC art. 49) e tem proteção por defeitos; veja a Política de Reembolso.”
- **Privacidade:** “Seus documentos ficam salvos só neste navegador. Limpar dados ou trocar de aparelho pode apagá-los; exporte os PDFs.”
- **Privacidade — cripto:** “O pagamento registra carteira, valor e data em blockchain pública, permanentemente. Não inclua dados pessoais em campos livres.”
- **Suporte:** “Issues do GitHub são públicas: não publique dados de clientes, documentos ou chaves.”

## 6. Checklist antes de escalar

1. Definir identidade legal: CPF ou CNPJ (MEI/ME), endereço e atividade; atualizar termos, checkout, recibos e dados fiscais; verificar CNAE, NFS-e e tributos com contador(a).
2. Criar e-mail/canal privado de suporte e privacidade, com prazo de resposta; retirar dados pessoais do GitHub Issues.
3. Nomear ou avaliar dispensa de encarregado (LGPD, art. 41); mapear dados, cookies/analytics, hospedagem, RPC, GitHub e transferências internacionais; prever incidentes.
4. Revisar com advogado(a) modelos B2B e B2C, termos, privacidade e reembolso; testar aceite e evidências.
5. Cripto: carteira dedicada, endereço/contrato do USDC conferidos, conciliação, reserva de reembolso, contabilidade em reais e triagem de risco; custódia, troca ou intermediação exigem nova análise.
6. PI e marca: registrar domínio e marca no INPI, auditar licenças de bibliotecas, fontes e modelos e confirmar originalidade.
7. Publicar avisos no ponto de uso, checkbox não pré-marcado e cópia dos termos aceitos; manter versões anteriores.
8. Segurança: sem segredos no front-end, proteção do `localStorage` contra XSS, orientar backup/exportação e revisar periodicamente.

## Resumo para o copy do site

1. **Quem vende:** a pessoa física por trás da marca, com canal privado; issues públicas não servem para dados pessoais.
2. **O Pro é:** licença de modelo editável, pagamento único em USDC na Base, sem assinatura, custódia ou consultoria.
3. **Cripto sem surpresa:** rede, token oficial, gas, estimativa em reais, irreversibilidade, câmbio e depeg; nunca pedimos frase-semente.
4. **Reembolso:** preserve os 7 dias do CDC art. 49 e a solução de defeitos; nada de “sem reembolso”.
5. **Privacidade real:** documentos ficam no navegador; hospedagem e blockchain podem registrar IP e carteira; não prometa anonimato nem apagar on-chain.
6. **Limites:** sem garantia de proposta aprovada ou validade jurídica automática; o contrato é entre usuário e cliente e merece revisão.
