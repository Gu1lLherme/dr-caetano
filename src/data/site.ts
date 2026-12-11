// Dados do escritório. Itens marcados com `pendente: true` aguardam material do cliente
// (ver "Insumos pendentes" na especificação em .docs/).

export const escritorio = {
  nome: 'Caetano Advocacia',
  oab: 'OAB/SE Nº 7768',
  cidade: 'Aracaju/SE',
  atendimento: 'Atendimento presencial e digital',
  apresentacao: 'Orientação jurídica com responsabilidade, ética e compromisso.',
  whatsapp: '5579981368475',
  whatsappExibicao: '(79) 98136-8475',
  instagram: 'caetanoadvocaciaaracajuano',
  // Pendentes:
  email: '',
  endereco: '', // ex.: 'Rua X, 123, Sala 4 – Bairro, Aracaju/SE, CEP 49000-000'
  horario: '', // ex.: 'Segunda a sexta, das 8h às 18h'
};

export const mensagemInicial = 'Olá! Vim pelo site da Caetano Advocacia e gostaria de mais informações.';

export function linkWhatsApp(texto: string = mensagemInicial) {
  return `https://wa.me/${escritorio.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export type Area = { id: string; nome: string; descricao: string; icone: string };

// Descrições curtas, informativas e sem promessa de resultado (Provimento 205/2021). Aguardam aprovação do cliente.
export const areas: Area[] = [
  { id: 'previdenciario', nome: 'Direito Previdenciário', icone: 'escudo',
    descricao: 'Aposentadorias, benefícios por incapacidade, pensões e revisões junto ao INSS.' },
  { id: 'imobiliario', nome: 'Direito Imobiliário', icone: 'casa',
    descricao: 'Compra e venda, locação, regularização de imóveis e contratos imobiliários.' },
  { id: 'trabalhista', nome: 'Direito Trabalhista', icone: 'pasta',
    descricao: 'Orientação sobre relações de trabalho, direitos e deveres de empregados e empregadores.' },
  { id: 'criminal', nome: 'Direito Criminal', icone: 'balanca',
    descricao: 'Defesa técnica em inquéritos e processos criminais, com atenção às garantias legais.' },
  { id: 'consumidor', nome: 'Direito do Consumidor', icone: 'carrinho',
    descricao: 'Questões sobre compras, serviços, cobranças e contratos de consumo.' },
  { id: 'empresarial', nome: 'Direito Empresarial', icone: 'predio',
    descricao: 'Assessoria a empresas na constituição, nos contratos e na rotina jurídica do negócio.' },
  { id: 'civil-contratos', nome: 'Direito Civil e Contratos', icone: 'documento',
    descricao: 'Elaboração, revisão e análise de contratos e demais questões de direito civil.' },
];

export const servicosCorrespondente = [
  { nome: 'Diligências', descricao: 'Cópias, retirada de documentos e providências em cartórios e órgãos públicos.' },
  { nome: 'Audiências', descricao: 'Participação em audiências como advogado correspondente.' },
  { nome: 'Protocolos', descricao: 'Protocolo de petições e documentos em fóruns e repartições.' },
  { nome: 'Acompanhamento processual', descricao: 'Acompanhamento de andamentos e prazos, com retorno ao escritório contratante.' },
  { nome: 'Apoio a escritórios', descricao: 'Suporte a escritórios de outras cidades com demandas em Aracaju e região.' },
];

// Pendente: lista enviada pelo cliente.
export const formacao = {
  pendente: true,
  itens: [
    { titulo: 'Graduação em Direito', detalhe: 'Instituição e ano a informar' },
    { titulo: 'Especialização', detalhe: 'Área, instituição e ano a informar' },
    { titulo: 'Qualificações e cursos', detalhe: 'A informar' },
  ],
};

// Pendente: perguntas e respostas enviadas pelo cliente. Abaixo, sugestões provisórias.
export const faq = {
  pendente: true,
  itens: [
    { p: 'Como funciona o atendimento digital?',
      r: 'O primeiro contato pode ser feito pelo WhatsApp. A partir dele, combinamos o envio de documentos e, se necessário, uma reunião por vídeo ou presencial.' },
    { p: 'Preciso marcar horário para o atendimento presencial?',
      r: 'Sim. Entre em contato pelo WhatsApp para combinar o melhor dia e horário.' },
    { p: 'Quais documentos devo levar ao primeiro atendimento?',
      r: 'Documento de identificação e os papéis relacionados ao seu caso. Se tiver dúvidas, pergunte pelo WhatsApp antes do encontro.' },
    { p: 'Vocês atendem pessoas de fora de Aracaju?',
      r: 'Sim. O atendimento digital permite acompanhar pessoas de outras cidades, observadas as particularidades de cada caso.' },
    { p: 'O escritório atua como correspondente para outros escritórios?',
      r: 'Sim. Realizamos diligências, audiências, protocolos e acompanhamento processual em Aracaju e região.' },
  ],
};
