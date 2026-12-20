import type { ExtraArticle } from './articles-extra';

/**
 * Artigos-pilar escritos pela equipe do Freela Clara.
 * O conteúdo é autoral e os valores usados em exemplos são ilustrativos.
 */
export const coreArticles: ExtraArticle[] = [
  {
    slug: 'quanto-cobrar-por-hora-freelancer',
    title: 'Quanto cobrar por hora como freelancer? Guia prático com cálculo',
    description:
      'Aprenda a calcular quanto cobrar por hora como freelancer: pró-labore, custos, impostos, horas faturáveis e reserva. Com exemplo completo e calculadora grátis.',
    h1: 'Quanto cobrar por hora como freelancer? Pare de chutar e faça a conta.',
    kicker: 'Precificação',
    lead:
      'O preço da sua hora não sai de uma tabela de mercado. Sai do que você precisa receber, dos seus custos, dos impostos e das horas que você realmente consegue vender.',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    readingMinutes: 9,
    sections: [
      {
        id: 'por-que-calcular-a-hora',
        heading: 'Por que calcular a hora se você cobra por projeto?',
        html: `
          <p>Muita gente que trabalha por projeto acha que não precisa saber o valor da própria hora. O cliente não vê o relógio, afinal. Só que o preço fechado de um projeto precisa vir de algum lugar — e, quando não vem de uma conta, vem do chute, do “quanto o concorrente cobra” ou do medo de perder o cliente.</p>
          <p>A hora calculada é a sua <strong>referência interna</strong>. É ela que permite responder com segurança a perguntas como: “esse projeto de R$ 3.000 vale a pena?”, “quantas horas eu tenho para entregar isso sem prejuízo?” e “até quanto eu posso negociar?”. O cliente continua comprando um resultado; você só para de descobrir no meio do caminho que ele custou caro demais.</p>
          <p>Ela também serve para quem cobra mensalidade. Se um contrato de social media ou de manutenção consome 40 horas por mês e você recebe R$ 2.000, sua hora real é R$ 50 — mesmo que a proposta não fale em horas.</p>
        `,
      },
      {
        id: 'formula',
        heading: 'A fórmula da sua hora em 5 passos',
        html: `
          <p>A lógica é simples: primeiro descubra de quanto você precisa por mês; depois, divida pelas horas que você consegue vender. O detalhe que muda tudo é <strong>cobrir os custos e os impostos antes de dividir</strong>.</p>
          <ol>
            <li><strong>Some suas necessidades mensais:</strong> pró-labore desejado + custos fixos do negócio + obrigações fixas (como o DAS do MEI).</li>
            <li><strong>Desconte os percentuais que saem do faturamento:</strong> impostos sobre a receita, custos variáveis por projeto e reserva de lucro/crescimento. Some os três e subtraia de 100%.</li>
            <li><strong>Divida as necessidades pelo que sobra:</strong> esse é o faturamento mensal necessário. Ex.: R$ 5.680 ÷ 0,79 = R$ 7.189,87.</li>
            <li><strong>Calcule suas horas faturáveis por mês:</strong> horas faturáveis por semana × semanas trabalhadas no ano ÷ 12. Ex.: 25 × 46 ÷ 12 = 95,83 h.</li>
            <li><strong>Divida o faturamento pelas horas:</strong> R$ 7.189,87 ÷ 95,83 = <strong>R$ 75,02 por hora</strong>.</li>
          </ol>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Premissa do exemplo</th><th>Valor</th></tr></thead>
              <tbody>
                <tr><td>Pró-labore desejado</td><td>R$ 5.000,00</td></tr>
                <tr><td>Custos fixos do negócio</td><td>R$ 600,00</td></tr>
                <tr><td>Obrigações fixas (ex.: DAS)</td><td>R$ 80,00</td></tr>
                <tr><td>Impostos sobre o faturamento</td><td>6%</td></tr>
                <tr><td>Custos variáveis por projeto</td><td>5%</td></tr>
                <tr><td>Reserva de lucro/crescimento</td><td>10%</td></tr>
                <tr><td>Horas faturáveis por semana</td><td>25 h</td></tr>
                <tr><td>Semanas trabalhadas por ano</td><td>46</td></tr>
              </tbody>
            </table>
          </div>
          <p>Com essas premissas, o faturamento mensal necessário é <strong>R$ 7.189,87</strong> e a hora de referência é <strong>R$ 75,02</strong>. Para um projeto de 20 horas, o preço mínimo fica em R$ 1.500,40; com uma folga de 15% para escopo e imprevistos, o preço sugerido sobe para R$ 1.725,46. Você pode refazer essa conta com os seus números na <a href="/precificador">calculadora de preço</a>.</p>
          <div class="callout"><strong>Exemplo ilustrativo</strong><p>Os percentuais acima são um ponto de partida, não uma recomendação tributária. Impostos e obrigações mudam conforme o regime, a atividade e o município — confirme com um contador.</p></div>
        `,
      },
      {
        id: 'horas-faturaveis',
        heading: 'O erro que mais destrói o preço: horas faturáveis otimistas',
        html: `
          <p>O erro mais comum de quem está começando é dividir a renda desejada por 160 ou 176 horas mensais. Isso suporia que você vende <em>todas</em> as horas úteis do mês. Na vida real, parte do seu tempo vai para propostas, reuniões, e-mails, orçamentos, estudos, administração, cobranças e dias sem projeto.</p>
          <p>Se você usar 40 horas semanais na conta, mas só consegue vender 20, o cálculo vai sugerir uma hora pela metade do que você precisa. O resultado é trabalhar o mês inteiro e não fechar a conta. Por isso, o campo “horas faturáveis” deve considerar apenas o tempo que realmente é vendido e entregue ao cliente.</p>
          <p>Um bom ponto de partida para quem está começando é entre 20 e 25 horas faturáveis por semana, mesmo trabalhando mais do que isso. Com o tempo, você mede quanto vendeu de fato nos últimos três meses e ajusta o número. Se a conta apertar, as saídas são aumentar o preço, reduzir custos, vender mais horas ou aumentar a produtividade — não fingir que o mês tem 200 horas.</p>
        `,
      },
      {
        id: 'pro-labore',
        heading: 'Quanto colocar de pró-labore?',
        html: `
          <p>Pró-labore é o valor que você retira do negócio pelo seu trabalho. Ele não é “o que sobra no fim do mês”: é uma <strong>despesa planejada</strong> do negócio, assim como o software que você assina. Na calculadora, ele entra junto com os custos fixos e as obrigações para formar o faturamento necessário.</p>
          <p>Colocar um pró-labore baixo só para o preço ficar bonito é uma armadilha. Você pode até fechar mais projetos, mas estará financiando o cliente com o seu próprio dinheiro. O pró-labore precisa considerar o seu custo de vida real, a sua reserva pessoal e os impostos que incidem sobre a sua renda.</p>
          <p>Se você está começando e ainda não tem clientes suficientes, é aceitável definir um pró-labore inicial menor por um período combinado — por exemplo, os próximos três meses — e revisar depois. O que não pode é transformar exceção em regra e nunca voltar ao número.</p>
        `,
      },
      {
        id: 'regime',
        heading: 'MEI, Simples Nacional ou PJ: o que muda no cálculo',
        html: `
          <p>O regime muda a forma de entrar com os tributos, mas não muda a lógica de cobrir custos. No <strong>MEI</strong>, o DAS costuma ser um valor fixo mensal: coloque-o em “obrigações fixas” e deixe os impostos percentuais em 0%, lembrando que o MEI também tem limites de faturamento e regras próprias de atividade.</p>
          <p>No <strong>Simples Nacional</strong>, o tributo costuma ser um percentual sobre a receita, que varia conforme o anexo e a atividade. Esse percentual entra em “impostos sobre o faturamento”. Já taxas de cartão, plataformas e antecipação de recebíveis funcionam melhor como custos variáveis, porque crescem junto com o faturamento.</p>
          <p>Se você atua como <strong>pessoa física</strong> ou em outro modelo de PJ, os tributos e obrigações também precisam entrar na conta — e a apuração costuma ser mais complexa. Em qualquer caso, o cálculo do Freela Clara é uma referência de precificação, não uma apuração fiscal. Valide os percentuais com a sua contabilidade.</p>
        `,
      },
      {
        id: 'reajuste',
        heading: 'Quando e quanto reajustar o preço da hora',
        html: `
          <p>Não existe uma data mágica, mas alguns sinais indicam que a hora precisa ser recalculada: seus custos fixos aumentaram, você passou a vender menos horas do que imaginava, o pró-labore desejado mudou, a reserva está sempre no zero ou o mercado passou a demandar mais do seu trabalho.</p>
          <p>Uma boa rotina é revisar a conta a cada seis meses e sempre que ocorrer uma mudança relevante — aumento de software, contratação de ajuda, novo imposto, mudança de regime. O reajuste novo vale imediatamente para propostas novas; para contratos em andamento, vale o que estiver combinado (data de reajuste, aviso prévio, índice).</p>
          <p>Evite reajustar só pela inflação. Se a sua produtividade ou o seu posicionamento mudaram, a hora de referência pode subir mais — ou, em um momento de ociosidade, você pode optar por manter o preço e oferecer um escopo menor, em vez de dar desconto no mesmo escopo.</p>
        `,
      },
      {
        id: 'negociacao',
        heading: 'Como usar a hora na negociação',
        html: `
          <p>Quando o cliente diz que o preço está alto, é tentador baixar. Antes disso, lembre-se de que você tem dois números: o <strong>preço mínimo</strong> (que cobre custos, impostos, reserva e o seu pró-labore) e o <strong>preço sugerido</strong> (com folga para escopo). Negociar é escolher entre esses dois e o que está incluído — não é doar trabalho.</p>
          <p>Uma forma prática de negociar é oferecer caminhos com escopos diferentes. Em vez de “R$ 2.000, mas faço por R$ 1.500”, apresente “essencial, com uma página e uma rodada de ajustes, por R$ 1.500” e “completo, com cinco páginas e duas rodadas, por R$ 2.000”. O cliente escolhe o que cabe no bolso e você mantém a sua hora.</p>
          <p>Se o desconto for inevitável, peça algo em troca: pagamento à vista, prazo mais confiável, depoimento, indicação ou redução de escopo. E registre tudo na proposta — o que ficou de fora é tão importante quanto o que entrou. O <a href="/orcamento">gerador de orçamento</a> já organiza esses blocos para você.</p>
        `,
      },
      {
        id: 'erros',
        heading: 'Sete erros que fazem freelancers cobrarem pouco',
        html: `
          <ul>
            <li><strong>Copiar o preço de um colega</strong> sem saber quais custos, horas e pró-labore estão por trás dele.</li>
            <li><strong>Dividir a renda desejada por 160 ou 176 horas</strong>, como se todas as horas úteis fossem vendidas.</li>
            <li><strong>Esquecer impostos, taxas e ferramentas</strong> — ou tratá-los como um detalhe do fim do mês.</li>
            <li><strong>Confundir pró-labore com lucro</strong> e gastar tudo o que entra como se fosse renda pessoal.</li>
            <li><strong>Aceitar revisões ilimitadas</strong> e projetos sem escopo definido, que viram horas não cobradas.</li>
            <li><strong>Não formar reserva</strong>, o que obriga a aceitar qualquer projeto em meses fracos.</li>
            <li><strong>Nunca revisar a conta</strong>, mesmo quando custos, impostos ou horas faturáveis mudam.</li>
          </ul>
          <p>Se você corrigir só metade desses pontos, já estará à frente da maioria. Se quiser um retrato completo das suas premissas para guardar e consultar, o <a href="/pro">Freela Clara Pro</a> gera um relatório de precificação em PDF com a composição do seu faturamento.</p>
        `,
      },
    ],
    faq: [
      {
        question: 'Qual é o valor da hora de um freelancer no Brasil?',
        answer:
          'Não existe um valor único: depende da profissão, da especialidade, da experiência, dos custos, do regime tributário e das horas que cada pessoa consegue vender. Em vez de copiar uma média, calcule a sua hora a partir do pró-labore desejado, dos custos, dos impostos e das horas faturáveis.',
      },
      {
        question: 'Devo cobrar por hora ou por projeto?',
        answer:
          'Você pode usar a hora como referência interna e apresentar o preço fechado por projeto ao cliente. O projeto dá previsibilidade a quem compra e permite incluir uma folga para escopo e imprevistos. Para trabalhos muito imprevisíveis, cobrar por hora ou por etapa aprovada reduz o seu risco.',
      },
      {
        question: 'Quantas horas faturáveis por semana devo considerar?',
        answer:
          'Depende da sua rotina, mas 20 a 25 horas é um ponto de partida comum para quem está começando, porque propostas, reuniões, estudos e administração não são faturáveis. O ideal é medir as últimas semanas e revisar a conta com o número real.',
      },
      {
        question: 'Meu pró-labore deve ser igual ao meu salário anterior?',
        answer:
          'Não necessariamente. Considere o custo de vida, os impostos pessoais, a reserva e o que o negócio consegue sustentar. O importante é que o pró-labore seja planejado e apareça na conta de precificação, em vez de ser o que sobrar no fim do mês.',
      },
      {
        question: 'A calculadora do Freela Clara serve para MEI?',
        answer:
          'Sim. No MEI, o DAS costuma ser uma obrigação fixa mensal: informe o valor em obrigações fixas e deixe os impostos percentuais em 0%. Ajuste os demais campos à sua realidade e confirme os tributos e limites com um contador.',
      },
    ],
    relatedSlugs: ['como-calcular-preco-de-projeto', 'como-organizar-financas-de-freelancer', 'modelo-de-orcamento-para-freelancers'],
  },
  {
    slug: 'como-calcular-preco-de-projeto',
    title: 'Como calcular o preço de um projeto de freelancer em 6 passos',
    description:
      'Passo a passo para precificar projetos de freelancer: horas estimadas, taxa da hora, folga para escopo, escopo claro, opções de plano e negociação. Com exemplo prático.',
    h1: 'Como calcular o preço de um projeto (sem trabalhar de graça no final)',
    kicker: 'Preço de projeto',
    lead:
      'Preço fechado não é chute. É horas estimadas, taxa da sua hora, folga para escopo e uma conversa honesta sobre o que está — e o que não está — incluído.',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    readingMinutes: 8,
    sections: [
      {
        id: 'hora-ou-projeto',
        heading: 'Hora ou projeto: qual usar?',
        html: `
          <p>O cliente quase nunca quer comprar horas. Ele quer um site publicado, uma campanha no ar, um texto que venda ou um sistema funcionando. Por isso, apresentar o preço fechado por projeto costuma ser mais atraente do que dizer “minha hora custa R$ 75”. O risco, porém, muda de lado: no preço fechado, quem absorve estouro de prazo e pedidos extras é você.</p>
          <p>A saída não é abandonar a hora, e sim usá-la como <strong>base de cálculo interna</strong>. Você estima quantas horas o projeto vai consumir, multiplica pela sua hora de referência, adiciona uma folga para imprevistos e transforma isso em um preço comercial. O cliente vê um valor único; você vê a conta que o sustenta.</p>
          <p>Para projetos muito imprecisos — por exemplo, quando o escopo ainda depende de descobertas —, uma boa prática é cobrar uma etapa inicial de diagnóstico ou trabalhar por fases aprovadas. Assim ninguém fica refém de uma estimativa feita no escuro.</p>
        `,
      },
      {
        id: 'passo-a-passo',
        heading: 'O cálculo em 6 passos (com exemplo)',
        html: `
          <p>Vamos usar como exemplo um projeto de 20 horas e uma hora de referência de <strong>R$ 75,02</strong>, calculada a partir das premissas do nosso <a href="/conteudo/quanto-cobrar-por-hora-freelancer">guia sobre quanto cobrar por hora</a>. Os números são ilustrativos.</p>
          <ol>
            <li><strong>Liste as etapas e estime as horas.</strong> Não pense só na execução: briefing, pesquisa, reuniões, revisões, entrega e administração também consomem tempo.</li>
            <li><strong>Multiplique as horas pela hora de referência.</strong> 20 h × R$ 75,02 = R$ 1.500,40. Esse é o preço mínimo do projeto.</li>
            <li><strong>Adicione a folga de escopo.</strong> Com 15%, o preço sugerido fica em R$ 1.725,46. A folga protege você de retrabalho, idas e vindas e pequenos pedidos extras.</li>
            <li><strong>Some custos que passam pelo projeto.</strong> Licenças, hospedagem, banco de imagens, deslocamento ou freelancers parceiros devem entrar à parte, de preferência com o valor discriminado.</li>
            <li><strong>Arredonde para um preço comercial.</strong> R$ 1.725,46 pode virar R$ 1.750 ou R$ 1.800. O arredondamento é uma decisão de posicionamento, não uma nova conta.</li>
            <li><strong>Defina as condições de pagamento e a validade.</strong> Entrada, parcelas, marcos de entrega e prazo da proposta evitam surpresa dos dois lados.</li>
          </ol>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Etapa do projeto</th><th>Horas estimadas</th></tr></thead>
              <tbody>
                <tr><td>Briefing, pesquisa e planejamento</td><td>2 h</td></tr>
                <tr><td>Execução principal</td><td>10 h</td></tr>
                <tr><td>Revisões incluídas</td><td>4 h</td></tr>
                <tr><td>Entrega, publicação e treinamento</td><td>2 h</td></tr>
                <tr><td>Gestão do projeto e comunicação</td><td>2 h</td></tr>
                <tr><td><strong>Total</strong></td><td><strong>20 h</strong></td></tr>
              </tbody>
            </table>
          </div>
          <p>Você pode fazer essa conta direto na <a href="/precificador">calculadora de preço do Freela Clara</a>, mudando as horas do projeto e a folga de escopo conforme cada proposta.</p>
        `,
      },
      {
        id: 'escopo',
        heading: 'O que entra e o que não entra no escopo',
        html: `
          <p>Boa parte do prejuízo em projetos de freelancer não vem de erro de multiplicação, mas de <strong>escopo mal definido</strong>. Se a proposta diz apenas “criação de site”, cada nova página, ajuste ou integração vira uma discussão. O escopo precisa responder, por escrito, a quatro perguntas:</p>
          <ul>
            <li><strong>O que será entregue?</strong> Liste os entregáveis concretos: arquivos, páginas, peças, funcionalidades, formatos.</li>
            <li><strong>Quantas revisões estão incluídas?</strong> Defina o número de rodadas e o que conta como uma rodada.</li>
            <li><strong>De quem depende o andamento?</strong> Deixe claro o que o cliente precisa fornecer e em quanto tempo, e o que acontece se isso atrasar.</li>
            <li><strong>O que está fora?</strong> Hospedagem, domínio, produção de fotos, textos, licenças, novas funcionalidades e suporte além do combinado são exemplos comuns de exclusão.</li>
          </ul>
          <p>Quando surgir um pedido que não estava na proposta, não é necessário dizer “não” de forma seca. Experimente: <em>“Isso é uma ótima adição e fica fora do escopo atual. Consigo incluir nesta etapa por mais R$ X e Y dias, ou deixamos para uma próxima fase. Como prefere seguir?”</em> Você mantém a parceria e o preço.</p>
        `,
      },
      {
        id: 'risco',
        heading: 'Projetos com mais incerteza pedem mais folga',
        html: `
          <p>A folga de escopo não é um “extra escondido”; é o reconhecimento de que nenhum projeto sai exatamente como planejado. Projetos com muitos envolvidos, aprovações em camadas, tecnologias novas ou dependência de materiais que você não controla tendem a consumir mais horas.</p>
          <p>Como referência, projetos simples e bem definidos podem usar uma folga menor, entre 10% e 15%. Projetos com escopo aberto, muitos decisores ou integrações desconhecidas pedem 20% ou mais. Se o cliente não aceitar a folga, o caminho é reduzir o escopo até caber no valor — não simplesmente cortar a proteção.</p>
          <p>Também vale registrar as premissas da estimativa na proposta: “considera até 5 páginas”, “considera uma única rodada de comentários consolidados por etapa”. Se a premissa cair, o preço ou o prazo são revistos.</p>
        `,
      },
      {
        id: 'apresentacao',
        heading: 'Como apresentar o preço sem pedir desculpa',
        html: `
          <p>Depois de calcular, a forma de apresentar faz diferença. Em vez de um número solto, mostre o valor total e o que ele inclui. Se fizer sentido, ofereça três opções com escopos diferentes — não três descontos para o mesmo trabalho.</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Opção</th><th>O que inclui</th><th>Investimento</th></tr></thead>
              <tbody>
                <tr><td>Essencial</td><td>Escopo reduzido, uma rodada de ajustes</td><td>R$ 1.800</td></tr>
                <tr><td>Recomendado</td><td>Escopo completo, duas rodadas, entrega acompanhada</td><td>R$ 2.400</td></tr>
                <tr><td>Completo</td><td>Escopo recomendado + etapa extra combinada</td><td>R$ 3.200</td></tr>
              </tbody>
            </table>
          </div>
          <p>Valores meramente ilustrativos. A vantagem das opções é tirar a conversa do “sim ou não” e colocá-la no “qual formato faz mais sentido para o seu momento”. O cliente sente que escolhe; você protege a sua margem.</p>
          <p>Apresente o preço com naturalidade e silêncio depois. Não preencha o desconforto com “mas eu posso baixar” antes de o cliente responder. Se ele pedir desconto, negocie escopo, prazo ou condição de pagamento, não a sua hora.</p>
        `,
      },
      {
        id: 'sinais',
        heading: 'Sinais de que o projeto pode dar prejuízo',
        html: `
          <ul>
            <li>O cliente não sabe exatamente o que quer, mas quer “algo simples” e urgente.</li>
            <li>Você fala com três pessoas diferentes e nenhuma delas decide.</li>
            <li>O pagamento depende do sucesso do projeto ou de uma aprovação futura.</li>
            <li>O cliente pede um escopo detalhado e “as ideias” antes de qualquer contrato ou sinal.</li>
            <li>As revisões são “até ficar bom”, sem limite de rodadas.</li>
            <li>O prazo é curto, mas o orçamento é o menor de todos.</li>
          </ul>
          <p>Nenhum desses sinais é automaticamente um “não”. Eles são motivos para cobrar mais, dividir o projeto em etapas pagas ou recusar com elegância. Um projeto que começa apertado raramente termina tranquilo.</p>
        `,
      },
      {
        id: 'revisao',
        heading: 'Revisão, imprevisto e reajuste no meio do caminho',
        html: `
          <p>Mesmo com boa estimativa, imprevistos acontecem. Se o escopo mudar, registre por escrito — e-mail ou mensagem — o que mudou, quanto tempo ou custo isso adiciona e como fica o novo total. Se a mudança for grande, um aditivo ou nova proposta evita dúvida na hora de cobrar.</p>
          <p>Em projetos longos, divida a entrega em fases com pagamentos parciais. Assim você não financia meses de trabalho do seu próprio bolso e tem pontos naturais de revisão de rota. Ao final, compare as horas estimadas com as horas realmente gastas: esse registro é o que torna a sua próxima estimativa mais precisa.</p>
          <p>Para transformar a proposta aprovada em um acordo com escopo, pagamento, propriedade intelectual e prazos protegidos, use o <a href="/contrato">gerador de contrato de prestação de serviços</a> e adapte o modelo ao seu caso.</p>
        `,
      },
    ],
    faq: [
      {
        question: 'Como calcular o preço de um projeto de freelancer?',
        answer:
          'Estime as horas por etapa, multiplique pela sua hora de referência, adicione uma folga para escopo e imprevistos e some custos específicos do projeto. Arredonde para um preço comercial e apresente o escopo e as condições de pagamento de forma clara.',
      },
      {
        question: 'Qual folga de escopo devo usar?',
        answer:
          'Projetos simples e bem definidos podem usar 10% a 15%. Projetos com muitos decisores, escopo aberto ou tecnologias desconhecidas pedem 20% ou mais. A folga não é lucro extra: é proteção contra retrabalho e pedidos que você ainda não consegue prever.',
      },
      {
        question: 'Devo dar desconto se o cliente pedir?',
        answer:
          'Você pode negociar, mas prefira trocar desconto por algo: redução de escopo, pagamento à vista, prazo mais confortável ou indicação. Dar desconto mantendo o mesmo escopo costuma significar trabalhar mais por menos.',
      },
      {
        question: 'O que fazer se eu errei a estimativa de horas?',
        answer:
          'Se o escopo não mudou, você assume o custo desta vez e usa o aprendizado para ajustar a próxima estimativa. Se houve mudança de escopo, converse com o cliente e apresente uma nova etapa ou aditivo com o custo adicional.',
      },
    ],
    relatedSlugs: ['quanto-cobrar-por-hora-freelancer', 'modelo-de-orcamento-para-freelancers', 'como-organizar-financas-de-freelancer'],
  },
  {
    slug: 'como-organizar-financas-de-freelancer',
    title: 'Como organizar as finanças de freelancer: guia simples e prático',
    description:
      'Separe contas, defina pró-labore, forme reserva e monte uma rotina mensal para organizar as finanças de freelancer mesmo com receita irregular. Guia prático em 6 passos.',
    h1: 'Como organizar as finanças de freelancer sem planilha de 12 abas',
    kicker: 'Finanças',
    lead:
      'Receita irregular não precisa virar ansiedade. Separe o que é seu, o que é do negócio e o que é de impostos — e passe a decidir com números, não com o saldo do aplicativo.',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    readingMinutes: 8,
    sections: [
      {
        id: 'separacao',
        heading: 'Separe as contas (de verdade)',
        html: `
          <p>O primeiro passo para organizar as finanças de freelancer não é baixar um aplicativo: é parar de misturar o dinheiro pessoal com o do negócio. Quando tudo cai na mesma conta e sai dela para pagar aluguel, mercado, software e imposto, fica impossível saber se o mês deu lucro ou apenas pareceu dar.</p>
          <p>O ideal é ter uma conta ou conta digital separada para a atividade, mesmo que você seja MEI ou pessoa física. Se não for possível no começo, crie “caixinhas” ou subcontas virtuais que separem os mesmos blocos. O importante é que exista um lugar para onde o dinheiro dos clientes entra e de onde sai um valor combinado para a sua vida pessoal.</p>
          <p>Essa separação também facilita a vida do seu contador, a conferência de recibos e notas e a comprovação de quanto você realmente pode retirar do negócio sem comprometer o mês seguinte.</p>
        `,
      },
      {
        id: 'tres-caixas',
        heading: 'Três caixas: você, impostos e reserva',
        html: `
          <p>Sempre que um pagamento cair, distribua mentalmente o valor em blocos. A calculadora de preço do Freela Clara já faz isso a partir das suas premissas: uma parte vira pró-labore, outra cobre custos e obrigações, outra paga impostos e uma quarta fica como reserva de lucro e crescimento.</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Caixa</th><th>Para que serve</th><th>Exemplo sobre R$ 7.189,87</th></tr></thead>
              <tbody>
                <tr><td>Pró-labore</td><td>O seu salário pelo trabalho</td><td>R$ 5.000,00</td></tr>
                <tr><td>Custos e obrigações</td><td>Ferramentas, internet, contador, DAS</td><td>R$ 600,00 + R$ 80,00</td></tr>
                <tr><td>Impostos sobre a receita</td><td>Simples, ISS e outros percentuais</td><td>6% do faturamento</td></tr>
                <tr><td>Custos variáveis</td><td>Materiais, taxas, freelancers</td><td>5% do faturamento</td></tr>
                <tr><td>Reserva</td><td>Lucro retido, imprevistos, crescimento</td><td>10% do faturamento</td></tr>
              </tbody>
            </table>
          </div>
          <p>Não existe percentual universal: os números acima são o exemplo que usamos no guia de <a href="/conteudo/quanto-cobrar-por-hora-freelancer">quanto cobrar por hora</a>. O seu mix depende do regime, dos custos e dos objetivos. O ponto é ter uma regra explícita, em vez de decidir no calor do extrato.</p>
        `,
      },
      {
        id: 'receita-irregular',
        heading: 'Como viver com receita irregular',
        html: `
          <p>Freelancer não recebe igual todo mês, e tentar se planejar como se recebesse é receita para a ansiedade. Uma forma simples de lidar com isso é definir um <strong>pró-labore fixo mensal</strong>, como se você fosse funcionário do seu negócio, e ajustá-lo pela média dos últimos três a seis meses — não pelo melhor mês.</p>
          <p>Nos meses acima da média, a diferença fica na reserva e ajuda a cobrir os meses mais fracos. Nos meses abaixo, você já sabe de onde tirar. Se a oscilação for muito grande, comece com um pró-labore mais conservador e aumente quando a reserva atingir um colchão confortável.</p>
          <p>Outra boa prática é separar despesas anuais e semestrais: troca de equipamento, cursos, renovação de licenças, contador, impostos anuais. Divida o valor por doze e trate como custo mensal. Quando a fatura chegar, o dinheiro já existe.</p>
        `,
      },
      {
        id: 'precificacao',
        heading: 'Finanças e precificação andam juntas',
        html: `
          <p>Se o mês não fecha, há três caminhos: aumentar receita, reduzir custos ou mudar a forma de trabalhar. O que não funciona é continuar aceitando os mesmos projetos pelo mesmo preço e esperar que o resultado mude. Revisar a <a href="/precificador">calculadora de preço</a> é parte da organização financeira, não uma tarefa separada.</p>
          <p>Anote as horas que cada projeto realmente consumiu. Isso mostra quais tipos de cliente e de serviço dão dinheiro e quais só ocupam a agenda. Muitas vezes, dois projetos com o mesmo preço têm margens completamente diferentes porque um deles pediu muito mais reuniões, revisões e suporte.</p>
          <p>Cobrar entrada e dividir projetos longos em parcelas também é gestão financeira. Você reduz o risco de inadimplência, financia menos o cliente com o próprio caixa e mantém o fluxo de pagamentos mais previsível.</p>
        `,
      },
      {
        id: 'rotina',
        heading: 'Uma rotina de 30 minutos por mês',
        html: `
          <p>Organização financeira funciona melhor quando é simples e recorrente. Um roteiro possível:</p>
          <ol>
            <li><strong>Mensalmente (30 min):</strong> confira quem pagou, quem está devendo, quanto entrou, quanto saiu e se a reserva recebeu o valor combinado. Emita os <a href="/recibo">recibos</a> e guarde as notas fiscais.</li>
            <li><strong>A cada trimestre (1 h):</strong> compare o faturamento médio com o necessário, revise preços, custos e horas faturáveis. Olhe também a concentração de clientes: depender de um só cliente é um risco financeiro.</li>
            <li><strong>Uma vez por ano (com o contador):</strong> confira obrigações fiscais, regime tributário, limites e documentos. Ajuste o pró-labore e a reserva para o novo ciclo.</li>
          </ol>
          <p>Uma planilha simples com quatro colunas — data, cliente, valor recebido e valor reservado — já resolve boa parte dos casos. O relatório de precificação do <a href="/pro">Freela Clara Pro</a> complementa essa rotina ao mostrar, em PDF, as premissas e a composição do seu faturamento.</p>
        `,
      },
      {
        id: 'erros',
        heading: 'Cinco armadilhas comuns (e como escapar delas)',
        html: `
          <ul>
            <li><strong>Achar que receita é lucro.</strong> Faturamento alto com reserva vazia e impostos atrasados não é sucesso; é dívida futura.</li>
            <li><strong>Misturar as contas.</strong> Sem separação, você não sabe quanto pode retirar sem comprometer o mês seguinte.</li>
            <li><strong>Não cobrar entrada.</strong> Em projetos longos, o sinal protege os dois lados e reduz o risco de o cliente mudar de ideia no meio.</li>
            <li><strong>Deixar os impostos para depois.</strong> Trate tributos e obrigações como custo do negócio, não como sobra eventual.</li>
            <li><strong>Depender de um único cliente.</strong> Diversificar não é ter muitos clientes pequenos, mas não colocar todos os ovos na mesma conta.</li>
          </ul>
          <p>Nenhuma dessas mudanças exige um curso de finanças. Exige combinar uma regra, repetir todo mês e revisar quando os números mudarem. Comece pelo básico: separe o dinheiro, pague-se primeiro e deixe uma parte reservada para o que ainda não chegou.</p>
        `,
      },
    ],
    faq: [
      {
        question: 'Qual deve ser o meu pró-labore como freelancer?',
        answer:
          'O pró-labore deve cobrir o seu custo de vida, os impostos pessoais e uma margem de segurança, e ao mesmo tempo caber no faturamento que o negócio consegue gerar. Defina um valor fixo com base na média dos últimos meses e revise periodicamente.',
      },
      {
        question: 'Quanto guardar de reserva sendo freelancer?',
        answer:
          'Uma referência comum é formar aos poucos uma reserva capaz de cobrir de três a seis meses dos seus custos fixos. Se a receita é muito irregular ou há dependentes, faz sentido mirar no topo dessa faixa.',
      },
      {
        question: 'MEI precisa separar as contas pessoais e do negócio?',
        answer:
          'Separar não é exigência para todo MEI, mas é uma prática de gestão que ajuda muito a enxergar o lucro real, planejar o pró-labore e evitar confundir dinheiro da empresa com dinheiro pessoal. Não substitui orientação contábil.',
      },
      {
        question: 'O que fazer se o cliente atrasar o pagamento?',
        answer:
          'Cobre por escrito e com educação, lembre as condições combinadas e registre a data. Se o atraso for recorrente, suspenda novas entregas conforme o contrato e avalie incluir juros e multa nos próximos acordos.',
      },
    ],
    relatedSlugs: ['quanto-cobrar-por-hora-freelancer', 'como-fazer-recibo-mei', 'como-calcular-preco-de-projeto'],
  },
];
