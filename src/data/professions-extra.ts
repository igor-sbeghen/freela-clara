import type { Profession } from './professions';

export const extraProfessions: Profession[] = [
  {
    slug: 'videomaker',
    label: 'Videomaker',
    title: 'Quanto cobrar como videomaker? Diária, projeto e equipamento',
    description:
      'Descubra quanto cobrar como videomaker freelancer: diária de gravação, equipamento, deslocamento, edição e prazos. Calcule sua hora e monte o orçamento.',
    h1: 'Quanto cobrar como videomaker freelancer?',
    lead: 'Diária de gravação não é o preço do vídeo inteiro: equipamento, deslocamento, decupagem e edição também pesam. Veja como somar essas horas e fechar um valor que cubra o projeto.',
    icon: 'zap',
    introHtml:
      '<p>Gravar é só uma parte do trabalho de um videomaker. Antes de a câmera ligar, existe briefing, roteiro, decupagem de referências, montagem de equipamento e deslocamento; depois, seleção de takes, corte, cor, áudio e exportação em diferentes formatos. Quando a proposta cobra apenas a diária de gravação, essas horas ficam de fora e o projeto deixa de pagar o mês. Um vídeo institucional e um reel para redes sociais não exigem o mesmo tempo de produção.</p><p>Use o <a href="/precificador">precificador</a> para encontrar sua hora mínima e estime separadamente gravação, preparação e pós-produção. Depois, leve o valor ao <a href="/orcamento">gerador de orçamento</a> e descreva o que está incluído: número de diárias, entregas, rodadas de ajuste e prazo. Se o cliente pedir uma versão extra ou cortes para outra rede, isso é escopo adicional, não cortesia. O <strong>contrato</strong> pode registrar direitos de uso e datas de entrega.</p>',
    factors: [
      {
        title: 'Equipamento que trabalha antes e depois da gravação',
        text: 'Câmera, lentes, microfones, luz, estabilizador, cartões, baterias e computador para edição têm desgaste, manutenção e reposição. Mesmo quando o equipamento já está pago, ele continua custando para permanecer disponível. Some aluguel de item extra e armazenamento em nuvem para backup dos brutos, e distribua esses custos por trabalho ou inclua no custo fixo mensal.',
      },
      {
        title: 'Deslocamento, diária e horas em que a câmera desliga',
        text: 'A diária de gravação costuma incluir transporte, montagem de set, pausas para almoço e espera por entrevistados ou autorizações. Se o local for longe, o tempo de ida e volta também ocupa o dia. Combine quantas horas a diária cobre, o que acontece após esse limite e como são tratados atrasos de cronograma causados por terceiros.',
      },
      {
        title: 'Decupagem, edição e versões para cada rede',
        text: 'Selecionar takes, sincronizar áudio, cortar, tratar imagem, inserir legendas, trilha e arte consomem horas proporcionais ao material bruto e ao acabamento pedido. Um corte para redes sociais pode exigir proporções e versões diferentes do filme principal. Deixe claro quantas versões estão incluídas e quanto custa cada rodada de ajuste ou formato adicional.',
      },
      {
        title: 'Diária, pacote fechado ou produção mensal',
        text: 'A diária funciona para coberturas e gravações pontuais, desde que o que ela cobre esteja descrito. O projeto fechado serve para vídeos com roteiro e escopo definidos, incluindo revisões. Já a produção recorrente, como conteúdos mensais para redes, pode virar pacote com número de vídeos, diárias de captura e prazos combinados.',
      },
    ],
    pitfalls: [
      'Cobrar só a diária de gravação e esquecer preparação, deslocamento, decupagem, edição e exportação. A pós-produção costuma consumir mais horas do que a própria filmagem.',
      'Estimar um número fixo de takes sem levar em conta o material bruto acumulado, imprevistos de gravação e rodadas de ajuste. Cada mudança de roteiro ou versão extra vira trabalho não pago.',
      'Levar equipamento caro sem reservar manutenção, seguro e backup dos arquivos. Uma falha técnica ou perda de material pode comprometer a entrega e gerar retrabalho caro.',
      'Prometer prazo curto para download e edição sem checar a agenda da semana. Vídeo atrasado vira pressão, entrega apressada e prejuízo nas próximas produções.',
    ],
    example: {
      proLabore: 5500,
      fixedCosts: 1100,
      fixedTaxes: 80,
      taxPercent: 6,
      variableCostPercent: 10,
      reservePercent: 10,
      billableHoursPerWeek: 20,
      workWeeksPerYear: 45,
      projectHours: 24,
      scopeBufferPercent: 20,
    },
    exampleNote:
      'Exemplo ilustrativo: os valores servem apenas para demonstrar o cálculo e não são pesquisa salarial. Ajuste pró-labore, equipamento, horas, percentuais e regime tributário à sua realidade e confirme impostos e obrigações com um contador.',
    faq: [
      {
        question: 'Quanto cobrar por uma diária de gravação como videomaker?',
        answer:
          'A diária precisa cobrir o tempo de set e também o que vem antes e depois. No exemplo ilustrativo desta página, a hora calculada é de R$ 120,36 e uma diária de 8 horas fica em R$ 962,88. Se o projeto tiver edição, some as horas de pós-produção e aplique a folga de escopo de 20%.',
      },
      {
        question: 'Como cobrar edição de vídeo sem perder margem?',
        answer:
          'Estime as horas pelo tamanho do material bruto e pelo nível de acabamento: corte simples, legendas, trilha, correção de cor e efeitos. Depois some as versões para cada formato ou rede. No exemplo da página, um projeto de 24 horas chega a R$ 3.466,37 com a folga de escopo de 20%.',
      },
      {
        question: 'O que deve ficar combinado antes de aceitar um projeto?',
        answer:
          'Descreva diárias de gravação, entregas, versões, rodadas de revisão e prazo. Também combine quem paga deslocamento, aluguel de equipamento, trilhas licenciadas e diárias extras. Os direitos de uso de imagem e de música precisam constar do contrato.',
      },
    ],
    updatedAt: '2026-12-20',
  },
  {
    slug: 'editor-de-video',
    label: 'Editor de vídeo',
    title: 'Quanto cobrar como editor de vídeo? Hora, pacote e projeto',
    description:
      'Saiba quanto cobrar como editor de vídeo freelancer: horas de edição, render, revisões, prazos e ferramentas. Calcule sua hora e monte o orçamento.',
    h1: 'Quanto cobrar como editor de vídeo freelancer?',
    lead: 'Editar vídeo é vender tempo de atenção e decisão: ver bruto, cortar, tratar áudio, legendar e renderizar leva mais horas do que parece. Veja como precificar sem trabalhar de graça nas revisões.',
    icon: 'monitor',
    introHtml:
      '<p>O editor de vídeo transforma material bruto em uma história que faz sentido. Isso inclui assistir e organizar os arquivos, marcar cortes, alinhar áudio, aplicar correção de cor, inserir legendas, arte e trilha, além de exportar e conferir o resultado. São muitas horas de tela que raramente aparecem na proposta. Um vídeo curto para redes e um episódio longo de podcast exigem ritmos e cuidados bem diferentes, mesmo quando os dois são chamados só de edição.</p><p>Comece pelo <a href="/precificador">precificador</a> para saber sua hora mínima e estime cada etapa conforme o tamanho do bruto e o acabamento pedido. Use o <a href="/orcamento">gerador de orçamento</a> para registrar entregas, versões e revisões incluídas. Deixe por escrito o que é ajuste e o que é mudança de direção, e lembre que pedidos feitos <strong>fora do escopo</strong> precisam de novo prazo e preço.</p>',
    factors: [
      {
        title: 'Horas de análise do bruto e organização do projeto',
        text: 'Antes do primeiro corte, assistir ao material, nomear arquivos, sincronizar gravações e montar uma linha do tempo já consome horas. Quanto maior o bruto, mais tempo de triagem. Se o cliente envia arquivos soltos, sem organização, esse trabalho de separação precisa entrar na estimativa e no prazo combinado.',
      },
      {
        title: 'Render, exportação e máquina que precisa dar conta',
        text: 'Renderizar em alta, gerar versões verticais e conferir o arquivo final são etapas técnicas que seguram o computador e o seu tempo. Uma máquina mais lenta ou projetos cheios de efeitos aumentam essa espera. Computador potente, disco, nobreak e softwares de edição entram no custo fixo e ajudam a manter prazos previsíveis.',
      },
      {
        title: 'Rodadas de revisão e prazos apertados',
        text: 'No vídeo, mudar o tom da música ou trocar a ordem dos blocos pode desmontar toda a edição. Por isso, combine rodadas de revisão incluídas e trate alterações de conceito como nova etapa. Prazos muito curtos também pedem taxa ou prioridade, já que costumam exigir horas extras e deslocam outros projetos.',
      },
      {
        title: 'Por hora, por minuto final ou pacote mensal',
        text: 'Cobrar por hora protege projetos imprevisíveis e bruto desorganizado. Por minuto final só funciona quando o padrão de entrega é bem descrito e estável. Para clientes que publicam toda semana, pacotes mensais com número de vídeos, duração média, versões e limite de revisões tornam a receita previsível.',
      },
    ],
    pitfalls: [
      'Cobrar por minuto final sem saber quanto bruto será necessário assistir e tratar. Vídeos curtos com muitos takes podem dar mais trabalho que peças longas e simples.',
      'Aceitar revisões ilimitadas depois de fechar o valor. Cada nova versão de trilha, corte ou legenda consome horas e atrasa as outras entregas da fila.',
      'Ignorar o tempo de renderização e exportação na agenda. O computador pode ficar ocupado por horas, e um prazo apertado vira trabalho noturno sem cobrança extra.',
      'Receber arquivos corrompidos ou incompletos e continuar sem avisar. Regras claras de envio e de prazo de aprovação evitam atrasos e discussões sobre o resultado final.',
    ],
    example: {
      proLabore: 4500,
      fixedCosts: 700,
      fixedTaxes: 80,
      taxPercent: 6,
      variableCostPercent: 5,
      reservePercent: 10,
      billableHoursPerWeek: 26,
      workWeeksPerYear: 46,
      projectHours: 14,
      scopeBufferPercent: 15,
    },
    exampleNote:
      'Exemplo ilustrativo: os números não representam pesquisa salarial nem média de preços da profissão. Ajuste horas, volume de bruto, ferramentas, percentuais e regime à sua realidade e confirme impostos e obrigações com um contador.',
    faq: [
      {
        question: 'Quanto cobrar por hora como editor de vídeo freelancer?',
        answer:
          'Parta da sua hora mínima, não de um preço por vídeo que ignora o material bruto. No exemplo ilustrativo desta página, a hora fica em R$ 67,06. Um projeto de 14 horas chega a R$ 1.079,67 com a folga de escopo de 15%. Use o precificador com o seu pró-labore, seus custos e sua rotina.',
      },
      {
        question: 'Devo cobrar por minuto de vídeo ou por hora?',
        answer:
          'O minuto final é fácil de apresentar ao cliente, mas só faz sentido em entregas padronizadas, com duração de bruto estável e regras claras de revisão. Para projetos com muita variação, como documentários, treinamentos ou cortes de lives, a hora ou o projeto fechado protegem melhor o seu tempo.',
      },
      {
        question: 'O que incluir na proposta de edição?',
        answer:
          'Detalhe a duração e o formato das peças, o tipo de tratamento, legendas, trilha, número de versões e rodadas de revisão. Informe também prazo de entrega, formato dos arquivos finais e previsão de envio do bruto. O que não estiver descrito, como mudanças de roteiro, fica combinado à parte.',
      },
    ],
    updatedAt: '2026-12-20',
  },
  {
    slug: 'consultor',
    label: 'Consultor',
    title: 'Quanto cobrar como consultor freelancer? Hora, escopo e projeto',
    description:
      'Aprenda quanto cobrar como consultor freelancer: diagnóstico, reuniões, proposta de valor e entregas. Calcule sua hora e monte um orçamento claro.',
    h1: 'Quanto cobrar como consultor freelancer?',
    lead: 'Consultoria vende clareza: entender o problema, ouvir pessoas, cruzar informações e propor um caminho. O preço precisa refletir as horas de diagnóstico, as reuniões e a responsabilidade da recomendação, não só o relatório final.',
    icon: 'globe',
    introHtml:
      '<p>Em consultoria, o cliente muitas vezes contrata um resultado que ainda não sabe exatamente como alcançar. Por isso, entrevistas, leitura de documentos, análise de dados, reuniões de alinhamento e a construção da recomendação fazem parte do serviço. Um relatório final de poucas páginas pode resumir dias de investigação. Quando o orçamento olha só para a entrega visível, o diagnóstico fica parecendo trabalho gratuito.</p><p>Use o <a href="/precificador">precificador</a> para definir sua hora mínima com base nas horas que você consegue faturar e nos custos do negócio. Depois, organize a proposta em etapas: diagnóstico, recomendação e acompanhamento, cada uma com entregáveis e limite de reuniões. O <a href="/conteudo/como-calcular-preco-de-projeto">guia de preço de projeto</a> ajuda a estimar o esforço total, e o <strong>contrato</strong> pode deixar claro o que está incluído e o que vira hora adicional.</p>',
    factors: [
      {
        title: 'Diagnóstico antes de qualquer promessa',
        text: 'Entender o negócio do cliente exige conversas com diferentes pessoas, leitura de relatórios e checagem de dados. Esse mapeamento inicial costuma ser a parte mais longa e a mais valiosa da consultoria. Cobrar o diagnóstico como etapa separada, com perguntas e entregáveis definidos, protege você de investir horas antes de saber se o projeto faz sentido.',
      },
      {
        title: 'Proposta de valor: o que muda para o cliente',
        text: 'O preço de uma consultoria não depende só do tempo de execução, mas do impacto da decisão no negócio. Você não precisa inventar números de retorno; basta descrever o problema que será resolvido, as alternativas avaliadas e o que o cliente recebe. Explicitar a proposta de valor ajuda a justificar o investimento sem prometer o que não controla.',
      },
      {
        title: 'Reuniões, oficinas e horas de acompanhamento',
        text: 'Reuniões de alinhamento, apresentações para sócios, workshops e sessões de perguntas e respostas consomem agenda. Se elas não estiverem previstas, viram horas extras invisíveis. Combine a quantidade de encontros, a duração e se a gravação ou a ata ficam por sua conta. Acompanhamento após a entrega deve ter escopo e prazo próprios.',
      },
      {
        title: 'Projeto fechado, retainer mensal ou hora',
        text: 'Um projeto fechado funciona quando o diagnóstico já indicou o caminho e os entregáveis são claros. Para clientes que precisam de apoio contínuo, um retainer mensal com horas de reunião e disponibilidade definidas dá previsibilidade aos dois lados. A cobrança por hora é útil em conversas exploratórias ou demandas pontuais, desde que o tempo seja registrado.',
      },
    ],
    pitfalls: [
      'Vender a solução antes de investigar o problema. Sem diagnóstico, a consultoria vira opinião apressada e pode custar a confiança do cliente logo nas primeiras semanas.',
      'Participar de reuniões e trocar mensagens fora do escopo combinado sem cobrar. Esse acompanhamento informal reduz a margem e sobrecarrega a agenda com outros projetos.',
      'Prometer aumento de vendas ou economia garantida. Resultados dependem também da execução do cliente e de fatores externos; vender certeza excessiva cria expectativas difíceis de cumprir.',
      'Basear o preço só no relatório final. O valor está na análise, nas escolhas e na conversa com as pessoas, então apresente as etapas e o tempo envolvido na proposta.',
    ],
    example: {
      proLabore: 9000,
      fixedCosts: 700,
      fixedTaxes: 80,
      taxPercent: 6,
      variableCostPercent: 3,
      reservePercent: 15,
      billableHoursPerWeek: 16,
      workWeeksPerYear: 44,
      projectHours: 20,
      scopeBufferPercent: 15,
    },
    exampleNote:
      'Exemplo ilustrativo: os valores demonstram o cálculo e não constituem pesquisa salarial. Ajuste pró-labore, horas de diagnóstico e reunião, custos, percentuais e regime à sua realidade e valide impostos e obrigações com um contador.',
    faq: [
      {
        question: 'Quanto cobrar por hora como consultor freelancer?',
        answer:
          'A hora precisa cobrir o tempo de análise, reuniões, leitura de materiais e construção da recomendação, além de propostas e alinhamentos. No exemplo ilustrativo desta página, a hora calculada é de R$ 219,35. O total depende do seu pró-labore, custos e horas faturáveis reais; rode seus números no precificador antes de negociar.',
      },
      {
        question: 'Como detalhar o escopo de uma consultoria?',
        answer:
          'Separe o trabalho em fases: diagnóstico, recomendação e eventual acompanhamento. Para cada uma, liste entregáveis, número de reuniões, quem participa, prazo e o que não está incluído. No exemplo da página, um projeto de 20 horas chega a R$ 5.045,05 com a folga de escopo de 15%, mas o valor só faz sentido com o escopo descrito.',
      },
      {
        question: 'Posso cobrar mensalidade em vez de projeto fechado?',
        answer:
          'Pode, desde que o retainer descreva quantas horas de reunião ou acompanhamento estão incluídas, a frequência do contato e o prazo de resposta. Deixe claro o que é prioridade e o que vira demanda extra. Compare as horas mensais com sua hora mínima antes de fechar o valor.',
      },
    ],
    updatedAt: '2026-12-20',
  },
  {
    slug: 'tradutor',
    label: 'Tradutor',
    title: 'Quanto cobrar como tradutor freelancer? Palavra, hora ou projeto',
    description:
      'Descubra quanto cobrar como tradutor freelancer: preço por palavra, por hora, revisão, idiomas e prazos. Calcule sua hora mínima e monte o orçamento.',
    h1: 'Quanto cobrar como tradutor freelancer?',
    lead: 'Traduzir não é trocar palavra por palavra: envolve leitura, pesquisa de termos, revisão e adequação ao público. O preço justo começa por saber sua hora mínima e o tempo real de cada peça.',
    icon: 'signature',
    introHtml:
      '<p>Tradução parece uma conta simples de palavras, mas o trabalho começa antes de escrever a primeira linha: entender o contexto, pesquisar termos técnicos, consultar referências e decidir o tom. Depois vêm a revisão, a formatação e a conferência de prazo. Um contrato de dez páginas e uma legenda curta podem ter o mesmo número de palavras e exigir cuidados completamente diferentes.</p><p>Use o <a href="/precificador">precificador</a> para saber qual é a sua hora mínima e compare os modelos por palavra, por hora e por projeto. Para tabelas de preço, calcule primeiro quantas palavras você consegue traduzir e revisar em uma hora com qualidade. Ao fechar a proposta no <a href="/orcamento">gerador de orçamento</a>, descreva a combinação de <strong>idiomas</strong>, o prazo e o que está incluído, como revisão simples ou glossário.</p>',
    factors: [
      {
        title: 'Por palavra e por hora: como escolher o modelo',
        text: 'O preço por palavra é fácil de entender, mas só funciona quando o texto é padronizado, o par de idiomas é dominado e a pesquisa é limitada. Textos técnicos ou literários costumam consumir mais tempo por linha. Por hora, você se protege em materiais complexos ou com muitas dúvidas do cliente; por projeto fechado, precisa de uma estimativa conservadora.',
      },
      {
        title: 'Revisão, releitura e controle de qualidade',
        text: 'Toda tradução precisa de uma segunda leitura para conferir sentido, gramática, consistência de termos e formatação. Se terceiriza a revisão, esse custo é variável por projeto e deve entrar na conta. Se revisa você mesmo, o tempo também existe. Deixar claro se a revisão está inclusa evita que o cliente peça uma checagem longa depois de fechado o valor.',
      },
      {
        title: 'Idiomas, especialização e combinações menos comuns',
        text: 'Quanto mais distante do seu dia a dia for o tema ou o par de idiomas, mais pesquisa será necessária. Materiais muito específicos podem exigir glossários, consulta a falantes nativos ou a outros especialistas. Não trate todo idioma como equivalente; a fluência e a familiaridade com o assunto mudam o ritmo de trabalho e o preço mínimo viável.',
      },
      {
        title: 'Prazos, volume e taxas mínimas',
        text: 'Tradução é trabalho com prazo e volume. Pedidos urgentes, trechos muito curtos ou projetos com muitas idas e voltas podem exigir uma taxa mínima, porque o esforço de início e entrega é parecido com o de um projeto maior. Combine quantas rodadas de ajuste estão incluídas e o prazo de retorno para cada arquivo.',
      },
    ],
    pitfalls: [
      'Aceitar um preço fixo por palavra em textos técnicos e com muita pesquisa. Termos específicos, referências e ajustes de estilo podem dobrar o tempo previsto.',
      'Entregar a primeira versão como final sem revisão própria. Erros de concordância, termos inconsistentes e trechos truncados prejudicam a confiança e podem exigir refazer o trabalho.',
      'Não confirmar o par de idiomas e o formato do arquivo antes de orçar. Um PDF para editar ou uma planilha com centenas de células curtas exigem regras e cuidado próprios.',
      'Aceitar alterações de escopo depois de entregue, como traduzir novos trechos fora do prazo combinado. Trabalho adicional precisa de novo prazo e nova cobrança.',
    ],
    example: {
      proLabore: 4500,
      fixedCosts: 350,
      fixedTaxes: 80,
      taxPercent: 6,
      variableCostPercent: 3,
      reservePercent: 10,
      billableHoursPerWeek: 25,
      workWeeksPerYear: 47,
      projectHours: 18,
      scopeBufferPercent: 15,
    },
    exampleNote:
      'Exemplo ilustrativo: os valores não constituem pesquisa salarial e servem apenas para ilustrar o cálculo. Ajuste pró-labore, horas, custos e percentuais à sua rotina e confirme obrigações fiscais e tributárias do seu regime com um contador.',
    faq: [
      {
        question: 'Devo cobrar por palavra ou por hora como tradutor?',
        answer:
          'Para textos padronizados e com prazo claro, o preço por palavra é prático. Escreva, porém, uma regra para textos técnicos, jurídicos ou literários que exigem pesquisa e revisão, pois o modelo por hora ou por projeto costuma ser mais justo. No exemplo ilustrativo desta página, a hora calculada é de R$ 62,16.',
      },
      {
        question: 'Quanto cobrar por um projeto de tradução?',
        answer:
          'Estime as horas de leitura, pesquisa, tradução, revisão e formatação e multiplique pela sua hora mínima. No exemplo ilustrativo, um projeto de 18 horas chega a R$ 1.286,71 com a folga de escopo de 15%. Se o material for técnico ou tiver muitos termos repetidos, monte um glossário e ajuste o tempo.',
      },
      {
        question: 'Como tratar prazos apertados e revisões?',
        answer:
          'Combine o prazo de entrega por arquivo e a antecedência necessária para traduções urgentes. Deixe escrito quantas rodadas de revisão estão incluídas e o que conta como ajuste. Pedidos feitos depois da entrega, como novos trechos ou mudança de tom, devem ser orçados como serviço adicional.',
      },
    ],
    updatedAt: '2026-12-20',
  },
  {
    slug: 'arquiteto',
    label: 'Arquiteto',
    title: 'Quanto cobrar como arquiteto freelancer? Projeto, obra e etapas',
    description:
      'Veja quanto cobrar como arquiteto freelancer: projeto, maquete, acompanhamento de obra, ART/RRT e horas faturáveis. Calcule sua hora e faça o orçamento.',
    h1: 'Quanto cobrar como arquiteto freelancer?',
    lead: 'Um projeto de arquitetura raramente termina no desenho: há levantamento, estudo, compatibilização, detalhamento e acompanhamento. Veja como organizar etapas e horários antes de apresentar o valor.',
    icon: 'file-text',
    introHtml:
      '<p>O trabalho de arquitetura começa no levantamento do terreno ou do imóvel e segue por conversas com o cliente, estudo de layout, escolhas de materiais, detalhamento e compatibilização com outros projetos. Depois do desenho, ainda existem orçamentos, dúvidas de obra e visitas. Quando tudo isso é resumido em uma planta, o preço fica pequeno para o tempo real. Cada etapa tem entregas e responsabilidades próprias.</p><p>Use o <a href="/precificador">precificador</a> para calcular sua hora mínima e estime separadamente cada fase do trabalho, com folga para revisões. Depois, organize a proposta no <a href="/orcamento">gerador de orçamento</a>, deixando claro o que está incluído e o que depende de terceiros. O <strong>registro no conselho profissional</strong> e as responsabilidades técnicas variam conforme o tipo de projeto; consulte o conselho e um contador antes de assumir compromissos.</p>',
    factors: [
      {
        title: 'Etapas do projeto: do levantamento ao detalhamento',
        text: 'Visita ao local, medições, conversas de briefing, estudos de massa, layout, projeto legal, detalhamento e compatibilização consomem horas que dificilmente cabem em uma única etapa. Estimar cada fase separadamente ajuda a mostrar ao cliente o que está sendo contratado e evita que pedidos novos sejam confundidos com ajustes simples. Cada etapa deve ter prazo e entregas escritos.',
      },
      {
        title: 'ART/RRT, responsabilidade técnica e encargos',
        text: 'As exigências de registro e responsabilidade técnica dependem do tipo e do alcance de cada projeto. Confirme no conselho profissional da sua região quais documentos, taxas e anotações são necessários, sem ignorar custos e tempo de emissão. Não há valores legais fixos a copiar: inclua esses encargos conforme a sua situação e valide com um contador.',
      },
      {
        title: 'Maquetes, imagens e apresentações',
        text: 'Perspectivas, maquetes físicas ou digitais, plantas humanizadas e vídeos de apresentação aumentam o envolvimento do cliente, mas também o tempo de produção. Podem ser feitos por você ou terceirizados, e o custo precisa aparecer na proposta. Combine quantas imagens e revisões estão incluídas e quanto custa cada pedido extra antes de começar.',
      },
      {
        title: 'Acompanhamento de obra e horas de visita',
        text: 'Visitas à obra, reuniões com fornecedores, análise de orçamentos, esclarecimento de dúvidas e registro de alterações não são um extra automático do projeto. Se o cliente quiser acompanhamento, descreva a frequência das visitas, o tempo de deslocamento e o que está fora do combinado. Obra atrasada ou mudança de escopo pode ampliar essas horas.',
      },
    ],
    pitfalls: [
      'Fazer o projeto sem definir etapas e quantas visitas ou reuniões estão incluídas. O cliente passa a pedir mudanças e o arquiteto trabalha muito além do valor combinado.',
      'Ignorar custos de registro, treinamento, deslocamento e softwares de desenho. Esses gastos pesam todo mês e precisam estar na base do cálculo, não apenas no preço final.',
      'Assumir responsabilidade técnica sem verificar as exigências do conselho e do contrato. Obra exige documentação e atenção; não improvise valores ou obrigações legais sem orientação.',
      'Fazer alterações depois de aprovado o projeto sem cobrar ou registrar o impacto no prazo. Mudanças de layout, medidas ou materiais podem afetar o projeto legal e a obra.',
    ],
    example: {
      proLabore: 7000,
      fixedCosts: 1200,
      fixedTaxes: 80,
      taxPercent: 6,
      variableCostPercent: 6,
      reservePercent: 10,
      billableHoursPerWeek: 24,
      workWeeksPerYear: 46,
      projectHours: 30,
      scopeBufferPercent: 20,
    },
    exampleNote:
      'Exemplo ilustrativo: os valores servem para demonstrar o cálculo e não são pesquisa salarial. Ajuste pró-labore, custos, horas de projeto e obra, percentuais e regime à sua realidade, e confirme obrigações técnicas e fiscais com o conselho profissional e um contador.',
    faq: [
      {
        question: 'Quanto cobrar por um projeto de arquitetura?',
        answer:
          'Depende do tamanho, tipo de imóvel e das etapas contratadas. No exemplo ilustrativo desta página, a hora calculada fica em R$ 115,38 e um projeto de 30 horas chega a R$ 4.153,68 com a folga de escopo de 20%. Some deslocamento, visitas extras e aprovações de terceiros antes de fechar a proposta.',
      },
      {
        question: 'Acompanhamento de obra está incluído no projeto?',
        answer:
          'Só se estiver descrito na proposta. Visitas, reuniões com fornecedores e emissão de documentos técnicos consomem horas e devem ser combinadas à parte ou como pacote de acompanhamento. Se o cliente pedir uma visita fora da frequência prevista, cobre o tempo de deslocamento e o trabalho de registro.',
      },
      {
        question: 'Preciso emitir ART ou RRT em todos os trabalhos?',
        answer:
          'As regras variam conforme o escopo, o tipo de atividade e o conselho profissional da sua região. Não copie valores nem exigências de terceiros: confirme quais documentos e taxas se aplicam ao seu caso junto ao conselho e avalie o custo e o tempo de emissão antes de orçar.',
      },
    ],
    updatedAt: '2026-12-20',
  },
  {
    slug: 'professor-particular',
    label: 'Professor particular',
    title: 'Quanto cobrar como professor particular? Hora, pacote e aula',
    description:
      'Saiba quanto cobrar como professor particular: preparação de aulas, deslocamento, aulas online e pacotes mensais. Calcule sua hora e evite prejuízo com faltas.',
    h1: 'Quanto cobrar como professor particular?',
    lead: 'Dar aula é só parte do trabalho: preparar material, corrigir exercícios, deslocar-se ou montar a sala online também consome tempo. O preço da hora precisa considerar tudo isso e regras claras para faltas e remarcações.',
    icon: 'star',
    introHtml:
      '<p>O professor particular vende atenção individual, mas o trabalho começa antes da aula. Selecionar exercícios, revisar o conteúdo, preparar exemplos, adaptar material ao nível do aluno e corrigir tarefas consomem horas que não são só as da sessão. Muitas vezes, a mesma explicação precisa ser refeita de outro jeito depois que o aluno não entende. A aula seguinte já começa quando você anota o que precisa rever.</p><p>Use o <a href="/precificador">precificador</a> para encontrar sua hora mínima e inclua na conta a preparação, o deslocamento ou a montagem da sala online. Depois, monte os valores no <a href="/orcamento">gerador de orçamento</a> e deixe por escrito as regras de <strong>faltas e remarcações</strong>. Se o aluno preferir pacotes mensais, descreva quantas aulas estão incluídas e o que acontece quando uma delas é cancelada em cima da hora.</p>',
    factors: [
      {
        title: 'Preparação de aula e material que não aparece no horário',
        text: 'Selecionar exercícios, revisar listas, preparar slides e adaptar a aula ao ritmo do aluno ocupa tempo antes do encontro. Quanto mais personalizado o material, maior a preparação, e isso precisa estar embutido no preço da hora. Aulas com conteúdo novo ou alunos muito diferentes entre si podem exigir mais tempo de planejamento do que parece à primeira vista.',
      },
      {
        title: 'Deslocamento ou aula online: custos diferentes',
        text: 'A aula presencial envolve deslocamento, espera por trânsito e horários que podem ser interrompidos por imprevistos do aluno. Já a aula online pede internet estável, plataforma de videoconferência, computador, câmera e ambiente adequado. Os dois formatos têm custos de rotina, mas o presencial cobra deslocamento em dinheiro e tempo, então trate-os de modo diferente no cálculo.',
      },
      {
        title: 'Pacotes mensais, aulas avulsas e horários fixos',
        text: 'Cobrar por aula avulsa é simples, mas pode gerar semanas vazias e mudanças constantes de horário. Pacotes mensais com número de aulas e dia fixo facilitam o planejamento do aluno e do professor. Ainda assim, defina validade, política de troca de horário e valor para aulas extras, para que o pacote não vire crédito ilimitado.',
      },
      {
        title: 'Faltas, remarcações e tempo de agenda',
        text: 'O aluno que cancela em cima da hora ou não aparece deixa uma janela difícil de preencher. É razoável combinar aviso mínimo para remarcar sem custo e cobrar ou descontar conforme a regra escrita. Também vale definir quantas remarcações cabem no mês. Sem isso, a agenda vira uma colcha de retalhos.',
      },
    ],
    pitfalls: [
      'Cobrar só o tempo da aula e não incluir preparação, correção de exercícios e elaboração de provas ou simulados. Esse trabalho silencioso costuma consumir mais horas do que as sessões.',
      'Não combinar regras de faltas, atrasos e remarcações por escrito. O aluno pode cancelar várias vezes e o horário reservado fica difícil de vender para outra pessoa.',
      'Aceitar aulas em locais muito distantes sem cobrar deslocamento ou sem avaliar o tempo de ida e volta. O intervalo entre atendimentos pode desaparecer e reduzir as horas faturáveis do dia.',
      'Dar aulas sem material organizado e sem avaliar o progresso do aluno. Sem revisão e acompanhamento, o resultado cai e o professor tende a compensar com mais horas do que foi combinado.',
    ],
    example: {
      proLabore: 4000,
      fixedCosts: 300,
      fixedTaxes: 80,
      taxPercent: 6,
      variableCostPercent: 4,
      reservePercent: 10,
      billableHoursPerWeek: 22,
      workWeeksPerYear: 46,
      projectHours: 10,
      scopeBufferPercent: 10,
    },
    exampleNote:
      'Exemplo ilustrativo: os números servem apenas para mostrar o cálculo e não são pesquisa salarial. Ajuste pró-labore, preparação, deslocamento, tempo de aula, percentuais e regime à sua realidade e confirme obrigações fiscais e tributárias com um contador.',
    faq: [
      {
        question: 'Quanto cobrar por hora de aula particular?',
        answer:
          'Calcule sua hora mínima considerando também a preparação e a correção fora do encontro. No exemplo ilustrativo desta página, a hora calculada é de R$ 64,92 e um pacote de 10 horas fica em R$ 714,12 com a folga de escopo de 10%. Ajuste o valor à sua realidade e ao formato presencial ou online.',
      },
      {
        question: 'Como montar um pacote mensal de aulas?',
        answer:
          'Defina quantas aulas por semana estão incluídas, a duração de cada uma, o dia e o horário fixos e a validade do pacote. Também escreva as regras de falta e remarcação. Some as horas de aula com a preparação proporcional e compare o total com a sua hora mínima antes de anunciar o valor.',
      },
      {
        question: 'Posso cobrar por aula ou só por pacote fechado?',
        answer:
          'Você pode oferecer aula avulsa para quem quer testar o formato ou tem demanda pontual, com valor por hora que compense o deslocamento e a preparação. Pacotes mensais ajudam a prever a agenda e costumam ser mais atraentes para o aluno, desde que as regras de uso estejam claras.',
      },
    ],
    updatedAt: '2026-12-20',
  },
  {
    slug: 'ilustrador',
    label: 'Ilustrador',
    title: 'Quanto cobrar como ilustrador freelancer? Uso, licença e hora',
    description:
      'Aprenda quanto cobrar como ilustrador freelancer: horas de esboço, arte final, revisões, licenciamento e direitos de uso. Calcule seu preço e faça orçamento.',
    h1: 'Quanto cobrar como ilustrador freelancer?',
    lead: 'Uma ilustração pode parecer só um desenho, mas envolve pesquisa, rascunhos, arte final e discussão de direitos de uso. Veja como separar o preço da criação do preço da licença.',
    icon: 'sparkles',
    introHtml:
      '<p>O desenho pronto é só a ponta de um processo que inclui ler o briefing, pesquisar referências, testar composições, revisar esboços e finalizar cor, textura e acabamento. Além disso, a ilustração quase sempre é usada por alguém: um livro, uma campanha, um produto ou um perfil nas redes. O uso licenciado é parte do valor e não deve ficar escondido no preço da arte.</p><p>Use o <a href="/precificador">precificador</a> para descobrir sua hora mínima e estime quantas horas cada etapa deve consumir. Antes de fechar, defina no <a href="/contrato">contrato</a> onde a imagem será usada, por quanto tempo, em quais formatos e se há exclusividade. Se o cliente pedir uma <strong>nova rodada de esboços</strong> ou usos não previstos, trate como adicional e apresente o impacto no prazo e no valor.</p>',
    factors: [
      {
        title: 'Esboços, rodadas e o custo de recomeçar',
        text: 'Um briefing pode aceitar vários caminhos visuais. Combine quantas propostas iniciais e rodadas de ajuste estão incluídas e o que conta como revisão: ajustar valor de cor e contorno é diferente de redesenhar a cena. Depois do limite, cada nova direção deve ser cobrada como etapa extra. Escrever essa regra evita que o entusiasmo do cliente consuma a sua margem.',
      },
      {
        title: 'Licenciamento e direitos de uso da imagem',
        text: 'O preço para usar uma ilustração em um post é diferente do preço para usá-la em uma campanha, produto ou livro. Defina onde, por quanto tempo e em quais mídias a arte pode aparecer. Direitos de uso exclusivo ou cessão total de direitos tendem a valer mais e restringem o seu portfólio, então negocie isso à parte.',
      },
      {
        title: 'Arte final, arquivos e formato de entrega',
        text: 'Finalizar uma ilustração envolve vetorização quando necessário, ajuste de traço, cor, textura, exportação em diferentes resoluções e organização de arquivos. Se a produção for feita em técnica tradicional, digitalização, tratamento e opções de impressão também ocupam tempo. Descreva os formatos incluídos e cobre separadamente versões ou adaptações não previstas.',
      },
      {
        title: 'Hora, projeto ou preço por uso?',
        text: 'O projeto fechado funciona quando o escopo, o prazo e o uso da arte estão claros. A cobrança por hora ajuda em trabalhos exploratórios, ajustes contínuos ou parcerias de longo prazo. Já o preço por licença ou por uso faz sentido quando a imagem será explorada comercialmente. Escolha o formato conforme o que apurou do cliente e da peça.',
      },
    ],
    pitfalls: [
      'Fechar preço antes de perguntar para que serve e onde a ilustração será usada. Licença de campanha ou produto vale diferente de post em rede social.',
      'Aceitar refazer a arte várias vezes sem cobrar. Rodadas ilimitadas de esboço transformam uma peça lucrativa em um projeto que parece não ter fim.',
      'Entregar arquivos abertos ou em alta resolução sem combinar licença. O cliente pode distribuir a arte a terceiros ou usá-la em campanhas que você não previu.',
      'Esquecer de reservar tempo para pesquisa visual, imprevistos e organização dos arquivos. A arte final costuma exigir mais horas do que o rascunho sugere.',
    ],
    example: {
      proLabore: 4500,
      fixedCosts: 700,
      fixedTaxes: 80,
      taxPercent: 6,
      variableCostPercent: 4,
      reservePercent: 10,
      billableHoursPerWeek: 24,
      workWeeksPerYear: 46,
      projectHours: 20,
      scopeBufferPercent: 20,
    },
    exampleNote:
      'Exemplo ilustrativo: os valores servem apenas para mostrar o cálculo e não representam pesquisa salarial. Ajuste pró-labore, materiais, horas de esboço e finalização, percentuais e regime à sua realidade e confirme impostos e obrigações com um contador.',
    faq: [
      {
        question: 'Quanto cobrar por uma ilustração?',
        answer:
          'Some as horas de briefing, pesquisa, esboços, arte final e rodadas de revisão, multiplique pela sua hora mínima e verifique a folga de escopo. No exemplo ilustrativo desta página, a hora calculada é de R$ 71,74 e um projeto de 20 horas chega a R$ 1.721,76. O licenciamento para campanhas e usos comerciais entra à parte.',
      },
      {
        question: 'Como precificar direitos de uso?',
        answer:
          'Veja o tipo de uso, a abrangência, o tempo e a exclusividade. Uma imagem usada em um post pode ter um valor adicional; em embalagem, campanha ou livro, o retorno tende a justificar mais. Deixe escrito o que está licenciado e o que exigiria nova negociação, principalmente se o cliente quiser exclusividade.',
      },
      {
        question: 'Quantas rodadas de esboço devo incluir?',
        answer:
          'Não existe regra universal. Você pode incluir uma ou duas propostas iniciais e algumas rodadas de ajuste, descrevendo o que cada uma cobre. Mudanças de conceito ou de cena são uma nova etapa, com prazo e valor próprios. Na proposta, essa regra deve estar simples e visível.',
      },
    ],
    updatedAt: '2026-12-20',
  },
  {
    slug: 'assistente-virtual',
    label: 'Assistente virtual',
    title: 'Quanto cobrar como assistente virtual? Pacotes de horas e rotina',
    description:
      'Veja quanto cobrar como assistente virtual freelancer: pacotes de horas, escopo de tarefas, fuso, disponibilidade e custos. Calcule a hora e faça o orçamento.',
    h1: 'Quanto cobrar como assistente virtual freelancer?',
    lead: 'Assistente virtual vende organização e disponibilidade, não só uma lista de tarefas. O preço precisa cobrir as horas contratadas, o tempo de troca de contexto e os limites de horário e escopo.',
    icon: 'monitor',
    introHtml:
      '<p>O trabalho de assistente virtual reúne tarefas muito diferentes: responder e-mails, agendar compromissos, organizar arquivos, atualizar planilhas, atender clientes e resolver pequenas urgências. A variedade é parte do atrativo para quem contrata, mas cobra um preço de quem executa: trocar de assunto várias vezes cansa e reduz o ritmo. Além disso, ficar disponível em um horário também é uma forma de trabalho, mesmo quando não há demanda naquele instante. Se o preço for calculado apenas pelas tarefas visíveis, o pacote pode ficar apertado.</p><p>Use o <a href="/precificador">precificador</a> para descobrir sua hora mínima e defina pacotes de horas semanais ou mensais com tarefas descritas. O <a href="/orcamento">gerador de orçamento</a> ajuda a apresentar o valor e o escopo de forma clara. Combine também o fuso horário quando o cliente estiver em outra região, a disponibilidade para urgências e o prazo de resposta. O que passar do pacote deve ser combinado antes de virar <strong>hora extra</strong>.</p>',
    factors: [
      {
        title: 'Pacotes de horas: disponibilidade não é o mesmo que execução',
        text: 'Um pacote de 20 horas por mês, por exemplo, precisa diferenciar o tempo executando tarefas do tempo à disposição do cliente. Se ele só paga pelas horas trabalhadas, isso deve estar claro; se exige janela de atendimento, o valor precisa considerar a disponibilidade. Registre as horas com um cronômetro ou relatório simples para evitar dúvidas.',
      },
      {
        title: 'Escopo de tarefas e o que não está incluído',
        text: 'Listas de tarefas podem crescer quando o cliente descobre que você também sabe editar, integrar ou resolver problemas. Descreva o tipo de atividade, os canais de atendimento, o prazo de resposta e o volume aproximado. Deixe fora do escopo o que não estiver listado, como vendas, criação de site ou decisões financeiras, e combine como demandas novas serão orçadas.',
      },
      {
        title: 'Fuso horário e disponibilidade para urgências',
        text: 'Atender cliente de outra região ou país exige atenção ao fuso, aos feriados e aos horários em que ele costuma enviar mensagens. Se houver atendimento fora do horário combinado, isso precisa de regra e cobrança próprias. Deixe claro o horário de resposta e o canal oficial para pedidos urgentes, para que a disponibilidade não vire plantão 24 horas.',
      },
      {
        title: 'Por hora, pacote mensal ou tarefa avulsa',
        text: 'O pacote mensal com certo número de horas é o formato mais previsível, mas precisa de limites para horas extras. Tarefas avulsas, como montar uma planilha ou organizar uma pasta, podem ter preço fechado quando o escopo é nítido. A cobrança por hora fica melhor para demandas irregulares. Em qualquer modelo, inclua ferramentas, eventuais deslocamentos e custos fixos no cálculo.',
      },
    ],
    pitfalls: [
      'Aceitar um pacote fechado sem limite de horas e sem lista de tarefas. O cliente começa com e-mails e depois passa a pedir criação, suporte e até vendas no mesmo valor.',
      'Responder mensagens a qualquer hora porque o cliente manda no fim de semana. A disponibilidade sem regra vira sobrecarga e pode abalar o limite entre trabalho e descanso.',
      'Não registrar o tempo gasto em cada tarefa. Sem anotação fica difícil saber se o pacote se pagou, negociar reajuste ou justificar horas extras com tranquilidade.',
      'Misturar assuntos pessoais do cliente com pagamentos do seu serviço. Use controles separados e deixe claro o que é reembolso de despesas e o que é o seu pagamento.',
    ],
    example: {
      proLabore: 3500,
      fixedCosts: 450,
      fixedTaxes: 80,
      taxPercent: 6,
      variableCostPercent: 3,
      reservePercent: 10,
      billableHoursPerWeek: 30,
      workWeeksPerYear: 47,
      projectHours: 20,
      scopeBufferPercent: 15,
    },
    exampleNote:
      'Exemplo ilustrativo: os valores servem apenas para demonstrar o cálculo e não são pesquisa salarial. Ajuste pró-labore, ferramentas, horas faturáveis, percentuais e regime à sua realidade e confirme impostos e obrigações com um contador.',
    faq: [
      {
        question: 'Quanto cobrar como assistente virtual por mês?',
        answer:
          'Depende do pacote de horas, das tarefas e da disponibilidade exigida. No exemplo ilustrativo desta página, a hora calculada é de R$ 42,34 e um pacote de 20 horas fica em R$ 973,82 com a folga de escopo de 15%. Some horas extras e despesas reembolsáveis à parte, sempre com registro.',
      },
      {
        question: 'Quantas horas incluir em um pacote mensal?',
        answer:
          'Comece pelo que o cliente precisa por semana e pelo que você realmente consegue entregar sem comprometer outros contratos. Descreva o pacote em horas e tarefas previstas, crie uma regra para extras e combine um relatório simples de uso. Se as horas estourarem com frequência, revise o valor ou migre para um pacote maior.',
      },
      {
        question: 'Como cobrar tarefas fora do pacote?',
        answer:
          'Deixe claro o que é considerado pacote e fique combinado que demandas novas recebem orçamento antes. Para tarefas recorrentes que não estavam na lista, proponha um ajuste no contrato; para pedidos pontuais, cobre por hora ou por serviço fechado. Registre tudo por escrito para não haver dúvida.',
      },
    ],
    updatedAt: '2026-12-20',
  },
];
