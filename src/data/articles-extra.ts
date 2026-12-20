/**
 * Artigos-guia extras do Freela Clara (conteúdo original em pt-BR).
 * Referência: dezembro de 2026. Conteúdo educativo; não é parecer jurídico,
 * contábil ou tributário. Regras variam por município, atividade e regime.
 */

export interface ArticleSection {
  /** Slug curto para âncora, ex.: 'o-que-e'. */
  id: string;
  /** Título da seção (h2). */
  heading: string;
  /** HTML da seção, sem h1/h2. */
  html: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ExtraArticle {
  slug: string;
  /** Título SEO, até 65 caracteres. */
  title: string;
  /** Meta description, 140–160 caracteres. */
  description: string;
  h1: string;
  kicker: string;
  /** 1–2 frases em texto puro. */
  lead: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  sections: ArticleSection[];
  faq: ArticleFaq[];
  relatedSlugs: string[];
}

export const extraArticles: ExtraArticle[] = [
  {
    slug: 'como-fazer-recibo-mei',
    title: 'Como fazer recibo de prestação de serviços sendo MEI (guia 2027)',
    description:
      'Veja o que incluir em um recibo de prestação de serviços sendo MEI, um exemplo preenchido, os erros mais comuns e quando a NFS-e é necessária.',
    h1: 'Como fazer um recibo de prestação de serviços sendo MEI',
    kicker: 'Recibo e MEI',
    lead: 'O recibo é o comprovante de que você recebeu um pagamento — e, quando bem preenchido, evita dúvidas sobre valor, serviço e quitação. Veja o que ele resolve, o que não substitui e como emitir o seu sem complicação.',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    readingMinutes: 8,
    sections: [
      {
        id: 'para-que-serve',
        heading: 'Para que serve um recibo — e o que ele não substitui',
        html: `<p>Um recibo de prestação de serviços é o documento pelo qual você declara ter recebido de alguém uma determinada quantia por um serviço já descrito. Na prática, ele funciona como <strong>prova de pagamento</strong> entre as partes: mostra quem pagou, quem recebeu, quanto, por qual serviço e em que data.</p>
<p>Isso ajuda nos dois lados. O cliente fica com um comprovante do que pagou e do que aquilo quita; você fica com um registro de que o valor entrou e de que a cobrança daquela etapa foi encerrada. Em um projeto dividido em entrada e entrega, por exemplo, cada pagamento pode ter seu próprio recibo.</p>
<p>Agora, o que o recibo <strong>não</strong> faz:</p>
<ul>
<li>Não substitui a <strong>nota fiscal de serviço (NFS-e)</strong>, quando ela for exigida pela legislação municipal ou pelo cliente.</li>
<li>Não comprova, sozinho, o recolhimento de tributos — como o DAS do MEI ou o ISS — nem substitui declarações de imposto de renda.</li>
<li>Não substitui um contrato: não define escopo, revisões, propriedade intelectual ou o que acontece se o projeto for interrompido.</li>
<li>Não atesta a qualidade técnica do serviço nem afasta os direitos do consumidor quando o cliente é pessoa física.</li>
</ul>
<div class="callout callout-warn"><strong>Ponto de atenção</strong><p>O recibo é um comprovante de pagamento, não um documento fiscal oficial. As regras de emissão de nota, impostos e obrigações acessórias variam conforme o município, a atividade e o regime — no seu caso, MEI. Confirme os procedimentos com um contador ou contadora.</p></div>`,
      },
      {
        id: 'o-que-nao-pode-faltar',
        heading: 'O que não pode faltar no recibo de um MEI',
        html: `<p>Não existe um formulário federal único obrigatório para recibos de serviços, mas alguns elementos são recomendados para que o documento seja claro e útil como prova. Se você é MEI, inclua o <strong>CNPJ</strong> e o nome empresarial ao lado do seu nome, além dos dados do pagador.</p>
<p>Confira a lista antes de assinar:</p>
<ul>
<li><strong>Número e data:</strong> use uma numeração sequencial (001, 002…) e registre a data em que o pagamento foi recebido.</li>
<li><strong>Identificação das partes:</strong> nome ou razão social, CPF ou CNPJ e, se possível, endereço de quem paga e de quem recebe.</li>
<li><strong>Descrição do serviço:</strong> o que foi feito e, se fizer sentido, o período de execução. “Serviços prestados” não ajuda ninguém; “criação de identidade visual para a cafeteria X, conforme proposta de 10/01/2027” situa o pagamento.</li>
<li><strong>Valor em números e por extenso:</strong> os dois precisam bater. Em caso de divergência, a interpretação pode virar dor de cabeça.</li>
<li><strong>Forma de pagamento:</strong> Pix, transferência, cartão, dinheiro ou boleto, com o detalhe que ajudar a localizar a operação.</li>
<li><strong>Quitação:</strong> deixe explícito se aquele valor quita totalmente o serviço ou apenas uma parte, e qual saldo continua em aberto.</li>
<li><strong>Local, data e assinatura:</strong> cidade, dia, mês e ano do recebimento, com assinatura (física ou eletrônica) de quem recebeu.</li>
<li><strong>Referência:</strong> contrato, orçamento aprovado, proposta ou nota fiscal relacionada, quando existirem.</li>
</ul>
<p>Se o pagamento veio de uma empresa, vale pedir também o nome de quem autorizou ou pagou. Isso não é obrigatório, mas facilita a conferência do outro lado.</p>`,
      },
      {
        id: 'passo-a-passo',
        heading: 'Passo a passo para emitir seu recibo',
        html: `<p>Emitir o recibo leva poucos minutos se você já tiver o comprovante do pagamento em mãos. A ordem abaixo evita esquecimentos:</p>
<ol>
<li><strong>Confirme que o dinheiro caiu.</strong> Recibo é quitação: só faz sentido depois que o valor está disponível ou o pagamento foi concretamente realizado. No caso de Pix agendado ou boleto, espere a compensação.</li>
<li><strong>Reúna os dados das partes.</strong> Nome, CPF/CNPJ, e-mail e endereço do pagador; nome empresarial, CNPJ e seus dados de contato como prestador.</li>
<li><strong>Reserve o próximo número.</strong> Mantenha uma sequência (ou uma pasta) só para recibos, para não repetir numeração entre um cliente e outro.</li>
<li><strong>Descreva o serviço com clareza.</strong> Em uma ou duas linhas, diga o que foi entregue ou qual etapa foi paga. Se houver proposta ou contrato, cite a referência.</li>
<li><strong>Informe o valor e a forma de pagamento.</strong> Depois da primeira emissão, confira se o valor por extenso corresponde exatamente ao numérico.</li>
<li><strong>Declare a quitação.</strong> Use “quita integralmente o valor” quando for o pagamento final ou “quita parcialmente, restando o saldo de R$ X” quando houver parcelas.</li>
<li><strong>Assine e guarde uma cópia.</strong> Envie o PDF ao cliente e arquive a via assinada com o comprovante da transação. Se um dia precisar lembrar o que foi combinado, esses registros serão seus aliados.</li>
</ol>
<p>Você pode fazer isso à mão, no editor de texto ou com um gerador de recibo: o <a href="/recibo">gerador de recibo do Freela Clara</a> monta o documento em PDF com valor em números e por extenso, forma de pagamento e cidade, e funciona sem login, com os dados preenchidos apenas no seu navegador. A versão gratuita sai com uma marca discreta no rodapé; no Pro, o PDF sai sem marca.</p>`,
      },
      {
        id: 'exemplo-preenchido',
        heading: 'Exemplo de recibo preenchido (dados e valores fictícios)',
        html: `<p>Para visualizar como o documento fica, veja um exemplo fictício de um projeto de identidade visual pago em duas parcelas. A segunda parcela gera um recibo com quitação total.</p>
<div class="table-wrap"><table>
<thead><tr><th>Campo</th><th>Como fica no exemplo</th></tr></thead>
<tbody>
<tr><td>Número e data</td><td>Recibo nº 002, emitido em 24/01/2027, referente ao Pix recebido nessa data</td></tr>
<tr><td>Prestador</td><td>Ana Martins Design — MEI, CNPJ 00.000.000/0001-00 (fictício), São Paulo/SP</td></tr>
<tr><td>Pagador</td><td>Padaria Pão Quente Ltda., CNPJ 11.111.111/0001-11 (fictício), São Paulo/SP</td></tr>
<tr><td>Serviço</td><td>Criação de identidade visual (logotipo, paleta de cores, tipografia e manual de marca resumido) para a cafeteria, conforme a proposta aceita em 10/01/2027</td></tr>
<tr><td>Valor</td><td>R$ 1.850,00 (mil oitocentos e cinquenta reais), correspondente à segunda e última parcela</td></tr>
<tr><td>Forma de pagamento</td><td>Pix, recebido em 24/01/2027</td></tr>
<tr><td>Quitação</td><td>Quita integralmente o total de R$ 3.700,00, somados os recibos nº 001 e nº 002</td></tr>
<tr><td>Local, data e assinatura</td><td>São Paulo, 24 de janeiro de 2027. Ana Martins Design — MEI, com assinatura física ou eletrônica</td></tr>
</tbody>
</table></div>
<p>Se o pagamento fosse apenas a entrada, o recibo nº 001 traria “quita parcialmente, restando R$ 1.850,00 a pagar na entrega”. Repare que a descrição do serviço e a referência à proposta aparecem nos dois recibos, o que conecta cada pagamento ao mesmo projeto.</p>
<p>Os dados acima são fictícios. No seu caso, use os dados reais das partes, confira o valor por extenso e guarde o recibo com o comprovante do pagamento. Seja manual ou pelo gerador, o importante é que o documento seja fiel ao que aconteceu.</p>`,
      },
      {
        id: 'erros-comuns',
        heading: 'Erros comuns que enfraquecem o recibo',
        html: `<p>Boa parte dos problemas com recibos nasce de detalhes simples. Estes são os tropeços mais frequentes:</p>
<ul>
<li><strong>Emitir antes de receber.</strong> Um recibo assinado antes da compensação do boleto ou do Pix agendado pode virar prova de uma quitação que ainda não aconteceu. Espere o pagamento.</li>
<li><strong>Descrever o serviço de forma genérica.</strong> “Serviços de design” não diz o que foi entregue. Se houver dúvida sobre o que aquele valor cobre, descreva o entregável e o período.</li>
<li><strong>Esquecer o CNPJ do MEI.</strong> O recibo deve mostrar que quem recebeu é o seu negócio, com o número do CNPJ e o nome empresarial, além dos dados do pagador.</li>
<li><strong>Divergência entre número e extenso.</strong> Confira os dois. Se houver erro, emita um recibo corrigido com referência ao anterior, em vez de rasurar um documento já assinado.</li>
<li><strong>Não indicar o saldo.</strong> No pagamento parcial, quem lê precisa entender que ainda falta pagar e quanto. Sem isso, o recibo pode ser interpretado como quitação total.</li>
<li><strong>Assinar em branco ou mudar depois.</strong> Não entregue recibo sem os campos preenchidos nem edite um PDF já assinado. Se algo precisar mudar, produza uma nova versão.</li>
<li><strong>Prometer o que o recibo não faz.</strong> Não escreva que o documento “quita tributos” ou “substitui nota fiscal”. Essas funções não são dele.</li>
</ul>`,
      },
      {
        id: 'recibo-nfse-e-impostos',
        heading: 'Recibo, NFS-e e impostos: o que cada documento resolve',
        html: `<p>Muita confusão aparece porque recibo, nota fiscal e guia de imposto parecem tratar da mesma coisa. Eles não tratam.</p>
<p>O <strong>recibo</strong> prova que o pagamento foi feito. A <strong>NFS-e</strong> é o documento fiscal que registra a prestação do serviço para fins tributários, emitido conforme as regras do município. O <strong>recolhimento</strong> é o pagamento do tributo devido — no MEI, ligado ao DAS, com valor e vencimento definidos pelas regras vigentes.</p>
<p>Para o MEI, as obrigações de emissão de nota variam conforme o município, a atividade e o tipo de cliente. Há clientes — empresas e órgãos públicos, por exemplo — que exigem a NFS-e antes de liberar o pagamento. Em outros casos, o recibo pode acompanhar a operação, mas isso não significa que a nota esteja dispensada.</p>
<p>O recibo não comprova o recolhimento de tributos nem substitui declarações. Se você precisa saber se o seu serviço exige NFS-e, quais retenções podem incidir ou qual o valor do DAS em 2027, a resposta está nas regras vigentes do seu município e do seu regime: confirme com um contador ou contadora.</p>
<div class="callout"><strong>Dica prática</strong><p>Quando a NFS-e existir, coloque o número dela no recibo como referência. E lembre: o valor pago pelo cliente não é tudo o que fica com você; impostos, taxas e custos precisam entrar no preço.</p></div>`,
      },
      {
        id: 'checklist-antes-de-enviar',
        heading: 'Checklist rápido antes de enviar o recibo',
        html: `<p>Antes de mandar o PDF ou o recibo impresso ao cliente, passe os olhos nesta lista:</p>
<ul>
<li>O pagamento já foi recebido ou compensado?</li>
<li>O número do recibo não repete outro já usado para o mesmo cliente?</li>
<li>Nome, CNPJ do MEI, CPF ou CNPJ do pagador e endereço estão corretos?</li>
<li>O serviço está descrito de forma específica e vinculado a uma proposta, contrato ou nota?</li>
<li>O valor numérico e o valor por extenso são iguais?</li>
<li>A forma de pagamento e a data conferem com o extrato ou comprovante?</li>
<li>Está claro se a quitação é total ou parcial? Se parcial, o saldo está indicado?</li>
<li>Cidade, data e assinatura estão preenchidos?</li>
</ul>
<p>Guardar uma cópia com o comprovante do Pix ou da transferência também é uma boa prática. Além de proteger você em caso de contestação, o hábito organiza sua história de faturamento e facilita a hora de separar receitas e despesas — tema do guia sobre <a href="/conteudo/como-organizar-financas-de-freelancer">como organizar as finanças de freelancer</a>. E se o recibo é a ponta final de um processo, comece por um orçamento que deixe claro o escopo: veja o <a href="/conteudo/modelo-de-orcamento-para-freelancers">modelo de orçamento para freelancers</a>.</p>`,
      },
    ],
    faq: [
      {
        question: 'O recibo de MEI tem validade fiscal?',
        answer:
          'O recibo não é documento fiscal e não substitui a NFS-e. Ele serve como prova de que um pagamento foi feito e de qual serviço ele se refere, desde que esteja completo e coerente com os comprovantes. Exigências fiscais dependem do seu regime e do seu município; para cumpri-las, confirme com seu contador ou contadora.',
      },
      {
        question: 'Sendo MEI, preciso emitir NFS-e para todos os serviços?',
        answer:
          'Depende. As regras de emissão de nota variam conforme o município, a atividade e o tipo de cliente, e alguns tomadores exigem a NFS-e antes de pagar. O recibo não decide isso. Verifique a legislação do seu município e a sua situação com um contador ou contadora antes de assumir uma regra fixa.',
      },
      {
        question: 'Como preencher o valor por extenso quando o pagamento é parcelado?',
        answer:
          'Cada recibo deve registrar exatamente o valor recebido naquela data, em números e por extenso. Se o cliente pagou a entrada de um projeto de R$ 3.700,00, o recibo traz R$ 1.850,00 (mil oitocentos e cinquenta reais) e informa que resta o mesmo valor para a entrega. Só o último recibo fala em quitação total.',
      },
      {
        question: 'Posso emitir recibo de pagamento parcial?',
        answer:
          'Sim. Nesse caso, deixe claro que o valor recebido quita apenas parte do serviço e informe o saldo restante e, se já estiver combinado, a data prevista para o próximo pagamento. A quitação total só deve ser declarada quando o valor integral tiver sido efetivamente pago. Emita um novo recibo a cada pagamento.',
      },
    ],
    relatedSlugs: ['como-organizar-financas-de-freelancer', 'como-calcular-preco-de-projeto'],
  },
  {
    slug: 'modelo-de-orcamento-para-freelancers',
    title: 'Modelo de orçamento para freelancer: o que incluir (com exemplo)',
    description:
      'Aprenda a montar um orçamento de freelancer em 9 blocos, veja um modelo com itens e totais e descubra como apresentar o preço e conduzir o aceite.',
    h1: 'Como fazer um orçamento de freelancer que o cliente entende e aprova',
    kicker: 'Orçamento',
    lead: 'Um bom orçamento não é uma tabela de preços solta: ele mostra ao cliente o que será feito, o que está incluído, quanto custa e até quando vale. Veja a estrutura completa, um exemplo prático e como conduzir a conversa até o aceite.',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    readingMinutes: 8,
    sections: [
      {
        id: 'orcamento-nao-e-so-preco',
        heading: 'Orçamento não é só preço',
        html: `<p>Quando um cliente pergunta “quanto fica?”, a resposta mais arriscada é um número solto. Sem contexto, o valor vira comparação de maçã com laranja: o cliente não sabe o que está comprando, quais entregas estão previstas, quantas revisões estão incluídas nem o que acontece se o pedido mudar.</p>
<p>Um orçamento (ou proposta comercial) resolve isso ao colocar o preço ao lado do escopo. Ele alinha expectativas antes do trabalho começar, reduz o vaivém de “só mais uma coisinha” e serve de referência para o contrato e para o recibo. Também protege você: deixa registrado o que foi combinado e evita que o projeto vire prejuízo por mudanças silenciosas.</p>
<p>Orçamento não é contrato. O orçamento apresenta e quantifica; o contrato formaliza obrigações, prazos, propriedade intelectual, confidencialidade e o que fazer em caso de cancelamento.</p>
<p>Um exemplo: “um site” pode significar uma página institucional ou uma loja virtual com pagamento e painel administrativo. Quando o orçamento lista as páginas, as integrações e o que não está incluído, você não discute o preço no escuro — e o cliente entende por que dois trabalhos parecidos têm valores diferentes.</p>
<p>Antes de escrever, você precisa saber por que chegou àquele número. O <a href="/conteudo/como-calcular-preco-de-projeto">guia para calcular o preço de um projeto</a> mostra como considerar horas, custos, impostos e margem para o valor deixar de ser um chute.</p>`,
      },
      {
        id: 'nove-blocos',
        heading: 'Os 9 blocos de um orçamento que funciona',
        html: `<p>Você não precisa de juridiquês nem de vinte páginas. Precisa de clareza. Estes nove blocos cobrem o essencial:</p>
<ol>
<li><strong>Dados do prestador.</strong> Seu nome ou marca, CNPJ (se MEI ou empresa), e-mail, telefone e, se quiser, logo e chave Pix.</li>
<li><strong>Cliente.</strong> Nome ou razão social, CPF/CNPJ, pessoa de contato e canal de comunicação.</li>
<li><strong>Escopo.</strong> O que será feito, para qual objetivo e com quais premissas.</li>
<li><strong>Entregáveis.</strong> O que o cliente recebe ao final: arquivos, formatos, quantidades e versões.</li>
<li><strong>O que não está incluído.</strong> Hospedagem, domínio, licenças, impressão, gestão de tráfego, cópias extras ou novas funcionalidades, conforme o caso.</li>
<li><strong>Prazo.</strong> Quantos dias ou semanas após o envio dos materiais e acessos e a aprovação. Diga o que depende do cliente.</li>
<li><strong>Investimento e condições.</strong> Valor total, forma de pagamento, marcos e o que acontece se o pagamento atrasar.</li>
<li><strong>Validade.</strong> Por quantos dias o preço e as condições valem.</li>
<li><strong>Aceite.</strong> Espaço ou frase em que o cliente concorda com escopo, valor e condições, com nome, data e assinatura.</li>
</ol>
<p>Esses blocos podem virar uma página bem diagramada ou uma mensagem estruturada, desde que nada essencial fique de fora.</p>`,
      },
      {
        id: 'exemplo-de-orcamento',
        heading: 'Exemplo prático com itens e totais',
        html: `<p>Veja como os blocos ficam em um orçamento fictício de identidade visual para uma cafeteria. Os valores servem apenas para ilustrar a estrutura.</p>
<div class="table-wrap"><table>
<thead><tr><th>Item</th><th>Qtd.</th><th>Valor unitário</th><th>Subtotal</th></tr></thead>
<tbody>
<tr><td>Reunião de briefing e diagnóstico da marca</td><td>1</td><td>R$ 500,00</td><td>R$ 500,00</td></tr>
<tr><td>Logotipo principal e versões (horizontal, vertical e ícone)</td><td>1</td><td>R$ 1.900,00</td><td>R$ 1.900,00</td></tr>
<tr><td>Manual de marca resumido (cerca de 12 páginas)</td><td>1</td><td>R$ 700,00</td><td>R$ 700,00</td></tr>
<tr><td>Aplicações para redes sociais (perfil, capa e 6 modelos de publicação)</td><td>1</td><td>R$ 800,00</td><td>R$ 800,00</td></tr>
<tr><td>Subtotal</td><td>—</td><td>—</td><td>R$ 3.900,00</td></tr>
<tr><td>Desconto negociado</td><td>—</td><td>—</td><td>- R$ 200,00</td></tr>
<tr><td>Total</td><td>—</td><td>—</td><td>R$ 3.700,00</td></tr>
</tbody>
</table></div>
<p>Fora da tabela, o orçamento informa: prazo de 25 dias úteis após o envio dos materiais e a aprovação do briefing; duas rodadas de revisão do logotipo incluídas; e não estão incluídos impressão de materiais, banco de imagens, gestão de redes sociais ou tráfego pago. O pagamento é de 50% na aprovação (R$ 1.850,00) e 50% na entrega (R$ 1.850,00), via Pix, com validade de 10 dias e aceite assinado pelo cliente.</p>
<p>O desconto de R$ 200,00 aparece com nome e justificativa, em vez de surgir como um número solto. Para montar o seu, o <a href="/orcamento">gerador de orçamento do Freela Clara</a> organiza itens, totais, validade, condições, prazo, chave Pix e logo em um PDF. A versão gratuita sai com marca no rodapé; no Pro, sem marca.</p>`,
      },
      {
        id: 'apresentar-o-preco',
        heading: 'Como apresentar o preço sem pedir desculpas',
        html: `<p>O preço não é um pedido de perdão. Se você chega dizendo “é só dez reais”, “acho que ficou caro, mas dá para negociar” ou manda apenas um número no WhatsApp, ensina o cliente a duvidar do valor. A postura muda quando o investimento aparece como consequência do que foi entendido.</p>
<p>Comece pelo problema e pelo resultado: “Entendi que a cafeteria precisa de uma marca consistente para abrir a segunda unidade e usar nas redes”. Depois mostre os entregáveis e só então o valor. Use “investimento” ou “valor do projeto”, com o total e as condições na mesma frase: “O investimento total é de R$ 3.700,00, com 50% na aprovação e 50% na entrega.”</p>
<p>Se o orçamento for por mensagem, resuma escopo, prazo, validade e condições antes do PDF. Ofereça uma conversa curta para dúvidas, em vez de esperar um “ok” no vácuo. Depois de enviar, não preencha o silêncio com descontos: dê tempo ao cliente.</p>
<p>Para chegar a um valor que cubra custos, impostos e reserva, use a <a href="/precificador">calculadora de preço para freelancer</a>. Ela parte das suas premissas — pró-labore desejado, custos, tributos e reserva — para estimar sua hora e o valor de um projeto. O resultado é referência para negociar, não garantia de venda.</p>`,
      },
      {
        id: 'cliente-pede-desconto',
        heading: 'O que fazer quando o cliente pede desconto',
        html: `<p>Pedido de desconto costuma ser menos sobre dinheiro e mais sobre segurança: o cliente quer sentir que fez um bom negócio. Sua resposta não precisa ser “sim” nem “não” seco. Pode ser uma troca.</p>
<p>Antes de mexer no valor, pergunte com tranquilidade: “Se eu ajustar o investimento, qual parte do escopo você abre mão?” ou “Qual faixa fica confortável para o seu orçamento?”. Em seguida, ofereça caminhos:</p>
<ul>
<li><strong>Reduzir escopo:</strong> menos entregáveis, menos aplicações, menos revisões. O preço cai porque o trabalho cai.</li>
<li><strong>Alterar o pagamento:</strong> entrada maior, mais parcelas (se você puder assumir) ou desconto pequeno e planejado para pagamento à vista.</li>
<li><strong>Mudar o prazo:</strong> um prazo mais folgado pode permitir encaixar o projeto em janelas de menor demanda.</li>
<li><strong>Adiar itens para uma segunda fase</strong>, deixando claro que a etapa seguinte terá novo orçamento.</li>
</ul>
<p>O que evitar: dar desconto sem contrapartida, cortar preço abaixo dos seus custos para “não perder o cliente” ou reduzir o valor mantendo o mesmo escopo. Desconto combinado deve aparecer no orçamento e no contrato; mudar o escopo exige novo aceite.</p>
<p>Uma resposta possível: “Consigo chegar a R$ 2.900,00 se retirarmos as aplicações para redes sociais do escopo. O logotipo, as versões e o manual de marca continuam incluídos.” Repare que a redução acompanha o que saiu do escopo: toda flexibilidade tem contrapartida e limite.</p>`,
      },
      {
        id: 'validade-e-reajuste',
        heading: 'Validade, reajuste e impostos no orçamento',
        html: `<p>A validade protege você da variação de custos, do câmbio e da sua própria agenda. Não existe prazo obrigatório: propostas comerciais costumam usar janelas curtas, como 7 a 15 dias, mas você define o que faz sentido para o seu negócio. Seja explícito: “Esta proposta é válida por 10 dias a contar de 20/01/2027”.</p>
<p>Depois do vencimento, o mais seguro é enviar uma proposta revisada em vez de manter o valor antigo por inércia. Se o cliente voltar três meses depois, custos e disponibilidade provavelmente mudaram.</p>
<p>Em projetos longos, combine o reajuste já no orçamento: revisão a cada seis ou doze meses por um índice definido, ou confirmação de valores para as etapas seguintes. O que não pode é deixar a regra solta. Escreva, por exemplo: “Os valores das etapas 2 e 3 serão confirmados na abertura de cada etapa, respeitando a variação de custos do período”.</p>
<p>Impostos e taxas também precisam estar embutidos no preço. No MEI, o DAS e outras obrigações entram na sua conta; em outros regimes, o percentual varia. Confirme as regras vigentes com um contador ou contadora e lembre que o cliente pode reter tributos na fonte, pagando menos que o total combinado.</p>`,
      },
      {
        id: 'erros-comuns',
        heading: 'Erros comuns em orçamentos de freelancer',
        html: `<p>Estes são os tropeços que mais enfraquecem uma proposta:</p>
<ul>
<li><strong>Mandar só o preço.</strong> Sem escopo, o número perde sentido e vira comparação com qualquer orçamento alheio.</li>
<li><strong>Escopo vago.</strong> “Site completo” ou “dez posts” não dizem quantas páginas, funcionalidades ou formatos.</li>
<li><strong>Omitir o que não está incluído.</strong> O cliente presume que está; quando você cobra à parte, parece que o preço mudou.</li>
<li><strong>Prometer prazo sem contar com o cliente.</strong> Se a entrega depende de materiais ou aprovações, diga isso no prazo.</li>
<li><strong>Esquecer as revisões.</strong> Diga quantas rodadas estão incluídas e que ajustes extras podem ser orçados.</li>
<li><strong>Misturar orçamento e contrato.</strong> Em projetos maiores, a proposta aceita não substitui cláusulas de propriedade intelectual, sigilo e cancelamento.</li>
<li><strong>Não registrar o aceite.</strong> Um “ok” no WhatsApp ajuda, mas uma proposta assinada com data e versão é mais fácil de usar depois.</li>
<li><strong>Esconder condições de pagamento.</strong> “A combinar” costuma virar atraso e constrangimento.</li>
</ul>
<p>Revise com os olhos do cliente: se você fosse ele, saberia exatamente o que vai receber, quando e por quanto? Se a resposta for “quase”, ajuste antes de enviar.</p>`,
      },
      {
        id: 'do-orcamento-ao-contrato',
        heading: 'Do orçamento aprovado ao contrato assinado',
        html: `<p>Quando o cliente aceita, o orçamento vira a base do contrato. Escopo, entregáveis, prazo, revisões e preço migram para o instrumento contratual; as cláusulas entram para regular o que a proposta não precisa detalhar: obrigações das partes, propriedade intelectual, confidencialidade, proteção de dados, rescisão e foro.</p>
<p>Esse cuidado importa em projetos com entrada, entregas faseadas, dados sensíveis ou trabalho que será incorporado ao negócio do cliente. Mesmo em projetos pequenos, vale ter um documento que diga o que acontece se o cliente atrasar o pagamento, pedir mudanças fora do escopo ou interromper o projeto.</p>
<p>Evite cláusulas que você não entendeu e nunca use um modelo sem revisar. Se o cliente for consumidor, os direitos do Código de Defesa do Consumidor prevalecem sobre o que estiver escrito. O ideal é pedir a um advogado ou advogada que revise, sobretudo na primeira vez.</p>
<p>No Freela Clara, você monta o orçamento e, com o aceite, gera o contrato de prestação de serviços com os dados do projeto. O <a href="/contrato">gerador de contrato</a> está incluído no Pro, com pagamento único e sem login. O orçamento pode ser feito grátis, e você só compra o Pro se quiser o contrato completo.</p>`,
      },
    ],
    faq: [
      {
        question: 'Orçamento e proposta comercial são a mesma coisa?',
        answer:
          'Na prática, os termos são usados como sinônimos: o documento que apresenta escopo, entregáveis, prazo, preço, condições de pagamento, validade e aceite. Algumas empresas separam a proposta institucional, que explica quem você é e como trabalha, do orçamento, que traz itens e valores. O importante é que o cliente encontre tudo para decidir e que o aceite fique registrado.',
      },
      {
        question: 'Preciso cobrar entrada em todo orçamento aprovado?',
        answer:
          'Não há regra geral. A entrada ajuda a cobrir o começo do trabalho e confirma o compromisso do cliente, mas pode afastar quem não está acostumado. Você pode pedi-la em projetos longos ou com custos iniciais e dispensá-la em trabalhos rápidos. O que não pode faltar é clareza: percentual, data e forma de pagamento no orçamento e depois no contrato.',
      },
      {
        question: 'Posso enviar o orçamento só pelo WhatsApp?',
        answer:
          'Pode, desde que o conteúdo não se perca. Envie uma mensagem organizada com escopo, prazo, valor, condições e validade, e depois o PDF para o cliente consultar e assinar. Peça uma confirmação por escrito do aceite, com data e versão. Em projetos maiores, prefira também um e-mail com o documento anexado.',
      },
      {
        question: 'Quantos dias de validade devo colocar no orçamento?',
        answer:
          'Você define. Prazos de 7 a 15 dias são comuns porque permitem negociar sem expor o preço a mudanças de custo por muito tempo. O importante é informar a data de emissão e a validade e cumprir o que escreveu: vencido o prazo, envie uma versão revisada em vez de manter o valor antigo. Sua agenda também pode justificar uma validade curta.',
      },
    ],
    relatedSlugs: ['como-calcular-preco-de-projeto', 'quanto-cobrar-por-hora-freelancer'],
  },
  {
    slug: 'modelo-de-contrato-de-prestacao-de-servicos',
    title: 'Contrato de prestação de serviços para freelancer: 12 cláusulas',
    description:
      'Contrato de prestação de serviços para freelancer: veja 12 cláusulas essenciais, cuidados com o cliente consumidor, assinatura eletrônica e erros comuns.',
    h1: 'Contrato de prestação de serviços para freelancer: o que não pode faltar',
    kicker: 'Contrato',
    lead: 'Um contrato bem feito não serve para desconfiar do cliente: serve para que os dois saibam exatamente o que foi combinado. Veja quando usar, as 12 cláusulas essenciais em linguagem simples e os cuidados que mudam conforme o tipo de cliente.',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    readingMinutes: 9,
    sections: [
      {
        id: 'quando-usar-contrato',
        heading: 'Quando usar contrato (mesmo em projetos pequenos)',
        html: `<p>Pode parecer exagero para um projeto de R$ 1.500,00, mas o contrato não existe só para ir à Justiça. Ele organiza a conversa: o que você entrega, até quando, por quanto, quantas revisões, quem fica com os arquivos e o que acontece se o projeto parar no meio.</p>
<p>O acordo verbal é válido em muitas situações, mas é difícil de provar quando as lembranças divergem. O contrato reduz esse espaço de dúvida. Vale ainda mais quando há:</p>
<ul>
<li>entrada ou pagamento parcelado;</li>
<li>entregas que serão usadas comercialmente pelo cliente;</li>
<li>acesso a dados sensíveis, sistemas ou informações estratégicas;</li>
<li>dependência de terceiros, como freelancers parceiros e fornecedores;</li>
<li>cliente que demora para aprovar ou costuma mudar de ideia.</li>
</ul>
<p>Em projetos pequenos, use um modelo enxuto, com escopo, preço, prazo, revisões, propriedade intelectual, confidencialidade, cancelamento e foro. O tamanho do contrato deve acompanhar o risco e o valor do trabalho.</p>
<div class="callout"><strong>Lembrete</strong><p>Este conteúdo é educativo e não é parecer jurídico. O modelo do Freela Clara é um ponto de partida editável: revise com um advogado ou advogada antes de usar, principalmente em projetos de maior valor.</p></div>`,
      },
      {
        id: 'doze-clausulas',
        heading: 'As 12 cláusulas essenciais de um contrato de prestação de serviços',
        html: `<p>Estas são as cláusulas que um contrato de prestação de serviços para freelancer costuma reunir. A redação muda de caso para caso, mas a função de cada uma é simples:</p>
<ol>
<li><strong>Partes:</strong> quem contrata e quem é contratado, com nome ou razão social, CPF ou CNPJ, endereço e contato.</li>
<li><strong>Objeto e escopo:</strong> o que será feito, os entregáveis e o que fica de fora.</li>
<li><strong>Prazo e revisões:</strong> quando começa, quando termina, o que depende do cliente e quantas rodadas de ajuste estão incluídas.</li>
<li><strong>Preço e pagamento:</strong> valor total, forma, datas, atraso e eventuais retenções de tributos.</li>
<li><strong>Obrigações das partes:</strong> o que cada um deve fazer para o projeto andar e como funciona o aceite.</li>
<li><strong>Propriedade intelectual:</strong> quando os direitos sobre a criação passam ao cliente e o que permanece seu.</li>
<li><strong>Confidencialidade:</strong> quais informações ficam em sigilo, por quanto tempo e com quais exceções.</li>
<li><strong>LGPD:</strong> quem trata dados pessoais, para quê, como protege e o que fazer ao final.</li>
<li><strong>Rescisão:</strong> como uma parte avisa a outra e como fica o pagamento do que já foi feito.</li>
<li><strong>Responsabilidade:</strong> por quais danos cada parte responde e quais limites são possíveis.</li>
<li><strong>Independência:</strong> ausência de vínculo empregatício, sociedade ou exclusividade.</li>
<li><strong>Foro e assinatura:</strong> onde conflitos serão resolvidos, como o contrato é assinado e quais comunicações valem.</li>
</ol>`,
      },
      {
        id: 'escopo-prazo-e-pagamento',
        heading: 'Escopo, prazo e pagamento: onde nascem as disputas',
        html: `<p>Boa parte dos conflitos entre freelancer e cliente não é sobre má-fé, e sim sobre expectativa mal combinada. Por isso, escopo, prazo e pagamento merecem atenção especial.</p>
<p>No <strong>escopo</strong>, descreva os entregáveis e o que não está incluído. “Identidade visual” pode significar coisas muito diferentes: liste logotipo, versões, manual, aplicações e limite de revisões. Diga também que mudanças de escopo serão tratadas por aditivo escrito, com novo prazo e valor.</p>
<p>O <strong>prazo</strong> deve começar de uma referência concreta — a assinatura ou o envio completo dos materiais. Se a entrega depende de aprovações ou acessos do cliente, registre que atrasos nessas etapas prorrogam o prazo. Vale prever que, sem manifestação em tantos dias úteis, a entrega é considerada aprovada.</p>
<p>No <strong>pagamento</strong>, escreva valor total, entrada, parcelas, vencimentos e meio (Pix, transferência). Defina o atraso: multa, juros, correção e possibilidade de suspender o trabalho. Em relações de consumo, a multa moratória é limitada a 2% (CDC, art. 52, § 1º). Se houver retenção de ISS, IRRF ou contribuições, diga quem recolhe e como o valor é compensado, conforme o seu caso — confirme com a contabilidade.</p>`,
      },
      {
        id: 'propriedade-intelectual-e-dados',
        heading: 'Propriedade intelectual, confidencialidade e LGPD',
        html: `<p><strong>Propriedade intelectual.</strong> Em criações protegidas por direitos autorais (Lei 9.610/1998), como textos, artes, vídeos e layouts, o contrato deve dizer quando e como os direitos de uso passam ao cliente. A prática comum é condicionar a transferência ao pagamento integral. Deixe claro também o que já era seu antes do projeto ou vem de terceiros — bibliotecas, fontes, modelos e imagens licenciadas — e permanece de seus titulares, apenas licenciado para uso naquele entregável. Em software, entram as regras da Lei 9.609/1998. Descreva o que está sendo cedido em vez de escrever “todos os direitos”.</p>
<p><strong>Confidencialidade.</strong> Liste o tipo de informação protegida, o prazo do sigilo e as exceções (domínio público, informação obtida legitimamente de terceiros, ordem legal). Se você envolve parceiros, o dever precisa alcançá-los.</p>
<p><strong>LGPD.</strong> Se o projeto envolve dados pessoais (leads, listas de clientes, currículos, dados de menores), diga quem decide as finalidades (controlador) e quem apenas trata em nome do outro (operador), qual base legal sustenta o uso, quais medidas de segurança são adotadas e como os dados serão devolvidos ou eliminados no fim. Incidentes relevantes devem ser comunicados. Em casos simples, um anexo de tratamento de dados resolve.</p>`,
      },
      {
        id: 'rescisao-responsabilidade-independencia',
        heading: 'Rescisão, responsabilidade, independência e foro',
        html: `<p><strong>Rescisão.</strong> O contrato deve dizer com quanto aviso prévio qualquer parte pode encerrá-lo e o que acontece com o que já foi produzido. Em geral, o cliente paga pelo que foi executado até o aviso e você entrega o que já está pronto. Evite cláusula que permita cancelar sem pagar o que foi feito.</p>
<p><strong>Responsabilidade.</strong> Entre empresas, é comum limitar a responsabilidade ao valor do contrato e excluir danos indiretos, como lucros cessantes. Esses limites são interpretados caso a caso e costumam cair diante de dolo, culpa grave, violação de confidencialidade ou de propriedade intelectual. Em relações de consumo, a limitação é bem mais restrita: não se afasta a responsabilidade por vícios e danos previstos no CDC.</p>
<p><strong>Independência.</strong> A cláusula afirma que não há vínculo empregatício, sociedade ou exclusividade. Ela ajuda, mas não basta: se na prática você cumpre horário fixo, recebe ordens diretas e tem exclusividade, a relação pode ser descaracterizada. Preserve sua autonomia, com método, horários e meios próprios.</p>
<p><strong>Foro.</strong> Em contratos entre empresas, a eleição do foro é admitida, desde que escrita e clara. Se o cliente for consumidor, vale o foro do domicílio dele, como você verá a seguir.</p>`,
      },
      {
        id: 'cliente-consumidor',
        heading: 'E se o meu cliente for consumidor?',
        html: `<p>Se o cliente usa o serviço como destinatário final, a relação é de consumo e o Código de Defesa do Consumidor (Lei 8.078/1990) se aplica. Se você atende uma pessoa física em um serviço para uso dela, trate como consumidora, mesmo que ela seja autônoma ou sócia de uma empresa. A aplicação do CDC a pessoas jurídicas é controvertida e depende do caso concreto.</p>
<p>O que isso muda na prática:</p>
<ul>
<li><strong>Cláusulas abusivas são nulas.</strong> Não valem regras que afastem direitos do consumidor ou dificultem sua defesa, como obrigar o consumidor a litigar no seu foro.</li>
<li><strong>Foro do consumidor.</strong> Em regra, as ações em que o consumidor é autor podem correr no domicílio dele (CDC, art. 101, I).</li>
<li><strong>Arrependimento em até 7 dias.</strong> Em contratações fora do estabelecimento, como pela internet ou WhatsApp, o consumidor pode desistir em até 7 dias (CDC, art. 49), com devolução do valor, quando cabível.</li>
<li><strong>Informação clara.</strong> Descrição do serviço, prazo, preço, forma de pagamento e riscos conhecidos precisam ser fáceis de entender.</li>
<li><strong>Vícios e defeitos.</strong> O CDC prevê prazos e soluções que não podem ser zerados por contrato.</li>
</ul>
<p>Como o contrato é escrito por você, cláusulas que restrinjam direitos ou limitem responsabilidade tendem a ser lidas de forma restritiva em favor do consumidor. Mantenha o texto simples, não tente “blindar” o contrato contra o CDC e peça revisão profissional.</p>`,
      },
      {
        id: 'assinatura-eletronica',
        heading: 'Assinatura eletrônica e evidência do aceite',
        html: `<p>Contrato pode ser assinado à distância? Em geral, sim, mas vale entender os limites. A Medida Provisória 2.200-2/2001 reconhece mecanismos de assinatura eletrônica e cria a Infraestrutura de Chaves Públicas Brasileira (ICP-Brasil). A Lei 14.063/2020 organiza níveis de assinatura eletrônica — simples, avançada e qualificada — e regras de uso, inclusive na interação com entes públicos.</p>
<p>Isso não significa que qualquer clique resolve qualquer situação. A assinatura simples, como confirmar um aceite por e-mail ou plataforma, pode ser válida entre pessoas capazes e serve como indício de vontade, mas pode ser questionada. A assinatura qualificada, com certificado digital, oferece maior segurança. Alguns atos exigem forma específica ou reconhecimento de firma, conforme o tipo de contrato e a exigência do registro.</p>
<p>Se você coletar assinaturas online, prefira uma plataforma que registre a identidade do signatário, data e hora, código de verificação, o arquivo exato assinado e o histórico de eventos. Em contratos simples, assinatura física com testemunhas ainda funciona bem.</p>
<div class="callout"><strong>Na prática</strong><p>Guarde a versão final do contrato, o comprovante de envio, o aceite e os registros de comunicação. Em caso de dúvida, consulte um advogado ou advogada — o Freela Clara oferece o modelo, mas não valida sua assinatura.</p></div>`,
      },
      {
        id: 'erros-comuns-e-gerador',
        heading: 'Erros comuns e como usar o modelo do Freela Clara',
        html: `<p>Alguns tropeços aparecem com frequência nos contratos de freelancer:</p>
<ul>
<li><strong>Copiar e colar sem revisar.</strong> Modelo pronto não conhece seu projeto, seu cliente nem o seu risco.</li>
<li><strong>Escopo aberto.</strong> “Ajustes até ficar do jeito que o cliente quiser” é uma armadilha em favor do outro lado.</li>
<li><strong>Cláusula de foro em relação de consumo.</strong> Pode ser considerada abusiva e não impede o consumidor de processar no domicílio dele.</li>
<li><strong>Confidencialidade sem exceções e sem prazo definido.</strong> Pode criar obrigação maior do que o necessário ou ser inexigível.</li>
<li><strong>Falar de LGPD só por falar.</strong> Cláusula genérica não mostra quem trata dados, para quê e por quanto tempo.</li>
<li><strong>Assinar sem ler.</strong> Leia a versão final, inclusive dados, prazos e valores, antes de assinar.</li>
</ul>
<p>O <a href="/contrato">gerador de contrato do Freela Clara</a> reúne essas cláusulas em um modelo editável, com dados das partes, escopo, entregáveis, prazo, valor, forma de pagamento, revisões, foro e cidade de assinatura. Você preenche e visualiza o contrato na hora; o PDF completo faz parte do <a href="/pro">Freela Clara Pro</a>, com pagamento único de US$ 6,90 em USDC na rede Base, sem assinatura e sem login. Ainda assim, trate o resultado como ponto de partida e revise com um advogado ou advogada.</p>`,
      },
    ],
    faq: [
      {
        question: 'Contrato de prestação de serviços precisa de reconhecimento de firma?',
        answer:
          'Em regra, não. Entre pessoas capazes, o contrato pode ser assinado de forma física ou eletrônica, sem que o reconhecimento de firma seja condição geral de validade. Ele pode ser exigido em situações específicas, como registros ou determinados atos. O importante é guardar a versão final e identificar quem assinou, quando e qual documento foi assinado. Na dúvida, consulte um advogado ou advogada.',
      },
      {
        question: 'Posso usar o mesmo contrato com todos os clientes?',
        answer:
          'Pode usar o mesmo modelo como base, mas não sem adaptar. Escopo, entregáveis, prazo, preço, revisões, propriedade intelectual e foro precisam refletir cada projeto e cada cliente. Se o cliente for consumidor, os direitos do CDC e o foro do domicílio dele entram na conta. Um modelo bem editado reduz trabalho; um modelo copiado sem revisão cria risco.',
      },
      {
        question: 'O contrato garante que o cliente vai pagar?',
        answer:
          'Ele não garante o pagamento, mas é um documento importante para cobrar. Com escopo, valor, vencimentos e condições de atraso registrados, fica mais fácil negociar, cobrar formalmente e, se necessário, buscar seus direitos pelos meios cabíveis. Guarde também os comprovantes de entrega, as aprovações e as comunicações. Prevenir com entrada e pagamentos por etapa costuma ser mais eficaz do que só confiar no contrato.',
      },
      {
        question: 'Posso escolher o foro da minha cidade se o cliente for consumidor?',
        answer:
          'Em regra, não. Quando a relação é de consumo, as ações em que o consumidor é autor podem ser propostas no domicílio dele (CDC, art. 101, I), e cláusulas que dificultem sua defesa podem ser consideradas abusivas. Entre empresas, a escolha do foro é possível, desde que escrita e clara. Na dúvida, trate o cliente pessoa física como consumidor e peça orientação jurídica.',
      },
    ],
    relatedSlugs: ['como-calcular-preco-de-projeto', 'como-organizar-financas-de-freelancer'],
  },
];
