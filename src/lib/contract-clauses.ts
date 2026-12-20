import type { ContractData, Profile } from './documents';
import { parseDeliverables, providerDisplayName } from './documents';
import { amountInWordsBRL, capitalizeFirst, formatBRL, formatDateBR } from './money';

export interface ContractClause {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

function contractPartyName(profile: Profile): string {
  const brand = profile.businessName.trim();
  const person = profile.name.trim();
  if (brand && person && brand.toLowerCase() !== person.toLowerCase()) return `${brand} (${person})`;
  return brand || person;
}

function sentence(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  const withPeriod = /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
  return capitalizeFirst(withPeriod);
}

/**
 * Cláusulas do modelo de contrato de prestação de serviços de Freela Clara.
 * É um ponto de partida editável, não um parecer jurídico. O texto evita
 * promessas absolutas e ressalva direitos do consumidor quando aplicáveis.
 */
export function buildContractClauses(_profile: Profile, data: ContractData): ContractClause[] {
  const valueWords = amountInWordsBRL(data.totalValue);
  const deliverables = parseDeliverables(data.deliverables);
  const revisions = data.revisions.trim() || 'duas rodadas de ajustes sobre o escopo contratado';
  const paymentTerms = sentence(data.paymentTerms);
  const projectDescription = data.projectDescription.trim();
  const descriptionParagraphs = projectDescription
    .split(/\n{2,}/)
    .map((part) => part.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean);

  const clauses: ContractClause[] = [];

  clauses.push({
    title: 'Do objeto',
    paragraphs: [
      `O presente contrato tem por objeto a prestação dos serviços de ${data.projectTitle.trim()}, conforme o escopo e os entregáveis descritos neste instrumento e na proposta comercial aceita pelas partes.`,
      ...descriptionParagraphs,
    ],
    bullets: deliverables.length
      ? [`Entregáveis incluídos:`, ...deliverables.map((item) => `${item}`), `Serviços não descritos neste contrato ou em proposta aceita não estão incluídos, salvo ajuste escrito entre as partes.`]
      : [`Serviços não descritos neste contrato ou em proposta aceita não estão incluídos, salvo ajuste escrito entre as partes.`],
  });

  clauses.push({
    title: 'Do prazo e das revisões',
    paragraphs: [
      `Os serviços terão início em ${formatDateBR(data.startDate)} e prazo de entrega previsto para ${formatDateBR(data.deadline)}. Os prazos ficam condicionados ao envio tempestivo, pelo CONTRATANTE, de materiais, acessos, aprovações e informações necessárias à execução. Atrasos imputáveis ao CONTRATANTE prorrogam o prazo na mesma proporção, mediante comunicação entre as partes.`,
      `Estão incluídas ${revisions}. Ajustes que alterem o escopo, o volume de trabalho ou os entregáveis dependem de novo orçamento e de aceite escrito, podendo impactar prazo e valor.`,
    ],
  });

  clauses.push({
    title: 'Do preço e da forma de pagamento',
    paragraphs: [
      `Pelos serviços, o CONTRATANTE pagará à CONTRATADA o valor total de ${formatBRL(data.totalValue)} (${valueWords}), nas seguintes condições: ${paymentTerms}`,
      `Os pagamentos deverão ser realizados em conta bancária ou chave Pix de titularidade da CONTRATADA, conforme dados informados na proposta ou na nota fiscal. O atraso no pagamento sujeita o CONTRATANTE ao pagamento de multa de 2% (dois por cento) sobre o valor devido, juros de mora de 1% (um por cento) ao mês, calculados pro rata die, e correção monetária, sem prejuízo da suspensão dos serviços e das demais medidas cabíveis.`,
    ],
  });

  clauses.push({
    title: 'Das obrigações da contratada',
    paragraphs: [
      `A CONTRATADA obriga-se a executar os serviços com autonomia técnica, zelo profissional e qualidade compatível com o escopo contratado, utilizando recursos próprios e profissionais habilitados quando necessário.`,
      `Compete à CONTRATADA comunicar ao CONTRATANTE, tão logo tome conhecimento, qualquer fato que possa comprometer o prazo ou a qualidade das entregas, bem como manter sigilo sobre as informações a que tiver acesso.`,
    ],
  });

  clauses.push({
    title: 'Das obrigações do contratante',
    paragraphs: [
      `O CONTRATANTE obriga-se a fornecer à CONTRATADA, em tempo hábil, todas as informações, materiais, acessos, senhas e aprovações necessários à execução dos serviços, bem como indicar um responsável para centralizar as comunicações e aprovações.`,
      `O CONTRATANTE declara ser titular ou possuir autorização para uso de todos os conteúdos, marcas, imagens e dados que fornecer à CONTRATADA, respondendo por eventuais reclamações de terceiros relacionadas a esses materiais.`,
      `As entregas serão consideradas aprovadas se o CONTRATANTE não apresentar manifestação fundamentada em até 5 (cinco) dias úteis contados do recebimento, sem prejuízo do direito de apontar defeitos ou solicitar ajustes dentro do escopo contratado.`,
    ],
  });

  clauses.push({
    title: 'Da propriedade intelectual e do portfólio',
    paragraphs: [
      `Após o pagamento integral dos valores previstos neste contrato, a CONTRATADA cede ao CONTRATANTE os direitos patrimoniais de uso sobre os entregáveis criados especificamente para este projeto, limitados às finalidades e ao prazo de exploração indicados neste instrumento ou na proposta.`,
      `Elementos pré-existentes utilizados na execução dos serviços — como bibliotecas, componentes, modelos, métodos e ferramentas próprias — permanecem de titularidade da CONTRATADA ou de seus respectivos titulares, sendo licenciados ao CONTRATANTE de forma não exclusiva e limitada ao uso dos entregáveis.`,
      `Salvo vedação expressa e por escrito do CONTRATANTE, a CONTRATADA poderá exibir o trabalho em seu portfólio e em materiais de divulgação profissional, sem revelar informações confidenciais.`,
    ],
  });

  clauses.push({
    title: 'Da confidencialidade',
    paragraphs: [
      `Cada parte obriga-se a manter em sigilo as informações confidenciais da outra a que tiver acesso em razão deste contrato, utilizando-as exclusivamente para a sua execução e adotando cautela equivalente à empregada com suas próprias informações sensíveis.`,
      `Não são consideradas confidenciais as informações de domínio público, aquelas obtidas de forma lícita de terceiros ou cuja divulgação seja exigida por lei ou autoridade competente. A obrigação de sigilo permanece por 2 (dois) anos após o término deste contrato, sem prejuízo dos prazos legais aplicáveis.`,
    ],
  });

  clauses.push({
    title: 'Da proteção de dados pessoais',
    paragraphs: [
      `As partes comprometem-se a observar a Lei nº 13.709/2018 (LGPD) e a utilizar os dados pessoais compartilhados exclusivamente para a execução deste contrato e das finalidades informadas ao titular, adotando medidas técnicas e administrativas adequadas para protegê-los.`,
      `Quando uma parte tratar dados pessoais em nome da outra, atuará conforme instruções documentadas e apenas na medida necessária à prestação dos serviços, comunicando incidentes de segurança relevantes e eliminando ou devolvendo os dados ao término, salvo hipótese de guarda obrigatória por lei ou regulamento.`,
    ],
  });

  clauses.push({
    title: 'Da rescisão',
    paragraphs: [
      `Qualquer parte poderá rescindir este contrato mediante aviso prévio por escrito de 15 (quinze) dias. A rescisão imotivada não afasta o direito da CONTRATADA ao recebimento proporcional pelos serviços já executados e pelas etapas em andamento, nem obriga à devolução de valores referentes a entregas já realizadas e aprovadas.`,
      `O descumprimento de obrigação relevante deste contrato, não sanado em até 10 (dez) dias após notificação escrita, autoriza a parte prejudicada a rescindir o contrato, sem prejuízo das perdas e danos cabíveis e das cláusulas que devam permanecer vigentes, como confidencialidade e propriedade intelectual.`,
    ],
  });

  clauses.push({
    title: 'Da responsabilidade',
    paragraphs: [
      `Cada parte responde pelos atos e omissões que praticar com dolo ou culpa. A CONTRATADA não responde por lucros cessantes, perda de oportunidade ou danos indiretos decorrentes de fatos alheios ao escopo contratado, de informações ou materiais fornecidos pelo CONTRATANTE ou de serviços de terceiros por ela não contratados.`,
      `Na máxima extensão permitida pela lei aplicável, a responsabilidade total da CONTRATADA fica limitada aos valores efetivamente pagos pelo CONTRATANTE em razão deste contrato. Em relações de consumo, permanecem assegurados os direitos previstos no Código de Defesa do Consumidor, que prevalecerão sobre esta cláusula quando aplicáveis.`,
    ],
  });

  clauses.push({
    title: 'Da independência das partes',
    paragraphs: [
      `As partes atuam de forma independente e autônoma. Este contrato não cria vínculo empregatício, sociedade, representação comercial, agência, franquia ou exclusividade entre as partes, nem subordinação hierárquica, sendo a CONTRATADA responsável por seus próprios custos, equipamentos, tributos e encargos decorrentes de sua atividade.`,
    ],
  });

  clauses.push({
    title: 'Das comunicações, assinaturas eletrônicas e disposições gerais',
    paragraphs: [
      `As comunicações relativas a este contrato poderão ser feitas pelos e-mails e canais de mensagem informados pelas partes, que se comprometem a confirmar o recebimento de avisos relevantes.`,
      `O contrato poderá ser assinado de forma física ou eletrônica, inclusive por plataformas de assinatura digital, nos termos da Medida Provisória nº 2.200-2/2001 e da Lei nº 14.063/2020, sendo válidas as assinaturas assim realizadas.`,
      `Este instrumento, em conjunto com a proposta aceita e seus anexos, representa o acordo integral entre as partes quanto ao objeto e substitui entendimentos anteriores. Tolerância quanto ao descumprimento de qualquer obrigação não constitui renúncia nem novação. A eventual nulidade de uma cláusula não afeta as demais, que permanecem válidas e eficazes.`,
      `Aplicam-se as leis da República Federativa do Brasil. Em relações de consumo, ficam ressalvados os direitos do CONTRATANTE previstos no Código de Defesa do Consumidor e a competência do foro de seu domicílio.`,
    ],
  });

  clauses.push({
    title: 'Do foro',
    paragraphs: [
      `Para dirimir controvérsias oriundas deste contrato, as partes elegem o foro da comarca de ${data.forumCity.trim()}, com renúncia a qualquer outro, por mais privilegiado que seja, ressalvada a competência legalmente estabelecida em favor do consumidor ou de outra parte hipossuficiente.`,
    ],
  });

  return clauses;
}

export function contractPartyLabel(profile: Profile): string {
  return contractPartyName(profile) || providerDisplayName(profile);
}
