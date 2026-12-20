/**
 * Segunda rodada de artigos-guia extras do Freela Clara (conteúdo original em pt-BR).
 * Referência: dezembro de 2026. Conteúdo educativo; não é parecer jurídico,
 * contábil ou tributário. Valores e percentuais citados são ilustrativos.
 */

import type { ExtraArticle } from './articles-extra';

export const extraArticles2: ExtraArticle[] = [
  {
    slug: 'como-cobrar-entrada-sinal-freelancer',
    title: 'Como cobrar entrada (sinal) em projeto de freelancer',
    description:
      'Veja quando pedir entrada (sinal) em projeto de freelancer, quanto solicitar, como explicar ao cliente e o que registrar no orçamento e no contrato.',
    h1: 'Como cobrar entrada (sinal) em um projeto de freelancer',
    kicker: 'Cobrança',
    lead: 'A entrada não é desconfiança: é o combustível para começar o trabalho e um teste honesto de compromisso. Veja quando pedir, quanto pedir e como registrar tudo para não haver dúvida se o projeto parar no meio.',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    readingMinutes: 8,
    sections: [
      {
        id: 'por-que-cobrar-entrada',
        heading: 'Por que a entrada protege seu caixa e filtra clientes',
        html: `<p>Quando você aceita um projeto, os custos aparecem antes do dinheiro: horas de briefing, pesquisa, ferramentas, eventuais fornecedores e o tempo em que o cliente ainda não aprovou nada. Se tudo for pago só na entrega, quem banca essa primeira etapa é você. A entrada (também chamada de sinal ou adiantamento) existe para dividir esse risco.</p>
<p>O efeito no <strong>fluxo de caixa</strong> é direto. Em vez de um mês inteiro de trabalho concentrado e um único pagamento lá na frente, o caixa recebe algo no começo e consegue honrar contas e obrigações do negócio sem atraso. Para quem vive de projeto, isso reduz a chance de aceitar trabalhos ruins no fim do mês só para fechar a conta.</p>
<p>Há ainda o efeito de <strong>triagem</strong>. Cliente que concorda em fazer a entrada costuma estar mais decidido e tende a colaborar com prazos e materiais. Quem não quer pagar nada antes de ver resultado já demonstra quanto valor dá ao seu tempo. Não é sobre desconfiar de ninguém: é sobre alinhar expectativa desde a primeira mensagem.</p>
<div class="callout"><strong>Em uma frase</strong><p>Entrada não é gorjeta nem favor: é a parte do preço que viabiliza o começo do trabalho e confirma que o projeto saiu do papel.</p></div>`,
      },
      {
        id: 'quando-faz-sentido',
        heading: 'Quando pedir entrada — e quando isso pode atrapalhar',
        html: `<p>Não existe uma regra única. A entrada funciona melhor em algumas situações do que em outras, e reconhecer isso evita parecer inflexível.</p>
<h3>Faz sentido pedir entrada quando:</h3>
<ul>
<li>o projeto é <strong>longo</strong> e vai ocupar semanas ou meses da sua agenda;</li>
<li>existem <strong>custos iniciais</strong>, como licenças, banco de imagens, impressão, deslocamento ou contratação de terceiros;</li>
<li>o cliente é <strong>novo</strong> e ainda não há histórico de pagamento entre vocês;</li>
<li>o trabalho é <strong>sob demanda</strong> ou exige reserva de agenda, como uma entrega com data marcada;</li>
<li>o escopo é muito personalizado e difícil de reaproveitar se o projeto for interrompido.</li>
</ul>
<h3>Pense duas vezes quando:</h3>
<ul>
<li>o projeto é <strong>pequeno e rápido</strong>, e o controle da entrada custa mais do que o próprio valor;</li>
<li>o cliente já é antigo, paga em dia e a relação é de confiança;</li>
<li>o contrato é de <strong>mensalidade</strong>, em que o pagamento recorrente já cumpre o papel de compromisso;</li>
<li>o comprador tem um <strong>processo interno rígido</strong> de pagamento, que só libera após nota e entrega.</li>
</ul>
<p>Nesses casos, você pode reduzir o percentual, criar um marco intermediário de pagamento ou simplesmente manter a cobrança na entrega. O importante é decidir com critério, não por hábito.</p>`,
      },
      {
        id: 'quanto-pedir',
        heading: 'Quanto pedir: faixas ilustrativas e critérios',
        html: `<p>Uma dúvida frequente é o tamanho da entrada. Não há regra legal geral que fixe um percentual para projetos de freelancer: o que vale é o que as partes combinarem por escrito. Na prática, faixas entre <strong>30% e 50%</strong> funcionam como ponto de partida, e os números abaixo são apenas ilustrativos.</p>
<div class="table-wrap"><table>
<thead><tr><th>Cenário</th><th>Faixa ilustrativa</th><th>Por quê</th></tr></thead>
<tbody>
<tr><td>Projeto curto e escopo simples</td><td>30%</td><td>Baixo custo inicial e risco menor de interrupção</td></tr>
<tr><td>Projeto de algumas semanas</td><td>40%</td><td>Equilibra o compromisso do cliente e o caixa do início</td></tr>
<tr><td>Projeto longo, sob demanda ou com custos iniciais altos</td><td>50%</td><td>Protege agenda reservada e gastos feitos antes da entrega</td></tr>
</tbody>
</table></div>
<p>Para escolher dentro da faixa, olhe para três coisas: quanto você precisa para começar sem tirar dinheiro do bolso, quanto tempo ficará comprometido e qual a chance de o projeto mudar no meio. Custos pagos a terceiros, como licenças de fontes e imagens ou a contratação de um parceiro, podem perfeitamente entrar na conta da entrada.</p>
<p>Um exemplo ilustrativo: em um projeto de R$ 4.000,00, uma entrada de 40% dá R$ 1.600,00 na aprovação e R$ 2.400,00 na entrega. O restante pode ser parcelado em marcos, desde que estejam claros no orçamento.</p>`,
      },
      {
        id: 'como-comunicar',
        heading: 'Como comunicar a entrada de forma natural',
        html: `<p>Entrada costuma soar estranha quando aparece como surpresa, no meio da conversa, em tom de pedido de desculpa. Quando ela já faz parte da proposta desde o início, vira apenas mais uma condição do projeto — como prazo e número de revisões.</p>
<p>Três cuidados deixam a comunicação mais leve:</p>
<ul>
<li><strong>Explique para que serve.</strong> Diga que a entrada cobre o início do trabalho, como pesquisa, planejamento e reserva de agenda, em vez de apenas pedir um valor.</li>
<li><strong>Conecte à data de início.</strong> “Com a entrada confirmada, consigo reservar a semana de 12/01 para começar o seu projeto.”</li>
<li><strong>Ofereça meios claros.</strong> Pix, transferência ou boleto, com CNPJ e dados de pagamento na proposta.</li>
</ul>
<h3>Modelo de mensagem</h3>
<blockquote><p>Oi, Marina! Segue a proposta revista. Para esse projeto, trabalhamos com 40% de entrada (R$ 1.600,00) na aprovação, que cobrem o planejamento inicial e a reserva da agenda, e 60% (R$ 2.400,00) na entrega. Assim que a entrada cair, começo pela pesquisa e te envio o primeiro cronograma. Qualquer dúvida, me chama que explico ponto a ponto.</p></blockquote>
<p>No documento, o texto pode ser mais direto: “Forma de pagamento: entrada de 40% (R$ 1.600,00) na aprovação e saldo de 60% (R$ 2.400,00) na entrega, via Pix, em até 5 dias após a aprovação.”</p>`,
      },
      {
        id: 'registrar-nos-documentos',
        heading: 'Como registrar a entrada no orçamento, no recibo e no contrato',
        html: `<p>Entrada combinada só na conversa vira dor de cabeça. Ela precisa aparecer em três lugares, cada um com uma função:</p>
<h3>1. Orçamento ou proposta</h3>
<p>O documento deve trazer o valor total, o percentual e o valor exato da entrada, a data de vencimento, a forma de pagamento e o saldo com a condição de quitação. Nada de “50% adiantado” sem dizer 50% de quanto. O <a href="/orcamento">gerador de orçamento do Freela Clara</a> ajuda a montar esses campos em um PDF; o guia com <a href="/conteudo/modelo-de-orcamento-para-freelancers">modelo de orçamento para freelancers</a> mostra o que mais incluir.</p>
<h3>2. Contrato</h3>
<p>O contrato repete as condições de pagamento e acrescenta o que acontece em atraso, cancelamento e mudança de escopo. Se você cobra entrada, descreva o destino desse valor em caso de rescisão: o que já foi executado é devido e o restante tem regra escrita. O <a href="/contrato">modelo de contrato</a> do Freela Clara já traz campos de valor e forma de pagamento; a versão completa em PDF faz parte do <a href="/pro">Pro</a>, por pagamento único de US$ 6,90.</p>
<h3>3. Recibo</h3>
<p>O recibo só deve ser emitido <strong>depois</strong> que o dinheiro entrou. Nele, descreva o serviço, informe o valor recebido e deixe claro que aquele pagamento quita apenas parte do projeto, indicando o saldo restante. O <a href="/recibo">gerador de recibo</a> faz o valor por extenso e permite essa redação.</p>`,
      },
      {
        id: 'desistencia-e-cancelamento',
        heading: 'Cliente desistiu ou projeto cancelado: o que fazer com a entrada',
        html: `<p>Um ponto costuma gerar confusão: achar que a entrada é “dinheiro garantido” em qualquer cenário. Ela não é. A entrada é parte do preço, não uma receita extra. Se o projeto for cancelado, a conversa deve partir do que já foi executado e dos custos assumidos, e não de quanto você gostaria de ter ganho.</p>
<p>Na prática, vale registrar o andamento: horas trabalhadas, reuniões, materiais produzidos, custos de terceiros e entregas parciais. Com isso, você mostra quanto do trabalho já foi feito e quanto a entrada cobre. Um exemplo ilustrativo: em um projeto com entrada de R$ 1.600,00, se R$ 900,00 já correspondem a etapas executadas, o saldo de R$ 700,00 pode ser devolvido ou compensado, conforme o contrato e a conversa entre as partes.</p>
<div class="callout callout-warn"><strong>Atenção ao cliente consumidor</strong><p>Se o cliente é pessoa física e a contratação foi feita fora do estabelecimento, como pela internet ou WhatsApp, podem incidir regras do Código de Defesa do Consumidor, inclusive o direito de arrependimento em até 7 dias (CDC, art. 49). Escreva no contrato o que acontece na rescisão e confirme os detalhes com um advogado ou advogada.</p></div>
<p>Se o cliente desistir antes do início e nada tiver sido feito, seja claro: devolva o que for devido e formalize o encerramento por escrito. Se houver disputa, evite decidir no calor da conversa; junte os registros e busque orientação jurídica.</p>`,
      },
      {
        id: 'erros-comuns',
        heading: 'Erros comuns ao cobrar entrada',
        html: `<p>Mesmo com boa intenção, alguns tropeços fazem a entrada perder a função ou virar conflito. Os mais comuns:</p>
<ul>
<li><strong>Pedir apenas quando desconfia do cliente.</strong> Se a entrada só aparece em situações de emergência, a conversa fica constrangedora. Melhor transformar a condição em padrão para determinados tipos de projeto.</li>
<li><strong>Não colocar o número no orçamento.</strong> “50% na aprovação” sem valor em reais e data deixa margem para interpretação.</li>
<li><strong>Começar antes de o pagamento compensar.</strong> Pix instantâneo confirma rápido; boleto pode levar dias. Só reserves a agenda depois que o valor estiver disponível.</li>
<li><strong>Emitir recibo de quitação total.</strong> O recibo da entrada deve dizer que quita parte do serviço e qual é o saldo.</li>
<li><strong>Gastar a entrada como lucro.</strong> Enquanto o projeto não termina, parte daquele valor ainda é obrigação de entrega.</li>
<li><strong>Esquecer o cancelamento.</strong> Sem regra escrita, todo mundo improvisa — e o cliente tende a achar que tudo é reembolsável.</li>
</ul>
<p>Se você organizar entrada, recibo e contrato no mesmo lugar, o restante fica mais leve. O Freela Clara permite montar o orçamento de graça e, no <a href="/pro">Pro</a>, ter o contrato em PDF sem marca, sem login e com pagamento único.</p>`,
      },
    ],
    faq: [
      {
        question: 'Preciso cobrar entrada de todos os clientes?',
        answer:
          'Não. A entrada é uma ferramenta de caixa e de compromisso, não uma obrigação. Ela faz mais sentido em projetos longos, com custos iniciais ou com clientes novos. Em trabalhos curtos, mensalidades ou relações antigas de confiança, você pode cobrar na entrega, desde que o critério esteja claro para você e para o cliente.',
      },
      {
        question: 'Qual o percentual ideal de entrada em um projeto de freelancer?',
        answer:
          'Não há percentual legal geral. Faixas entre 30% e 50% são usadas como ponto de partida, e os valores servem apenas para ilustrar. Leve em conta seus custos iniciais, o tempo de agenda comprometido e o risco de interrupção do projeto. O que vale é o que ficar escrito na proposta e no contrato, sem esquecer o restante do pagamento.',
      },
      {
        question: 'Posso ficar com a entrada se o cliente desistir?',
        answer:
          'Depende do que já foi feito. A entrada é parte do preço, não uma multa automática: o valor deve cobrir as etapas executadas e os custos assumidos, e o restante pode ser devolvido ou compensado conforme o contrato. Em relações de consumo, podem valer regras do CDC. Por isso, registre as etapas e converse com um advogado ou advogada.',
      },
      {
        question: 'Como registrar a entrada no recibo?',
        answer:
          'Ele deve trazer o valor exato recebido, a data, a forma de pagamento e a descrição do serviço, deixando explícito que quita apenas parte do projeto. Informe o saldo restante e as condições combinadas. Só o último recibo, após o pagamento final, pode falar em quitação total. Emita o recibo apenas depois de o dinheiro entrar.',
      },
    ],
    relatedSlugs: ['modelo-de-orcamento-para-freelancers', 'escopo-aberto-como-cobrar-extras', 'modelo-de-contrato-de-prestacao-de-servicos'],
  },
  {
    slug: 'como-reajustar-precos-freelancer-2027',
    title: 'Reajustar preços de freelancer em 2027: como aplicar e avisar',
    description:
      'Aprenda a reajustar seus preços como freelancer em 2027: quando aplicar, como avisar clientes antigos, responder a objeções e o que escrever no contrato.',
    h1: 'Como reajustar seus preços em 2027 sem perder clientes',
    kicker: 'Precificação',
    lead: 'Reajustar preço não é pedir aumento: é manter a conta do seu negócio de pé diante de custos, horas e posicionamento que mudam. Veja como refazer o cálculo, comunicar com antecedência e conduzir a conversa sem perder clientes.',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    readingMinutes: 8,
    sections: [
      {
        id: 'por-que-reajustar',
        heading: 'Por que reajustar — e por que a inflação não basta',
        html: `<p>Muita gente só pensa em reajuste quando o custo de vida aperta. Só que a inflação é apenas uma das variáveis. Seus custos de ferramentas, internet, energia, cursos e fornecedores podem subir em ritmo diferente; suas horas faturáveis mudam quando você assume projetos maiores; e o seu pró-labore precisa acompanhar o que você realmente precisa receber.</p>
<p>Há ainda a <strong>reserva</strong> do negócio. Se ela nunca é formada, qualquer mês fraco vira dívida ou corte de preço. E existe o <strong>posicionamento</strong>: quando você se especializa, atende um nicho mais exigente ou entrega mais valor do que entregava há um ano, o preço antigo deixa de refletir o trabalho atual.</p>
<p>Reajustar é, portanto, uma decisão de gestão, não uma vaidade. Você não está “pedindo aumento”; está atualizando a conta para que o negócio continue saudável, consiga investir em qualidade e não dependa de aceitar qualquer projeto. Ao mesmo tempo, reajuste sem critério irrita cliente: por isso, vale começar pelos números.</p>
<p>Se o seu preço está abaixo do que cobre custos, impostos e pró-labore, nenhuma justificativa de mercado resolve. O primeiro passo é encarar esse descompasso com clareza.</p>`,
      },
      {
        id: 'refazer-a-conta',
        heading: 'Refaça a conta no precificador antes de anunciar qualquer valor',
        html: `<p>Antes de falar em novo preço com qualquer cliente, refaça a conta com os números de hoje. O <a href="/precificador">precificador do Freela Clara</a> organiza esse cálculo: você informa o pró-labore que precisa, os custos fixos do negócio, as obrigações como o DAS, os impostos percentuais, os custos variáveis por projeto, a reserva desejada e as horas faturáveis que realmente consegue vender.</p>
<p>Compare o resultado com a hora que você cobrava até então. Se o seu preço de projeto era R$ 2.500,00 para cerca de 30 horas, sua hora real era aproximadamente R$ 83,33. Agora suponha que o novo cálculo aponte R$ 110,00 por hora: o mesmo projeto passaria a R$ 3.300,00. Os números são ilustrativos, mas mostram por que o reajuste precisa vir da conta.</p>
<p>Se surgir dúvida sobre quais tributos ou percentuais usar, o <a href="/conteudo/quanto-cobrar-por-hora-freelancer">guia de quanto cobrar por hora como freelancer</a> detalha cada campo, e um contador ou contadora confirma o que vale para o seu regime. Defina também sua <strong>hora mínima</strong> e a <strong>hora sugerida</strong>: a primeira cobre o essencial, a segunda já inclui folga para escopo e imprevistos.</p>`,
      },
      {
        id: 'quando-aplicar',
        heading: 'Quando o novo preço passa a valer',
        html: `<p>O reajuste tem dois trilhos diferentes: clientes novos e clientes que já estão com você.</p>
<h3>Clientes novos e novas propostas</h3>
<p>Valem o preço novo imediatamente. Atualize site, condições padrão, modelos de proposta e o valor base que você usa em cada orçamento. Se continuar mandando o preço antigo por inércia, o reajuste não existe — e você ainda corre o risco de ancorar futuros clientes nele.</p>
<h3>Contratos em andamento</h3>
<p>Vale o que foi escrito. Se o contrato tem cláusula de reajuste com data, índice ou aviso prévio, siga exatamente o que está lá. Se não tem, o cuidado é maior: trate o ajuste como uma conversa, com antecedência, e nunca mude o valor de uma entrega já fechada no meio do caminho. Projetos com preço fechado e prazo curto devem terminar pelo valor combinado; o novo preço entra nas próximas fases, nos novos pedidos e na renovação.</p>
<p>Para contratos recorrentes, como manutenção ou mensalidade, uma prática comum é definir uma data de revisão anual, como o aniversário do contrato. Avisar com 30 a 60 dias de antecedência é uma referência razoável, mas o que vale mesmo é o combinado por escrito.</p>`,
      },
      {
        id: 'como-comunicar',
        heading: 'Como comunicar o reajuste sem constranger ninguém',
        html: `<p>Um reajuste bem comunicado raramente é o motivo de uma perda. Perda acontece quando o cliente descobre o novo preço de surpresa, no meio de um pedido, ou quando sente que está pagando mais pelo mesmo valor.</p>
<p>A mensagem funciona melhor quando segue esta ordem: aviso com antecedência, motivo objetivo, valor que você já entregou e caminhos possíveis. Você não precisa contar sua vida financeira nem pedir desculpas três vezes. Empatia e firmeza cabem na mesma frase.</p>
<h3>Modelo para cliente recorrente</h3>
<blockquote><p>Oi, Carlos, tudo bem? Quero te avisar com antecedência que, a partir de 1º de março, os valores da assessoria passam a ser R$ 1.800,00 por mês. Nesse último ano incluímos relatórios mensais e duas reuniões de planejamento, e os custos da operação também mudaram. Se quiser manter o investimento anterior, consigo apresentar uma versão com escopo reduzido. Vamos conversar antes para ajustar juntos?</p></blockquote>
<h3>Modelo para proposta nova</h3>
<blockquote><p>Este projeto ficou em R$ 3.300,00, com 40% na aprovação e 60% na entrega, e a proposta é válida por 10 dias. Qualquer ajuste de escopo, é só me dizer que eu reviso o valor.</p></blockquote>
<p>Ofereça também <strong>opções de escopo</strong>: um pacote menor com o essencial e outro completo. Assim, o cliente compara formatos em vez de decidir entre aceitar ou sumir.</p>`,
      },
      {
        id: 'objecoes-clientes-antigos',
        heading: 'Objeções e clientes antigos: como conduzir a conversa',
        html: `<p>Quando o cliente responde que o preço “subiu demais”, respire antes de responder. A objeção quase nunca exige que você volte atrás: pede uma conversa melhor.</p>
<ul>
<li><strong>“Sempre paguei R$ 1.200.”</strong> Reconheça a relação e mostre o que mudou no trabalho e nos custos. Ofereça manter o valor com um escopo menor ou um período de transição, com data para terminar.</li>
<li><strong>“Está caro.”</strong> Pergunte em relação a quê. Às vezes o cliente está comparando com um serviço bem mais simples, e explicar entregáveis e processo resolve.</li>
<li><strong>“Meu orçamento não permite.”</strong> Em vez de dar desconto no mesmo pacote, adapte o pacote: retire itens, divida em fases ou aumente o prazo.</li>
<li><strong>“Vou pensar.”</strong> Dê tempo e combine uma data para retomar. Não preencha o silêncio com um desconto automático.</li>
</ul>
<p>Clientes antigos merecem consideração, não submissão. Se a relação é boa, um período de transição — por exemplo, manter o valor por dois ou três ciclos com aviso do que vem depois — pode suavizar o impacto. O que não funciona é um desconto eterno que corrói sua margem e ainda gera ressentimento.</p>
<p>Se, depois de tudo, o cliente não cabe no novo preço, tudo bem encerrar com elegância. Perder um contrato deficitário costuma abrir espaço para projetos que pagam o que o seu trabalho vale.</p>`,
      },
      {
        id: 'clausula-de-reajuste',
        heading: 'Cláusula de reajuste no contrato: o que prever',
        html: `<p>Em contratos recorrentes ou de longa duração, deixar a regra de reajuste escrita evita negociação desconfortável a cada ano. A cláusula não precisa ser complicada, mas deve responder a perguntas simples:</p>
<ul>
<li><strong>Quando:</strong> a cada 12 meses, contados da assinatura ou do início dos serviços.</li>
<li><strong>Com base em quê:</strong> um índice conhecido, como IPCA ou IGP-M, ou um percentual fixo — os exemplos de índice são ilustrativos e precisam ser confirmados com um profissional.</li>
<li><strong>Com quanto aviso:</strong> por exemplo, 30 dias antes da data do reajuste, por escrito.</li>
<li><strong>O que é ajustado:</strong> a mensalidade e as próximas etapas, não o preço de entregas já concluídas ou já fechadas.</li>
<li><strong>O que acontece se o cliente não concordar:</strong> possibilidade de revisar o escopo ou encerrar o contrato ao fim do ciclo.</li>
</ul>
<h3>Redação ilustrativa</h3>
<blockquote><p>Os valores deste contrato serão revisados a cada 12 meses, na data de aniversário, com base na variação do IPCA no período, mediante aviso escrito de 30 dias. As partes podem, de comum acordo, alterar o escopo em substituição ao reajuste.</p></blockquote>
<p>O <a href="/contrato">gerador de contrato do Freela Clara</a> permite montar o documento com seus dados e condições, e o texto final deve ser revisado por um advogado ou advogada. Índices e percentuais são exemplos: o que importa é que o cliente entenda exatamente quando e como o valor será atualizado.</p>`,
      },
      {
        id: 'erros-comuns',
        heading: 'Erros comuns ao reajustar preços',
        html: `<p>O reajuste é uma mudança simples, mas alguns erros roubam o efeito ou desgastam a relação:</p>
<ul>
<li><strong>Reajustar só pela inflação.</strong> Você corrige o número e mantém o problema: horas faturáveis superestimadas, custos esquecidos ou pró-labore defasado.</li>
<li><strong>Copiar o preço de alguém.</strong> O valor do colega não diz nada sobre os seus custos, sua margem ou seu tempo disponível.</li>
<li><strong>Avisar tarde demais.</strong> Comunicar o novo preço na hora de cobrar pega o cliente de surpresa e parece oportunismo.</li>
<li><strong>Mudar o valor de um projeto já fechado.</strong> Sem cláusula e sem acordo, isso quebra a confiança e pode gerar disputa.</li>
<li><strong>Dar desconto para aliviar o próprio desconforto.</strong> Ofereça escopo menor, não o mesmo trabalho por menos.</li>
<li><strong>Não registrar o aceite.</strong> O novo valor combinado precisa ficar por escrito, nem que seja como aditivo ou confirmação clara.</li>
</ul>
<p>Se você ainda não tem um contrato para clientes recorrentes, comece pelo básico: escopo, valor, pagamento, prazo e regra de revisão. O <a href="/pro">Freela Clara Pro</a> reúne o contrato em PDF e o relatório de precificação por US$ 6,90 em pagamento único, sem login e sem assinatura.</p>`,
      },
    ],
    faq: [
      {
        question: 'Com que frequência devo reajustar meus preços como freelancer?',
        answer:
          'Uma rotina comum é revisar os preços a cada seis ou doze meses, mas o certo é olhar para os sinais: custos, horas faturáveis, pró-labore, reserva e posicionamento mudaram? Se mudaram de forma relevante, refaça a conta. Para clientes novos, o novo valor vale na hora; para contratos em andamento, vale o que estiver combinado.',
      },
      {
        question: 'Posso reajustar o valor de um projeto já contratado?',
        answer:
          'Depende do contrato. Se houver cláusula de reajuste, siga a data, o índice e o aviso previstos. Se não houver, você não deve mudar o preço de uma entrega já fechada por conta própria: converse com o cliente, proponha aditivo ou deixe o novo valor para as próximas fases, renovações e novos pedidos. Em relações de consumo, cuidado dobrado e orientação jurídica são recomendados.',
      },
      {
        question: 'Preciso usar um índice para reajustar meus preços?',
        answer:
          'Não existe um índice único obrigatório. Muitos contratos usam IPCA ou IGP-M, outros preferem percentual fixo ou revisão anual por acordo. O mais importante é que o critério esteja escrito de forma clara, com data de aniversário e aviso prévio. Confirme com um advogado ou advogada e evite termos que você não entenda.',
      },
      {
        question: 'E se o cliente antigo não aceitar o novo preço?',
        answer:
          'Respeite a decisão e ofereça alternativas antes de encerrar: um escopo menor pelo valor que ele pode pagar, mais prazo, divisão em fases ou um período de transição com data definida. Se ainda assim não fechar, encerre com elegância e cumpra o que foi combinado até o fim do ciclo. Cliente que não cabe no seu preço não deve manter sua margem no vermelho.',
      },
    ],
    relatedSlugs: ['quanto-cobrar-por-hora-freelancer', 'modelo-de-contrato-de-prestacao-de-servicos', 'como-cobrar-entrada-sinal-freelancer'],
  },
  {
    slug: 'taxa-cartao-boleto-pix-no-preco-freelancer',
    title: 'Taxa de cartão, boleto e Pix: como considerar no seu preço',
    description:
      'Aprenda a embutir taxa de cartão, boleto e Pix no preço do projeto sem perder margem, com fórmula, exemplo prático e cuidados com prazos e estornos.',
    h1: 'Taxa de cartão, boleto e Pix: como considerar no preço do seu projeto',
    kicker: 'Preço e taxas',
    lead: 'A taxa que o meio de pagamento cobra sai do seu bolso, não do cliente — a menos que você a coloque no preço. Veja como transformar custo e prazo de recebimento em um acréscimo transparente, sem comer a sua margem.',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    readingMinutes: 8,
    sections: [
      {
        id: 'taxas-e-prazos',
        heading: 'Por que taxa e prazo mudam o que você realmente recebe',
        html: `<p>Quando você combina um preço, costuma pensar no valor que o cliente vai pagar. Mas o que entra na sua conta é diferente: a instituição que processa o pagamento fica com uma taxa, e o dinheiro pode levar dias ou semanas para ficar disponível. Os dois fatores mudam a sua margem.</p>
<p>Pense em um projeto de R$ 3.000,00. No Pix, o valor costuma cair rápido e com custo baixo; no cartão, uma taxa ilustrativa de 4% reduziria o líquido para R$ 2.880,00, e o crédito pode levar cerca de 30 dias. No parcelado, cada parcela pode entrar mês a mês, e antecipar o valor costuma custar mais uma taxa. Os números são apenas exemplos: cada instituição e cada negociação têm condições próprias.</p>
<p>Além do valor em si, existe o <strong>custo do tempo</strong>. Receber R$ 2.880,00 daqui a um mês não é o mesmo que receber hoje, porque nesse intervalo você pode precisar de capital para pagar fornecedores, ferramentas e contas. Ignorar taxa e prazo é, na prática, dar um desconto de presente ao cliente.</p>`,
      },
      {
        id: 'diferenca-entre-meios',
        heading: 'Pix, boleto, cartão à vista e parcelado: as diferenças na prática',
        html: `<p>Cada meio de pagamento tem um custo e um ritmo próprios. A tabela abaixo usa faixas e prazos apenas para ilustrar; eles variam conforme a instituição, o tipo de conta, o faturamento e o contrato firmado. Confirme as condições atuais com a sua operadora ou banco.</p>
<div class="table-wrap"><table>
<thead><tr><th>Meio</th><th>Custo ilustrativo</th><th>Prazo ilustrativo</th><th>Pontos de atenção</th></tr></thead>
<tbody>
<tr><td>Pix</td><td>Baixo ou próximo de zero</td><td>Na hora</td><td>Confira chave e CNPJ; guarde o comprovante</td></tr>
<tr><td>Boleto</td><td>Valor fixo por emissão</td><td>1 a 3 dias úteis após o pagamento</td><td>Vencimento, baixa e pagamento em atraso no mesmo boleto</td></tr>
<tr><td>Cartão à vista</td><td>Percentual sobre o valor</td><td>Cerca de 30 dias</td><td>Estorno, contestação e antecipação com custo</td></tr>
<tr><td>Cartão parcelado</td><td>Percentual maior, conforme parcelas</td><td>Parcela a parcela, mês a mês</td><td>Prazo longo e risco de antecipação cara</td></tr>
</tbody>
</table></div>
<p>Repare que a diferença não está só no percentual. Um boleto de R$ 3.000,00 pode ter custo fixo baixo, mas demora a compensar e exige controle de vencimento. O cartão parcelado em seis vezes pode parecer atraente para o cliente e, para você, significar dinheiro entrando por meses ou uma antecipação que reduz o líquido. Já o Pix costuma ser rápido e barato, mas ainda exige confirmar se o valor caiu de verdade.</p>
<p>Por isso, antes de decidir como cobrar, pergunte: qual meio o cliente vai usar, em quanto tempo o dinheiro fica disponível e que custo eu pago por isso?</p>`,
      },
      {
        id: 'formula-do-valor-bruto',
        heading: 'A fórmula para embutir a taxa sem comer a margem',
        html: `<p>O erro clássico é somar a taxa por fora. Se você quer receber R$ 3.000,00 e adiciona 4%, chega a R$ 3.120,00. Mas a operadora cobra 4% sobre o valor total: R$ 124,80. Sobram R$ 2.995,20 — menos do que você queria, e a diferença cresce em todo projeto.</p>
<p>O correto é encontrar o valor bruto que, depois de descontada a taxa, resulta no líquido desejado. A fórmula é:</p>
<p><strong>Valor bruto = valor líquido desejado ÷ (1 − taxa em porcentagem)</strong></p>
<p>Com líquido de R$ 3.000,00 e taxa ilustrativa de 4% (0,04): R$ 3.000,00 ÷ 0,96 = <strong>R$ 3.125,00</strong>. Faça a prova: 4% de R$ 3.125,00 são R$ 125,00, e o líquido volta a ser R$ 3.000,00.</p>
<p>Se houver também um custo fixo, some-o ao líquido antes de dividir. Exemplo: líquido de R$ 3.000,00, custo fixo ilustrativo de R$ 5,00 e taxa de 4%: (R$ 3.000,00 + R$ 5,00) ÷ 0,96 = R$ 3.130,21. Quando existirem várias taxas percentuais, some os percentuais e use o total no denominador. Arredonde para cima.</p>
<div class="callout"><strong>Lembrete</strong><p>As taxas do exemplo são ilustrativas. Use as alíquotas reais do seu meio de pagamento e confira com sua instituição.</p></div>`,
      },
      {
        id: 'custos-variaveis-no-precificador',
        heading: 'Como lançar custos variáveis no precificador',
        html: `<p>O precificador tem um campo para custos variáveis, aqueles que crescem junto com o faturamento. Taxas de cartão, de plataformas de pagamento e de antecipação de recebíveis se encaixam aí. O percentual que importa é o do seu próprio negócio: se a maior parte dos clientes paga no cartão, vale embutir uma taxa média no cálculo para que o preço base já nasça protegido.</p>
<p>Há duas formas coerentes de fazer, e você escolhe uma:</p>
<ul>
<li><strong>Embutir no preço base.</strong> Informe, no <a href="/precificador">precificador</a>, a taxa média do cartão como custo variável. O valor sugerido já cobre esse custo e a proposta fica com preço único para qualquer meio.</li>
<li><strong>Base para Pix e acréscimo por meio.</strong> Calcule o preço considerando custos já enxutos e, na proposta, indique o valor para Pix ou boleto e o valor com o acréscimo do cartão, pela fórmula do valor bruto.</li>
</ul>
<p>O que não pode é contar a mesma taxa duas vezes ou, no caso de cartão, esquecer que o percentual das parcelas e o prazo de recebimento também pesam. O <a href="/conteudo/como-calcular-preco-de-projeto">guia de como calcular o preço de um projeto</a> mostra onde cada custo entra na conta.</p>`,
      },
      {
        id: 'explicar-ao-cliente',
        heading: 'Como explicar o repasse ao cliente sem parecer escondido',
        html: `<p>O repasse da taxa é legítimo quando é claro. O que desgasta a relação é o acréscimo que aparece no fim, depois do serviço pronto, ou uma linha genérica de “taxas administrativas” sem explicação.</p>
<p>Coloque a informação na <a href="/orcamento">proposta</a> desde o início, como parte das condições de pagamento. Em vez de esconder, dê ao cliente o poder de escolher:</p>
<blockquote><p>Condições de pagamento: R$ 3.125,00 no Pix ou boleto à vista. No cartão de crédito, R$ 3.250,00 à vista ou em até 3 parcelas, valor que já inclui o acréscimo ilustrativo de 4% referente à taxa da operadora. Emissão de recibo após a confirmação do pagamento.</p></blockquote>
<p>Se preferir trabalhar com preço único, embuta a taxa no valor e apresente o total sem detalhar o repasse — mas, nesse caso, não cobre acréscimo depois. O cliente deve entender o que paga antes de fechar.</p>
<div class="callout callout-warn"><strong>Fique atento</strong><p>Praticar preços diferentes conforme o meio de pagamento é uma possibilidade em muitos contextos, mas envolve regras de consumo e condições do contrato com a instituição de pagamento. Se tiver dúvida, busque orientação jurídica antes de anunciar o repasse.</p></div>`,
      },
      {
        id: 'antecipacao-e-estornos',
        heading: 'Antecipação de recebíveis, estornos e reserva',
        html: `<p>Quem recebe no cartão conhece a diferença entre venda aprovada e dinheiro disponível. Parcelamentos longos e prazos de compensação podem ser cobertos pela <strong>antecipação de recebíveis</strong>: a instituição adianta o valor em troca de uma taxa. É um instrumento de caixa, não um aumento de receita. Antes de antecipar, compare o custo efetivo de cada opção e pergunte se você não está pagando caro para compensar um preço que já estava apertado. Se a antecipação vira rotina, o custo dela precisa entrar no cálculo do preço.</p>
<p>Já o <strong>estorno</strong>, ou chargeback, acontece quando o pagamento no cartão é contestado e devolvido. Mesmo com trabalho entregue, a resolução pode levar tempo e depender de provas. Por isso, guarde contrato, mensagens de aprovação, comprovantes de entrega e recibos. Uma reserva financeira para esses casos — e para boletos não pagos ou parcelas que atrasam — evita que um único episódio desorganize o mês.</p>
<p>O tamanho dessa reserva depende do seu volume no cartão e do histórico de contestações. Comece separando um percentual ilustrativo das vendas nesse meio e ajuste conforme a sua realidade, sempre depois de conversar com sua contabilidade se tiver dúvida sobre tratamento fiscal e contábil.</p>`,
      },
      {
        id: 'erros-comuns',
        heading: 'Erros comuns ao considerar taxas no preço',
        html: `<p>Estes são os tropeços que mais aparecem na hora de repassar taxas:</p>
<ul>
<li><strong>Somar o percentual por fora.</strong> Adicionar 4% a R$ 3.000,00 não cobre uma taxa de 4%. Use a divisão por (1 − taxa).</li>
<li><strong>Usar uma taxa “de cabeça”.</strong> Percentuais e prazos mudam conforme o meio, a instituição e o seu perfil. Consulte as condições atuais antes de fechar a proposta.</li>
<li><strong>Esquecer o prazo e a antecipação.</strong> Receber mais tarde ou antecipar com custo muda o resultado. O preço deve considerar quando o dinheiro entra.</li>
<li><strong>Cobrar o acréscimo só no fim.</strong> O repasse precisa estar no orçamento, com valor e justificativa, desde o começo.</li>
<li><strong>Contar a taxa duas vezes.</strong> Se ela já está no preço base, não cobre de novo na hora do pagamento.</li>
<li><strong>Emitir recibo pelo valor errado.</strong> O recibo deve registrar o total efetivamente recebido, com a descrição do serviço e a forma de pagamento. O <a href="/recibo">gerador de recibo</a> ajuda a preencher valor em números e por extenso.</li>
</ul>
<p>Taxa é custo do negócio, como qualquer outro. Quem enxerga isso antes de precificar para de descobrir no extrato que vendeu mais barato do que pensava.</p>`,
      },
    ],
    faq: [
      {
        question: 'Devo cobrar a taxa do cartão do cliente?',
        answer:
          'Você pode embutir a taxa no preço e apresentar um valor único, ou oferecer preço diferente para Pix, boleto e cartão, desde que seja transparente desde a proposta. O que não recomendamos é cobrar um acréscimo de surpresa depois do serviço pronto. Se optar por preços diferentes por meio de pagamento, confirme as regras aplicáveis com um advogado ou advogada.',
      },
      {
        question: 'Como calcular o valor para receber R$ 3.000 líquidos no cartão?',
        answer:
          'Divida o valor líquido desejado por (1 − taxa). Com taxa ilustrativa de 4%, R$ 3.000,00 ÷ 0,96 = R$ 3.125,00. Se houver custo fixo, some-o ao líquido antes de dividir: (R$ 3.000,00 + R$ 5,00) ÷ 0,96 = R$ 3.130,21. Use sempre a taxa real informada pela sua instituição de pagamento e arredonde para cima.',
      },
      {
        question: 'Antecipação de recebíveis vale a pena?',
        answer:
          'Pode valer quando você precisa de caixa antes do prazo, mas não é dinheiro de graça: a instituição cobra uma taxa para adiantar. Compare o custo efetivo com outras alternativas, como reserva de caixa ou negociação de prazo com fornecedores. Se antecipar com frequência, inclua esse custo no preço dos projetos pagos no cartão.',
      },
      {
        question: 'O que fazer se o cliente contestar o pagamento no cartão?',
        answer:
          'Reúna as provas do serviço entregue e das aprovações do cliente: contrato ou proposta aceita, conversas, arquivos e recibos. Responda ao processo de contestação nos prazos da instituição. Ter registro escrito e um recibo claro ajuda a demonstrar a legitimidade da cobrança. Se as contestações forem frequentes, reveja seus meios de pagamento e forme uma reserva para estornos.',
      },
    ],
    relatedSlugs: ['como-calcular-preco-de-projeto', 'modelo-de-orcamento-para-freelancers', 'como-reajustar-precos-freelancer-2027'],
  },
  {
    slug: 'escopo-aberto-como-cobrar-extras',
    title: 'Escopo aberto: cobrar pedidos extras sem desgastar a relação',
    description:
      'Aprenda a identificar o escopo aberto, definir exclusões na proposta, cobrar pedidos extras com elegância e registrar mudanças sem desgastar o cliente.',
    h1: 'Escopo aberto: como cobrar pedidos extras sem desgastar a relação com o cliente',
    kicker: 'Escopo',
    lead: 'O projeto começa com um escopo e, semanas depois, já ganhou “só uma coisinha” que ninguém orçou. Veja como perceber o escopo aberto a tempo, combinar mudanças por escrito e cobrar extras sem parecer inflexível.',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    readingMinutes: 8,
    sections: [
      {
        id: 'escopo-cresce-em-silencio',
        heading: 'Por que o escopo cresce em silêncio (scope creep)',
        html: `<p>Escopo aberto, ou <em>scope creep</em>, é o crescimento gradual e não planejado do trabalho: a cada conversa entra um item novo que não estava na proposta e que, somado a outros, transforma um projeto lucrativo em uma bola de neve. Na maioria das vezes não há má-fé do cliente. Ele acha que está pedindo um “ajuste”, que aquilo é “rapidinho” ou que já estava implícito no serviço.</p>
<p>O problema começa quando o escopo é vago e ninguém escreveu o que estava fora. Some a isso a vontade de agradar, o medo de parecer rígido ou de perder o cliente, e cada pedido extra vira um “sim” automático. Também contribui o costume de receber demandas soltas em áudio, no meio de uma conversa sobre outra coisa, ou depois de meses de distância da proposta assinada.</p>
<p>O resultado aparece no fim: horas que ninguém cobrou, prazo esticado, retrabalho e, pior, ressentimento. Muitos freelancers só percebem tarde demais, quando cobrar o extra já parece uma emboscada. Reconhecer o movimento cedo é o que permite agir com elegância.</p>`,
      },
      {
        id: 'sinais-de-alerta',
        heading: 'Sinais de alerta de que o escopo está crescendo',
        html: `<p>O escopo raramente explode de uma vez; ele vaza por frases aparentemente inofensivas. Fique atento a estes sinais:</p>
<ul>
<li><strong>“Aproveita e já faz…”</strong> surge junto com um pedido a mais que não estava na proposta.</li>
<li><strong>“É só uma coisinha”, “rapidinho”, “não muda nada”.</strong> São expressões que minimizam o esforço — e costumam anteceder tarefas que levam horas.</li>
<li><strong>Revisões que não terminam.</strong> O cliente aprova quase tudo e sempre volta com “só mais um ajuste”, mesmo depois de esgotadas as rodadas combinadas.</li>
<li><strong>Novos formatos ou entregáveis.</strong> Aparecem uma versão para outra rede, um arquivo para impressão ou uma apresentação que não estavam listados.</li>
<li><strong>Pedidos em áudio ou espalhados por vários canais.</strong> Quando a demanda chega fora do canal combinado, fica difícil saber o que foi aprovado.</li>
<li><strong>Você já trabalha mais horas do que estimou.</strong> Registre o tempo: se a conta estourou, o escopo provavelmente já mudou.</li>
</ul>
<p>Dois ou mais sinais ao mesmo tempo merecem uma pausa. Não se trata de dizer não a tudo, mas de parar de absorver pedidos no automático e recolocar a conversa nos trilhos.</p>`,
      },
      {
        id: 'definir-escopo-e-exclusoes',
        heading: 'Defina escopo e exclusões já na proposta',
        html: `<p>A forma mais barata de lidar com pedidos extras é tornar difícil que eles passem despercebidos. Isso começa na <a href="/orcamento">proposta</a>, com algo que qualquer cliente entenda: listas claras do que está incluído e do que não está.</p>
<p>Os dois blocos costumam resolver quase tudo:</p>
<ul>
<li><strong>Incluído:</strong> entregáveis numerados, com quantidade, formato e limite de revisões. Em vez de “posts para redes sociais”, escreva “6 peças para feed em PNG e JPG, com 1 rodada de ajustes”.</li>
<li><strong>Não incluído:</strong> o que costuma virar pedido, como versões adicionais, textos novos, formatos para impressão, tráfego pago, manutenção, reuniões além das combinadas e terceiros.</li>
</ul>
<p>Feche com uma regra simples de mudança, escrita na proposta: “Pedidos fora deste escopo podem ser atendidos sob novo orçamento e novo prazo, aprovados por escrito antes da execução”. Depois, vale repetir a regra no contrato e no aceite.</p>
<p>O <a href="/orcamento">gerador de orçamento do Freela Clara</a> organiza esses blocos em um documento só, e passar os olhos na lista de exclusões antes de enviar já evita muitos mal-entendidos. Quanto mais específico o escopo, menos espaço para o “achei que estava incluído”.</p>`,
      },
      {
        id: 'processo-de-mudanca',
        heading: 'Processo simples para qualquer pedido de mudança',
        html: `<p>Sem um processo, cada pedido extra vira uma negociação improvisada. Com um roteiro de quatro passos, você responde rápido e mantém a relação profissional:</p>
<ol>
<li><strong>Registre o pedido.</strong> Antes de dizer sim ou não, anote o que o cliente pediu, com data e detalhes. Se veio por áudio ou em conversa, escreva de volta: “Confirmando: você quer também uma versão vertical do banner, certo?”.</li>
<li><strong>Compare com o escopo.</strong> Está na proposta? Cabe nas revisões incluídas? Se estiver, execute normalmente. Se não estiver, avise com naturalidade que aquele item fica fora do combinado.</li>
<li><strong>Estime o impacto.</strong> Calcule horas, custo e efeito no prazo. Envie uma proposta curta para o extra, com descrição, valor e nova data, e deixe claro que o restante do cronograma pode mudar.</li>
<li><strong>Espere a aprovação escrita.</strong> Só comece depois que o cliente confirmar aquele valor e aquele prazo, nem que seja uma confirmação objetiva por mensagem. Em contratos com cláusula de aditivo, registre também esse aditivo.</li>
</ol>
<p>Parece burocrático, mas leva minutos. O processo protege você de trabalhar de graça e protege o cliente de receber surpresas na cobrança.</p>`,
      },
      {
        id: 'modelos-de-mensagem',
        heading: 'Modelos de mensagem para cobrar um extra com elegância',
        html: `<p>A diferença entre cobrar bem e soar inflexível está menos no valor do que no jeito. Os modelos abaixo supõem que você tem escopo escrito e servem para responder na hora, sem improviso.</p>
<h3>Quando chega um pedido fora do escopo</h3>
<blockquote><p>Oi, Bruno! Adorei a ideia da nova versão para o story. Esse formato não está incluído na proposta, que prevê as peças de feed e o carrossel. Consigo incluir 3 stories extras por R$ 350,00, com entrega junto com o restante ou em até 2 dias úteis depois. Se fizer sentido, me confirma por aqui que eu já encaixo no cronograma e te envio a atualização do prazo.</p></blockquote>
<h3>Quando o cliente acha que “estava incluído”</h3>
<blockquote><p>Entendo a dúvida. Na proposta, o item 4 lista duas rodadas de ajustes, e já usamos as duas. Posso fazer esta terceira rodada como um extra pontual de R$ 180,00, ou, se preferir, fechamos um pacote de acompanhamento mensal com mais rodadas. Qual caminho funciona melhor para você?</p></blockquote>
<p>Repare nos elementos que suavizam a conversa: você recebe o pedido com abertura, mostra onde está o limite com base no que foi combinado, oferece um caminho concreto e devolve a escolha ao cliente. Sem tom de acusação e sem pedir desculpas por cobrar.</p>`,
      },
      {
        id: 'precificar-um-extra',
        heading: 'Como calcular o preço de um extra',
        html: `<p>Todo extra precisa de um número, e esse número não deve ser inventado na hora da conversa. Existem dois caminhos que funcionam bem:</p>
<h3>Por horas: referência mais folga</h3>
<p>Use a sua hora de referência calculada no <a href="/precificador">precificador</a> e multiplique pelas horas estimadas, acrescentando uma folga para imprevistos e pela interrupção do trabalho atual. Exemplo ilustrativo: hora de referência de R$ 110,00, pedido estimado em 3 horas e folga de 20% resultam em R$ 396,00 — arredondados para R$ 400,00. Para extras que surgem no meio do projeto, funciona bem usar uma folga um pouco maior, já que a pausa e a retomada custam atenção.</p>
<h3>Por pacote</h3>
<p>Para pedidos frequentes, ofereça um pacote fechado: por exemplo, “pacote de extras com 4 horas mensais para ajustes e peças pequenas, por R$ 400,00, válido no mês e sem acúmulo para o mês seguinte”. O cliente ganha previsibilidade e você para de negociar cada item.</p>
<p>Defina também um <strong>valor mínimo</strong> ilustrativo para extras, como R$ 150,00 a R$ 300,00, que cubra a conversa, o registro e a reorganização da agenda. O <a href="/conteudo/como-calcular-preco-de-projeto">guia de como calcular o preço de um projeto</a> ajuda a chegar à sua hora e a transformar horas em preço.</p>`,
      },
      {
        id: 'absorver-ou-renegociar',
        heading: 'Quando absorver de propósito e quando renegociar',
        html: `<p>Nem todo pedido fora do escopo precisa virar cobrança. A questão é <strong>decidir</strong> absorver, em vez de ceder por reflexo.</p>
<h3>Absorva de propósito quando:</h3>
<ul>
<li>o ajuste é pequeno, cabe em poucos minutos e faz parte de uma rodada de revisão já incluída;</li>
<li>o erro foi seu, e corrigir faz parte da entrega;</li>
<li>você percebe que um gesto pontual pode abrir uma conversa maior, como uma nova fase do projeto;</li>
<li>existe uma boa relação e você quer sinalizar parceria.</li>
</ul>
<p>Mesmo nesses casos, diga que se trata de uma gentileza pontual, não de mudança de escopo. Assim o extra não vira precedente.</p>
<h3>Renegocie quando:</h3>
<ul>
<li>o pedido leva mais do que um tempo pequeno, por exemplo mais de uma ou duas horas ilustrativas;</li>
<li>muda a direção do projeto ou cria um entregável novo;</li>
<li>já repetiu antes e ameaça virar rotina;</li>
<li>atrasa a entrega combinada ou afeta outros clientes.</li>
</ul>
<p>Nesse caso, a resposta não precisa ser “não”: pode ser “consigo incluir se ajustarmos o valor ou se tirarmos outro item da lista”. Assim o cliente escolhe pelo que valoriza, e você mantém a sua margem.</p>`,
      },
      {
        id: 'clausula-e-erros',
        heading: 'Cláusula de mudança de escopo e erros comuns',
        html: `<p>O contrato é o lugar certo para dizer o que acontece quando a proposta e a realidade divergem. Uma cláusula de alteração de escopo costuma ser curta:</p>
<blockquote><p>Qualquer alteração no escopo, nas entregas ou nos prazos deverá ser solicitada por escrito, avaliada quanto ao impacto de prazo e valor, e entrará em vigor somente após aprovação escrita das duas partes, com ajuste no cronograma, quando cabível.</p></blockquote>
<p>O <a href="/contrato">gerador de contrato do Freela Clara</a> ajuda a montar o documento com seus dados e condições, com pagamento único de US$ 6,90 no Pro. Peça revisão de um advogado ou advogada, especialmente em clientes consumidores.</p>
<p>Por fim, os erros mais comuns que transformam um pedido pequeno em prejuízo:</p>
<ul>
<li>dizer “pode deixar” e só lembrar do valor no fim do projeto;</li>
<li>trabalhar sem escopo escrito e confiar na memória;</li>
<li>receber demandas em áudio e não confirmar por escrito o que foi pedido;</li>
<li>dar desconto na hora do “está caro” em vez de reduzir escopo;</li>
<li>absorver extras e depois cobrar ressentido;</li>
<li>não registrar horas e não saber quanto o extra custou ao seu negócio.</li>
</ul>
<p>Definir escopo é cuidar da relação. O guia sobre <a href="/conteudo/como-cobrar-entrada-sinal-freelancer">como cobrar entrada (sinal) em um projeto de freelancer</a> mostra como alinhar também o começo do projeto.</p>`,
      },
    ],
    faq: [
      {
        question: 'O que é escopo aberto (scope creep)?',
        answer:
          'É o crescimento gradual do trabalho além do que foi combinado, sem novo acordo de prazo e valor. Aparece em pedidos aparentemente pequenos, como uma versão extra, mais uma rodada de revisões ou um formato novo. Se não for percebido e tratado a tempo, reduz a margem, atrasa entregas e gera desgaste entre as partes.',
      },
      {
        question: 'Devo cobrar por toda alteração pedida pelo cliente?',
        answer:
          'Não. Ajustes pequenos dentro das revisões combinadas e correções de erros seus entram no escopo. O que muda de forma relevante o trabalho, o prazo ou o resultado deve ser orçado à parte. Para decidir, compare o pedido com o que está escrito na proposta e no contrato; na dúvida, absorva de propósito e avise que é uma gentileza pontual.',
      },
      {
        question: 'Como cobrar um extra sem parecer que estou sendo mesquinho?',
        answer:
          'Mostre o que estava incluído, descreva o extra como um novo item com valor e prazo e ofereça uma escolha: contratar o extra ou manter o escopo original. Tom direto e acolhedor funciona melhor do que justificativas longas. Se o cliente achar caro, ofereça uma opção menor. Cobrar com clareza não é mesquinharia, é respeito pelo trabalho.',
      },
      {
        question: 'Qual a melhor forma de precificar um extra?',
        answer:
          'Pode ser por horas, multiplicando a sua hora de referência pelas horas estimadas e acrescentando uma folga, ou por pacote fechado, mais prático para pedidos recorrentes. Em ambos os casos, use sua hora real do precificador e defina um valor mínimo que cubra conversa, registro e pausa no trabalho em andamento. Os valores são ilustrativos; o importante é ser consistente.',
      },
    ],
    relatedSlugs: ['como-calcular-preco-de-projeto', 'modelo-de-contrato-de-prestacao-de-servicos', 'como-cobrar-entrada-sinal-freelancer'],
  },
];
