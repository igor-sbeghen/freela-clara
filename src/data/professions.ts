import type { PricingInput } from '../lib/pricing';

export interface ProfessionFactor {
  title: string;
  text: string;
}

export interface ProfessionFaq {
  question: string;
  answer: string;
}

export interface Profession {
  slug: string;
  label: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  icon: string;
  introHtml: string;
  factors: ProfessionFactor[];
  pitfalls: string[];
  example: PricingInput;
  exampleNote: string;
  faq: ProfessionFaq[];
  updatedAt: string;
}

export const professions: Profession[] = [
  {
    slug: 'designer',
    label: 'Designer',
    title: 'Quanto cobrar como designer freelancer: guia de preço',
    description:
      'Aprenda a calcular quanto cobrar como designer freelancer: horas faturáveis, custos, revisões e escopo. Use o precificador e monte seu orçamento.',
    h1: 'Quanto cobrar como designer freelancer?',
    lead: 'Preço de design não é chute pelo tamanho da arte. Esta página mostra como transformar horas, custos, revisões e escopo em um valor que sustenta o seu mês.',
    icon: 'sparkles',
    introHtml:
      '<p>Para precificar um trabalho de design, comece pelo que o projeto exige de você: briefing, pesquisa, rascunhos, apresentação e ajustes. O arquivo final é só a ponta; boa parte das horas some entre conversas, versões e idas e voltas. Contar apenas o tempo de desenhar costuma gerar orçamentos que não pagam o mês. Um post simples e um <strong>manual de marca</strong> não consomem o mesmo esforço, mesmo que os dois caibam em uma pasta.</p><p>Use o <a href="/precificador">precificador</a> para descobrir sua hora mínima e multiplique pelas horas realistas de cada entrega, incluindo as rodadas de revisão combinadas. Nesta página, você vê como assinaturas, computador, impostos e reserva entram na conta e como o <a href="/conteudo/como-calcular-preco-de-projeto">guia de preço de projeto</a> ajuda a fechar o valor sem achismo. Se você faz entregas recorrentes, vale comparar o modelo de projeto com o de mensalidade antes de responder ao cliente.</p>',
    factors: [
      {
        title: 'Horas que não aparecem no arquivo final',
        text: 'Briefing, referências, pesquisa, rascunhos e apresentação consomem tempo antes de qualquer arte pronta. Some também exportações, organização de arquivos e as mensagens trocadas para alinhar expectativa. Se você estimar só o momento de desenhar, o projeto parecerá lucrativo no papel e decepcionará quando o relógio fechar.',
      },
      {
        title: 'Revisões e a fronteira entre ajuste e criação',
        text: 'Combine quantas rodadas de revisão estão incluídas e o que conta como ajuste: trocar cor e texto é diferente de refazer a direção visual. Depois do limite, apresente o custo de cada rodada extra por escrito. Esse acordo protege a relação e evita que o escopo cresça em silêncio até virar prejuízo.',
      },
      {
        title: 'Custos específicos de quem vive de design',
        text: 'Assinaturas de softwares, banco de imagens, fontes licenciadas, armazenamento em nuvem e a reposição do computador entram no custo fixo. Se você contrata ilustrador, revisor ou tradutor, esse valor é variável por projeto. Some ainda a taxa de plataformas de pagamento e os impostos do seu regime, sempre confirmados com contador.',
      },
      {
        title: 'Projeto, hora, diária ou mensalidade?',
        text: 'O projeto fechado funciona bem quando o escopo é claro e as revisões estão limitadas. A hora serve para consultorias e demandas imprevisíveis; a diária, para acompanhamento presencial ou sprints de criação. Já a mensalidade combina quando o cliente precisa de volume previsível, com um pacote descrito e horário de atendimento definido.',
      },
    ],
    pitfalls: [
      'Orçar por tamanho da peça sem contar briefing, pesquisa, reuniões e revisões. O preço fica bonito na proposta e inviável na hora de executar.',
      'Aceitar ajustes ilimitados para não perder o cliente. Sem limite escrito, cada mudança de ideia vira trabalho não pago e atrasa os próximos projetos.',
      'Tratar softwares, banco de imagens e computador como custos pequenos demais para entrar na conta. Eles voltam todo mês e precisam sair do preço.',
      'Dar desconto por volume sem conferir quantas horas faturáveis sobram no mês. Aceitar mais projetos do que a agenda comporta transforma venda em atraso e retrabalho.',
    ],
    example: {
      proLabore: 5000,
      fixedCosts: 650,
      fixedTaxes: 80,
      taxPercent: 6,
      variableCostPercent: 4,
      reservePercent: 10,
      billableHoursPerWeek: 24,
      workWeeksPerYear: 46,
      projectHours: 24,
      scopeBufferPercent: 15,
    },
    exampleNote:
      'Exemplo ilustrativo: os números servem apenas para mostrar o cálculo e não representam pesquisa salarial. Ajuste cada valor à sua realidade e confirme impostos e obrigações do seu regime com um contador.',
    faq: [
      {
        question: 'Devo cobrar por hora ou por projeto como designer?',
        answer:
          'Depende da clareza do escopo. Projetos bem definidos, como um manual de marca ou um conjunto de posts, funcionam melhor com preço fechado. A hora é útil quando o cliente ainda não sabe o que quer ou quando o trabalho é contínuo. Você pode calcular a hora mínima e usá-la como base para fechar o projeto.',
      },
      {
        question: 'Quantas revisões devo incluir no orçamento de design?',
        answer:
          'Não existe número universal. O bom senso é incluir uma ou duas rodadas e descrever o que cada uma cobre, como ajustes de texto, cor e organização. Mudanças de conceito entram como nova etapa, com prazo e valor próprios. No exemplo desta página, a folga de escopo de 15% já reserva parte do preço para esses imprevistos.',
      },
      {
        question: 'Como usar o exemplo desta página para precificar um projeto?',
        answer:
          'No exemplo ilustrativo, a hora calculada é de R$ 77,85 e um projeto de 24 horas chega a R$ 2.148,66 com a folga de escopo. Troque o pró-labore, os custos, as horas faturáveis e as horas do projeto pelos seus números no precificador para obter o seu valor.',
      },
    ],
    updatedAt: '2026-12-20',
  },
  {
    slug: 'desenvolvedor',
    label: 'Desenvolvedor',
    title: 'Quanto cobrar como desenvolvedor freelancer: hora e projeto',
    description:
      'Veja como precificar sites, sistemas e manutenção: horas faturáveis, custos, escopo, retrabalho e impostos. Calcule sua hora e monte o orçamento.',
    h1: 'Quanto cobrar como desenvolvedor freelancer?',
    lead: 'Cobrar por projeto sem medir o escopo é a forma mais rápida de trabalhar de graça. Veja como estimar horas, riscos e manutenção antes de fechar o valor.',
    icon: 'monitor',
    introHtml:
      '<p>Em desenvolvimento, o preço raramente está só nas horas de código. Reunião de requisitos, modelagem, testes, deploy, documentação e correções pós-entrega também fazem parte do projeto e precisam aparecer na estimativa. Quando isso fica de fora, o valor parece competitivo até a primeira mudança de requisito. Um site institucional simples e uma integração de pagamentos não pedem o mesmo cuidado, ainda que os dois sejam chamados de site.</p><p>Ferramentas de IA ajudam a escrever código mais rápido, mas não eliminam leitura, revisão, testes nem responsabilidade técnica. Use o <a href="/precificador">precificador</a> para encontrar sua hora mínima e estime cada etapa em horas, com uma folga para imprevistos. Depois, transforme o escopo em proposta com o <a href="/orcamento">gerador de orçamento</a> e deixe claro o que está incluído. Se o cliente pedir <strong>manutenção mensal</strong>, trate como serviço separado, com horas de atendimento e prioridade descritas.</p>',
    factors: [
      {
        title: 'Escopo técnico antes da estimativa',
        text: 'Liste telas, integrações, regras de negócio, perfis de acesso e dependências externas antes de dar o preço. Cada item que fica vago vira pergunta durante a execução e, muitas vezes, vira trabalho extra. Uma proposta com escopo escrito reduz a chance de o cliente esperar algo que você não orçou.',
      },
      {
        title: 'Horas além do código',
        text: 'Reuniões, testes manuais, correção de bugs, configuração de hospedagem, publicação e documentação fazem parte da entrega. Some também o tempo de aprender uma tecnologia nova exigida pelo projeto. Se você cobrar só as horas de programação, essas tarefas saem do seu bolso e derrubam a margem.',
      },
      {
        title: 'Manutenção, suporte e evolução',
        text: 'Depois da entrega, surgem ajustes, atualizações de segurança e novos pedidos. Manutenção funciona melhor como contrato mensal, com limite de horas, canal de atendimento e prazo de resposta definidos. Deixar isso informal costuma render chamados sem cobrança e interrompe o planejamento dos projetos seguintes.',
      },
      {
        title: 'Projeto fechado, ciclo mensal ou hora',
        text: 'O preço fechado é confortável para o cliente quando o escopo está bem descrito e as mudanças têm regra clara. Para produtos em evolução, ciclos mensais com entregas combinadas ajudam a manter previsibilidade. Já a cobrança por hora se justifica em consultorias, diagnósticos e ajustes pontuais, sempre com registro de tempo.',
      },
    ],
    pitfalls: [
      'Dar preço antes de entender requisitos, integrações e permissões. A pressa para responder ao cliente costuma virar dias de retrabalho não remunerado.',
      'Estimar como se tudo desse certo. Deploy, aprovação de terceiros, APIs instáveis e mudanças de regra precisam de folga no orçamento e no prazo.',
      'Incluir manutenção vitalícia de graça para fechar a venda. Suporte contínuo tem custo mensal e merece contrato, limite de horas e escopo próprios.',
      'Usar IA para gerar código e entregar sem revisar. Erros de segurança, lógica e manutenção aparecem depois e saem caro em reputação e suporte.',
    ],
    example: {
      proLabore: 8000,
      fixedCosts: 900,
      fixedTaxes: 80,
      taxPercent: 6,
      variableCostPercent: 3,
      reservePercent: 12,
      billableHoursPerWeek: 28,
      workWeeksPerYear: 46,
      projectHours: 40,
      scopeBufferPercent: 20,
    },
    exampleNote:
      'Exemplo ilustrativo: os valores não são pesquisa salarial nem média do mercado. Ajuste pró-labore, custos, horas e percentuais à sua realidade e confirme impostos e obrigações com um contador.',
    faq: [
      {
        question: 'Quanto cobrar por hora como desenvolvedor freelancer?',
        answer:
          'Use suas horas faturáveis reais, não as oito horas de um dia cheio. No exemplo ilustrativo desta página, a hora calculada fica em R$ 105,90, considerando R$ 8.000 de pró-labore, custos, impostos e 28 horas faturáveis por semana. Rode seus próprios números no precificador.',
      },
      {
        question: 'Como precificar um projeto de desenvolvimento com escopo incerto?',
        answer:
          'Quebre o projeto em etapas e dê preço à primeira, como descoberta ou protótipo. Assim você e o cliente reduzem a incerteza antes de fechar o restante. Outra opção é cobrar por ciclos curtos com entregas definidas. Em qualquer formato, registre o que muda se o escopo crescer.',
      },
      {
        question: 'Manutenção mensal deve entrar no preço do projeto?',
        answer:
          'Não. Trate a manutenção como serviço separado, com valor mensal, limite de horas e regras de atendimento. No exemplo desta página, um projeto de 40 horas sai por R$ 5.083,20 com a folga de escopo de 20%, mas isso cobre apenas a entrega inicial. Pequenos ajustes e atualizações precisam de contrato próprio.',
      },
    ],
    updatedAt: '2026-12-20',
  },
  {
    slug: 'social-media',
    label: 'Social media',
    title: 'Quanto cobrar como social media? Mensalidade e pacotes',
    description:
      'Descubra quanto cobrar como social media freelancer: mensalidade, pacotes, horas faturáveis, ferramentas e escopo. Calcule seu preço e monte o orçamento.',
    h1: 'Quanto cobrar como social media freelancer?',
    lead: 'Social media raramente vende um serviço só: vende presença contínua. O preço precisa cobrir a rotina mensal, as ferramentas e o tempo que não aparece no calendário de posts.',
    icon: 'zap',
    introHtml:
      '<p>O trabalho de social media se repete todo mês, mas as horas variam com aprovações, pedidos de última hora e crises de imagem. Se a mensalidade for calculada apenas pelos posts publicados, planejamento, legendas, atendimento no direct e reuniões ficam de fora. O resultado aparece quando o mês passa e o valor recebido não cobre o tempo dedicado. Ferramentas de agendamento, banco de imagens e edição também entram na conta, assim como os <strong>relatórios</strong> que ninguém lembra de cronometrar.</p><p>Defina o que cada pacote inclui: quantidade de publicações, formatos, roteiros, respostas a comentários, relatórios e reuniões. O <a href="/precificador">precificador</a> mostra sua hora mínima e quanto o pacote precisa render para sustentar o mês. Depois, descreva a proposta no <a href="/orcamento">gerador de orçamento</a> e separe a verba de anúncios do seu fee. Se o cliente pedir demanda urgente fora do calendário, combine antes como ela será cobrada.</p>',
    factors: [
      {
        title: 'A rotina que o calendário não mostra',
        text: 'Planejar pautas, escrever roteiros, aprovar artes, acompanhar comentários e direct, montar relatórios e participar de reuniões consome horas toda semana. Some o tempo gasto com revisões de última hora e com clientes que mandam áudio em vez de briefing. O pacote só é sustentável quando essas tarefas entram na conta.',
      },
      {
        title: 'Pacote fechado com limites claros',
        text: 'Descreva quantos posts, stories, reels ou carrosséis estão incluídos, em quais redes e com qual frequência. Defina o prazo de aprovação do cliente e o que acontece quando ele não responde. Quanto mais específico o pacote, menor a chance de a demanda crescer sem que o preço acompanhe.',
      },
      {
        title: 'Custos de ferramentas e de criação',
        text: 'Ferramentas de agendamento, bancos de imagens, editores de vídeo, armazenamento e eventuais freelancers de design ou edição pesam no orçamento. Se você produz fotos e vídeos, inclua equipamento e deslocamento. Esses valores variam conforme o cliente e podem ser cobrados como repasse ou embutidos com margem, desde que fiquem claros na proposta.',
      },
      {
        title: 'Mensalidade, projeto ou diária?',
        text: 'A mensalidade é o formato natural para acompanhamento contínuo, desde que exista um pacote descrito. Projetos pontuais, como lançamentos e campanhas sazonais, funcionam melhor com preço fechado por período. A diária atende consultorias, treinamentos e coberturas de eventos. Escolha o formato conforme a previsibilidade de horas que cada demanda oferece.',
      },
    ],
    pitfalls: [
      'Vender um pacote com quantidade fixa de posts sem estimar horas de reunião, roteiro, aprovação e relatório. A rotina invisível consome a margem.',
      'Misturar verba de anúncios com o próprio pagamento. Os dois valores precisam aparecer separados na proposta e na cobrança para evitar confusão.',
      'Aceitar qualquer demanda urgente porque o cliente é fixo. Sem regra para pedidos fora do pacote, o atendimento vira plantão e desorganiza a agenda.',
      'Prometer crescimento e resultados sem controlar o que depende do cliente, como aprovações e orçamento de mídia. Expectativa mal alinhada gera cobrança de quem entrega.',
    ],
    example: {
      proLabore: 4500,
      fixedCosts: 550,
      fixedTaxes: 80,
      taxPercent: 6,
      variableCostPercent: 8,
      reservePercent: 10,
      billableHoursPerWeek: 22,
      workWeeksPerYear: 47,
      projectHours: 30,
      scopeBufferPercent: 15,
    },
    exampleNote:
      'Exemplo ilustrativo: os números mostram apenas como a conta funciona e não são pesquisa salarial. Ajuste pacote, horas, custos e impostos à sua realidade e confirme o regime com um contador.',
    faq: [
      {
        question: 'Quanto cobrar de mensalidade como social media?',
        answer:
          'Some as horas mensais que o pacote realmente consome, incluindo planejamento, criação, atendimento e relatórios, e multiplique pela sua hora mínima. No exemplo ilustrativo desta página, a hora fica em R$ 78,34 e um pacote de 30 horas chega a R$ 2.702,73 com a folga de escopo. Ajuste os números à sua realidade e à sua rotina.',
      },
      {
        question: 'O que deve estar incluso no pacote de social media?',
        answer:
          'Descreva a quantidade e o formato das publicações, o calendário editorial, a criação de legendas e artes, o atendimento combinado, os relatórios e as reuniões. Também informe o que não está incluído, como verba de anúncios, produção de fotos e vídeos ou atendimento fora do horário.',
      },
      {
        question: 'Posso cobrar por post em vez de mensalidade?',
        answer:
          'Pode, mas cuidado para não criar um preço que só cobre a publicação e ignore a rotina. Se optar por pacotes com quantidade de posts, calcule primeiro quantas horas o conjunto consome por mês e compare com a sua hora mínima. O total precisa fechar, mesmo quando o cliente aprova tudo rápido.',
      },
    ],
    updatedAt: '2026-12-20',
  },
  {
    slug: 'redator',
    label: 'Redator',
    title: 'Quanto cobrar como redator freelancer? Hora, texto e projeto',
    description:
      'Saiba quanto cobrar como redator freelancer por hora, por texto ou por projeto: custos, pesquisa, revisões e escopo. Calcule seu preço e feche contrato.',
    h1: 'Quanto cobrar como redator freelancer?',
    lead: 'Texto tem preço por palavra, por hora e por projeto — e cada modelo esconde um risco diferente. O ponto de partida é saber quanto custa a sua hora de trabalho.',
    icon: 'signature',
    introHtml:
      '<p>Redação parece barata quando o pedido é só um texto. Mas pauta, pesquisa, entrevistas, estrutura, revisão e ajustes consomem tempo, e o cliente raramente enxerga isso na proposta. Cobrar por palavra sem saber sua hora mínima é uma forma silenciosa de subsidiar o projeto de quem contrata. Ferramentas de IA aceleram rascunhos, mas não assumem a <strong>checagem de fatos</strong> nem a responsabilidade pelo que foi publicado.</p><p>Comece pelo <a href="/precificador">precificador</a> para descobrir quanto vale a sua hora e compare os formatos de cobrança: por hora, por palavra, por projeto ou por pacote mensal. O <a href="/contrato">modelo de contrato</a> ajuda a registrar prazo, revisões e direitos de uso do texto, pontos que costumam gerar dúvida quando o conteúdo é publicado. Se o trabalho for recorrente, como um blog semanal, vale montar um pacote com número de textos e rodadas de ajuste bem descritos.</p>',
    factors: [
      {
        title: 'Por palavra, por hora ou por projeto?',
        text: 'O preço por palavra é simples de entender, mas só funciona quando o escopo é padronizado e a pesquisa é pequena. Por hora, você se protege em textos complexos e entrevistas demoradas. Por projeto, o cliente ganha previsibilidade; em troca, você precisa estimar bem as horas e as revisões incluídas.',
      },
      {
        title: 'Pesquisa e apuração entram no preço',
        text: 'Um texto opinativo, uma landing page e uma matéria com entrevistas exigem esforços diferentes. Leve em conta a leitura de fontes, a checagem de dados, a criação de pauta e a organização de citações. Quanto mais técnica a área, maior o tempo de estudo antes da primeira frase e mais alto tende a ser o valor.',
      },
      {
        title: 'Revisões, SEO e idas e voltas',
        text: 'Combine quantas rodadas de ajuste estão incluídas e o que é revisão: corrigir erros e afinar tom é diferente de reescrever o texto por mudança de estratégia. Se você entrega otimização para busca, deixe claro se palavras-chave, títulos e meta descrições fazem parte do pacote ou são serviço à parte.',
      },
      {
        title: 'Custos e rotina de quem escreve',
        text: 'Assinaturas de ferramentas de texto e verificação, internet, computador, cursos de atualização e eventuais revisores ou tradutores compõem o custo. Some o tempo que não vira texto: propostas, reuniões de briefing, e-mails e gestão de arquivos. Tudo isso precisa caber na sua hora faturável, não na hora imaginária.',
      },
    ],
    pitfalls: [
      'Cobrar por palavra sem considerar pesquisa, entrevistas e revisões. Textos técnicos e pautas complexas exigem bem mais horas do que o tamanho sugere.',
      'Aceitar reescrever o texto depois de aprovado sem cobrar. Mudança de estratégia é novo escopo, não ajuste de vírgula.',
      'Entregar texto gerado por IA sem checar fatos ou revisar estilo. Erros comprometem a confiança do cliente e podem exigir refazer o trabalho.',
      'Não combinar direitos de uso e autoria. O cliente pode supor que pode revender ou alterar o texto sem aviso, e isso precisa estar no contrato.',
    ],
    example: {
      proLabore: 4500,
      fixedCosts: 400,
      fixedTaxes: 80,
      taxPercent: 6,
      variableCostPercent: 3,
      reservePercent: 10,
      billableHoursPerWeek: 25,
      workWeeksPerYear: 46,
      projectHours: 16,
      scopeBufferPercent: 15,
    },
    exampleNote:
      'Exemplo ilustrativo: os valores servem só para demonstrar o cálculo e não representam pesquisa salarial. Ajuste horas, custos, impostos e demais percentuais à sua realidade e confirme seu regime com um contador.',
    faq: [
      {
        question: 'Devo cobrar por palavra ou por hora como redator?',
        answer:
          'A cobrança por palavra funciona para demandas padronizadas, com briefing claro e pouca pesquisa. Para textos longos, técnicos ou com entrevistas, a hora ou o projeto fechado protegem melhor o seu tempo. Se optar por palavra, calcule sua hora mínima e confira se o valor por palavra cobre as horas reais de cada peça.',
      },
      {
        question: 'Como usar IA sem cobrar menos do que o trabalho vale?',
        answer:
          'Use IA para rascunhar, organizar ideias ou revisar estrutura, mas cobre pelo valor da entrega, não pelo tempo de digitação. Pesquisa, checagem de fatos, adequação de tom e responsabilidade final continuam sendo trabalho seu. Deixe combinado com o cliente se o uso de IA é permitido e como a originalidade será verificada.',
      },
      {
        question: 'Quanto cobrar por um texto no exemplo desta página?',
        answer:
          'No exemplo ilustrativo, a hora calculada é de R$ 64,15. Um texto que consuma 8 horas de trabalho fica em torno de R$ 513,20. Como a conta é ilustrativa, substitua o pró-labore, os custos e as horas pelos seus dados no precificador antes de enviar a proposta ao cliente.',
      },
    ],
    updatedAt: '2026-12-20',
  },
  {
    slug: 'fotografo',
    label: 'Fotógrafo',
    title: 'Quanto cobrar como fotógrafo freelancer? Diária, ensaio e edição',
    description:
      'Como precificar diárias, ensaios e coberturas de eventos: equipamento, deslocamento, edição e horas faturáveis. Calcule quanto cobrar como fotógrafo.',
    h1: 'Quanto cobrar como fotógrafo freelancer?',
    lead: 'Uma diária de ensaio ou evento envolve muito mais do que o clique: equipamento, deslocamento, seleção e edição. O preço certo começa por somar o que fica fora da foto.',
    icon: 'star',
    introHtml:
      '<p>Fotografia tem um custo fácil de esquecer: o tempo em que a câmera está guardada. Equipamento parado, manutenção, seguro, backup de arquivos, deslocamento e horas de seleção e tratamento entram no preço de cada trabalho, mesmo que não apareçam no contrato. A diária só faz sentido quando cobre tudo isso e ainda deixa margem para o negócio. Se você aluga estúdio, contrata assistente ou usa maquiagem, esses custos precisam aparecer separados ou embutidos com clareza.</p><p>Use o <a href="/precificador">precificador</a> para saber quanto a sua hora precisa render e multiplique pelas horas reais de pré-produção, ensaio ou cobertura, seleção e edição. O <a href="/contrato">modelo de contrato</a> ajuda a definir número de fotos entregues, prazo, <strong>direitos de uso de imagem</strong> e o que acontece em caso de remarcação. Para eventos longos, considere uma folga de escopo que cubra atrasos de programação e horas extras de cobertura.</p>',
    factors: [
      {
        title: 'Diária, ensaio e evento têm custos diferentes',
        text: 'Uma diária em estúdio, um ensaio externo e uma cobertura de casamento exigem preparação e ritmo distintos. No evento, o imprevisto é parte do roteiro e as horas raramente terminam no horário previsto. Já o ensaio permite mais controle, mas pede direção, seleção cuidadosa e, muitas vezes, tratamento de pele e cor.',
      },
      {
        title: 'Equipamento tem custo mesmo parado',
        text: 'Câmeras, lentes, flashes, cartões, computador e disco de backup se desgastam e precisam de manutenção ou reposição. Seguro e aluguel de equipamento extra também entram na conta. Dividir esse custo por trabalho é uma forma de não fingir que o investimento já foi pago para sempre. Anote o que usa em cada tipo de entrega.',
      },
      {
        title: 'Horas invisíveis: pré-produção e pós',
        text: 'Reunião de briefing, escolha de locação, teste de luz, seleção entre centenas de arquivos, edição, exportação e envio de galeria consomem bem mais do que o tempo de câmera. Some o deslocamento e a montagem do set. Se a diária cobrir só o dia do ensaio, a pós-produção vira trabalho gratuito.',
      },
      {
        title: 'O que a entrega inclui e quem usa a imagem',
        text: 'Deixe por escrito quantas fotos serão entregues, em que resolução, por qual prazo e com qual tipo de tratamento. Direitos de uso para redes sociais, site, anúncios ou impressão são combinados à parte, porque o valor muda quando a imagem vai além do uso pessoal do cliente. Revenda e uso comercial pedem atenção redobrada.',
      },
    ],
    pitfalls: [
      'Cobrar só o tempo de câmera e esquecer seleção, edição, backup e deslocamento. A pós-produção costuma consumir mais horas do que o próprio ensaio.',
      'Levar equipamento caro sem reservar manutenção, seguro e reposição. Um imprevisto técnico pode cancelar o trabalho e gerar prejuízo duplo.',
      'Entregar todas as fotos em alta sem combinar quantidade e formato. Isso aumenta o volume de edição e barateia o valor percebido de cada imagem.',
      'Usar imagens de ensaios no portfólio ou em divulgação sem autorização de uso de imagem. Um contrato simples resolve essa dúvida antes do clique.',
    ],
    example: {
      proLabore: 5000,
      fixedCosts: 1200,
      fixedTaxes: 80,
      taxPercent: 6,
      variableCostPercent: 12,
      reservePercent: 10,
      billableHoursPerWeek: 18,
      workWeeksPerYear: 44,
      projectHours: 12,
      scopeBufferPercent: 20,
    },
    exampleNote:
      'Exemplo ilustrativo: os valores não são pesquisa salarial nem tabela de preços da profissão. Ajuste custos de equipamento, horas, deslocamento, impostos e reserva à sua realidade e confirme seu regime com um contador.',
    faq: [
      {
        question: 'Quanto cobrar por uma diária de fotografia?',
        answer:
          'Calcule a hora mínima e multiplique pelas horas que o trabalho realmente ocupa, incluindo preparação, deslocamento, cobertura e edição. No exemplo ilustrativo desta página, a diária de 8 horas fica em R$ 1.057,20. Lembre que uma cobertura de evento pode passar desse período, então combine o valor da hora extra antes.',
      },
      {
        question: 'Devo cobrar a edição separadamente?',
        answer:
          'O mais seguro é explicar na proposta o que a edição inclui: correção de cor e luz, tratamento básico e quantas fotos serão ajustadas com mais cuidado. Se o cliente quiser tratamento avançado ou um número maior de imagens, cobre como adicional. Assim, você preserva a margem e evita surpresas no prazo.',
      },
      {
        question: 'Quanto custa um ensaio no exemplo desta página?',
        answer:
          'No exemplo ilustrativo, um trabalho de 12 horas chega a R$ 1.902,96 com a folga de escopo de 20%, o que equivale a R$ 132,15 por hora. Esse total pode reunir pré-produção, ensaio e edição. Use o precificador com os seus custos de equipamento e as suas horas reais para chegar ao seu número.',
      },
    ],
    updatedAt: '2026-12-20',
  },
  {
    slug: 'gestor-de-trafego',
    label: 'Gestor de tráfego',
    title: 'Quanto cobrar como gestor de tráfego? Fee e verba de mídia',
    description:
      'Como separar fee de gestão e verba de mídia, calcular horas faturáveis e precificar campanhas e relatórios. Veja quanto cobrar como gestor de tráfego.',
    h1: 'Quanto cobrar como gestor de tráfego?',
    lead: 'Anúncio bom não se mede só pela verba investida, mas pelo tempo de quem cuida dele. Veja como separar o seu fee da verba do cliente e precificar com clareza.',
    icon: 'globe',
    introHtml:
      '<p>Gerenciar tráfego é uma mistura de estratégia, operação e análise. Configurar contas e rastreamento, planejar campanhas, testar criativos, acompanhar métricas, ajustar lances e explicar resultados em reunião são tarefas que consomem horas toda semana. Quando o preço é definido só como um percentual da verba, meses de orçamento pequeno podem render menos do que o trabalho custou. Plataformas mudam regras e formatos com frequência, e estudar essas mudanças também faz parte do serviço.</p><p>O <a href="/precificador">precificador</a> ajuda a transformar suas horas faturáveis e custos em uma hora mínima e em um <strong>fee mensal</strong> que faça sentido para a sua agenda. Na proposta feita com o <a href="/orcamento">gerador de orçamento</a>, deixe a verba de mídia separada do seu serviço e descreva o que está incluído: número de campanhas, criativos, relatórios e reuniões. Se o cliente exige acesso diário ao painel ou reuniões semanais, isso precisa estar combinado antes de fechar o valor.</p>',
    factors: [
      {
        title: 'Fee de gestão não é verba de mídia',
        text: 'A verba de anúncios pertence ao cliente e passa pelas plataformas; o seu fee remunera estratégia, configuração, acompanhamento e relatórios. Misturar os dois na mesma linha confunde a proposta, dificulta o controle do cliente e pode fazer parecer que o seu trabalho custa mais do que realmente custa. Separe os valores e os momentos de pagamento.',
      },
      {
        title: 'Setup inicial, rotina e demanda reativa',
        text: 'Criar contas, instalar rastreamento, validar públicos e montar a primeira campanha dá bastante trabalho antes de qualquer anúncio rodar. Depois vem a rotina de otimização, testes e relatórios. E ainda existem pedidos fora do combinado, como mudanças de criativo em cima da hora. Cobrar por essas frentes evita que o fee mensal esconda horas extras.',
      },
      {
        title: 'Percentual da verba, fee fixo ou os dois',
        text: 'O percentual sobre a verba é fácil de explicar, mas rende pouco quando o investimento é baixo e cresce demais quando o orçamento aumenta sem que o esforço cresça na mesma proporção. Um fee fixo mensal dá previsibilidade. Há ainda modelos mistos, com valor base mais variável por desempenho ou volume, desde que as regras fiquem transparentes.',
      },
      {
        title: 'Custos e ferramentas do gestor',
        text: 'Painéis de automação, ferramentas de análise, armazenamento de criativos, internet e computador entram no custo fixo. Se você também produz peças, some o tempo de edição ou o valor de um parceiro. Taxas de plataformas de pagamento e impostos completam a conta. Tudo isso precisa estar embutido no fee antes de ele parecer alto demais.',
      },
    ],
    pitfalls: [
      'Cobrar só um percentual da verba e aceitar contas pequenas. O trabalho de configurar, otimizar e reportar é parecido, mas o fee fica baixo.',
      'Misturar verba de anúncios com pagamento próprio na mesma transferência. Isso complica a prestação de contas, a emissão de recibo e a confiança do cliente.',
      'Prometer resultado garantido para fechar o contrato. Fatores fora do seu controle, como oferta e atendimento, influenciam a conta.',
      'Não cobrar por criativos extras, configurações novas ou reuniões fora do combinado. Essas demandas viram horas não faturadas e sobrecarregam a rotina.',
    ],
    example: {
      proLabore: 6500,
      fixedCosts: 700,
      fixedTaxes: 80,
      taxPercent: 6,
      variableCostPercent: 5,
      reservePercent: 12,
      billableHoursPerWeek: 22,
      workWeeksPerYear: 46,
      projectHours: 35,
      scopeBufferPercent: 15,
    },
    exampleNote:
      'Exemplo ilustrativo: os valores apenas mostram a mecânica do cálculo e não constituem pesquisa salarial. Ajuste pró-labore, custos, horas e percentuais à sua realidade e confirme impostos e obrigações do seu regime com um contador.',
    faq: [
      {
        question: 'Quanto cobrar como gestor de tráfego por mês?',
        answer:
          'Depende da quantidade de contas, campanhas, criativos e relatórios que o serviço exige. No exemplo ilustrativo desta página, a hora calculada fica em R$ 112,11 e um pacote mensal de 35 horas chega a R$ 4.512,43 com a folga de escopo. Use o precificador para chegar ao seu fee com base nas suas horas reais.',
      },
      {
        question: 'É melhor cobrar percentual da verba ou fee fixo?',
        answer:
          'O percentual acompanha o crescimento do investimento, mas pode premiar pouco o esforço em contas pequenas. O fee fixo dá previsibilidade e facilita o planejamento do cliente. Modelos mistos também existem. O importante é que o valor total cubra suas horas e que as regras de reajuste estejam claras na proposta.',
      },
      {
        question: 'O que deve ficar fora do fee de gestão?',
        answer:
          'Normalmente ficam à parte a verba de mídia, a produção de fotos e vídeos, o desenvolvimento de páginas e landing pages, ferramentas pagas e demandas fora do escopo combinado. Deixe cada item descrito na proposta para que o cliente saiba o que está contratando e o que gera cobrança adicional.',
      },
    ],
    updatedAt: '2026-12-20',
  },
];
