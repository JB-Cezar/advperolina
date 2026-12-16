// Dados centrais do site — edite aqui telefone, e-mail, endereço, textos etc.

export const contato = {
  nome: 'Perolina Cezar Crescêncio',
  titulo: 'Dra. Perolina Cezar Crescêncio',
  subtitulo: 'Advocacia & Consultoria',
  oab: 'OAB/MT 24.216/O',
  telefoneFixo: '(65) 3623-7787',
  telefone: '(65) 99256-3651',
  whatsapp: '5565992563651', // só números, com DDI + DDD
  mensagemWhatsapp: 'Olá, vim pelo site e gostaria de atendimento.',
  email: 'perolinacezar@gmail.com',
  instagram: 'https://instagram.com/dra.perolinacezaradv',
  instagramUser: '@dra.perolinacezaradv',
}

export const whatsappLink = `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(contato.mensagemWhatsapp)}`

export const unidades = [
  {
    nome: 'Cuiabá',
    tipo: 'Sede',
    endereco: 'Pç. Conde de Azambuja, 61 — Centro Norte',
    cidade: 'Cuiabá/MT — CEP 78005-090',
    mapa: 'Praça Conde de Azambuja, 61, Centro Norte, Cuiabá, MT, 78005-090',
  },
  {
    nome: 'Primavera do Leste',
    tipo: 'Escritório',
    endereco: 'Av. Paraná, 1740, Qd. 02, Lt. 102/A — Parque das Águas',
    cidade: 'Primavera do Leste/MT — CEP 78850-000',
    mapa: 'Avenida Paraná, 1740, Parque das Águas, Primavera do Leste, MT, 78850-000',
  },
]

export const mapaLink = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
export const mapaEmbed = (q) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`

// A foto da Dra. Perolina fica em src/assets/perolina.jpg.
// Atenção: a pessoa do banner de referência NÃO é a Dra. Perolina — não usar.
export const imagens = {
  hero: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=2000&q=80',
  banner: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=2000&q=80',
}

// Diferenciais — textos da própria Dra. Perolina (proposta de honorários)
export const diferenciais = [
  { titulo: 'Estratégia antes do processo', texto: 'Diagnóstico completo antes de qualquer medida, para escolher o caminho com melhor resultado.' },
  { titulo: 'Visual Law', texto: 'Relatórios, planilhas e peças visuais que tornam o caso claro para o cliente, o banco e o juiz.' },
  { titulo: 'Atendimento direto', texto: 'Contato próximo com a advogada responsável em todas as etapas.' },
]

// Especialidade: Gestão do Passivo Bancário
export const passivo = {
  servicos: [
    { titulo: 'Negociação extrajudicial', texto: 'Refinanciamento, carência e alongamento de operações, com propostas fundamentadas por linha de crédito.' },
    { titulo: 'Recuperação de valores', texto: 'Devolução de valores cobrados a maior e correção de encargos, tarifas e valores liberados.' },
    { titulo: 'Proteção patrimonial', texto: 'Blindagem contra o vencimento antecipado e defesa judicial quando necessária.' },
    { titulo: 'Gestão contínua', texto: 'Acompanhamento das operações, vencimentos e cobranças ao longo dos contratos.' },
  ],
  pontos: [
    'Bônus de adimplência do FCO não abatido nas parcelas',
    'Juros cobrados acima da taxa pactuada',
    'Diferença entre o valor contratado e o efetivamente creditado',
    'Seguros e produtos vinculados como condição para liberar o crédito',
    'Exigências de garantia impossíveis de cumprir',
    'Risco de vencimento antecipado cruzado entre contratos',
  ],
}

// Áreas de atuação (conforme a placa), agrupadas por público
export const publicos = [
  {
    titulo: 'Empresas e Agronegócio',
    icone: 'building',
    texto: 'Proteção do caixa, do crédito e do patrimônio de empresas e produtores rurais.',
    areas: ['Direito Bancário', 'Gestão do Passivo Bancário', 'Agronegócio', 'Regularização Fiduciária', 'Direito Empresarial', 'Direito Tributário', 'Direito do Trabalho (defesa de empresas)'],
  },
  {
    titulo: 'Pessoas e Famílias',
    icone: 'family',
    texto: 'Orientação próxima e clara para as questões que mais importam na sua vida.',
    areas: ['Direito de Família', 'Direito Civil', 'Direito do Consumidor', 'Direito Previdenciário', 'Direito Penal'],
  },
  {
    titulo: 'Terceiro Setor',
    icone: 'people',
    texto: 'Segurança jurídica para entidades sem fins lucrativos.',
    areas: ['ONGs, Fundações e Associações', 'CEBAS', 'Convênios e parcerias', 'Compliance'],
  },
]

export const etapas = [
  { titulo: 'Diagnóstico', texto: 'Análise dos contratos e documentos para entender o cenário completo.' },
  { titulo: 'Estratégia', texto: 'Plano de trabalho escrito, com caminhos possíveis e prazos claros.' },
  { titulo: 'Atuação', texto: 'Medidas extrajudiciais e judiciais, com cada minuta revisada antes da assinatura.' },
  { titulo: 'Acompanhamento', texto: 'Relatórios em linguagem simples e contato direto em todas as fases.' },
]

export const atuacao = [
  { estado: 'Mato Grosso', destaque: 'Sede em Cuiabá · Escritório em Primavera do Leste', cidades: 'Cuiabá, Rondonópolis, Primavera do Leste, Poxoréu, Pedra Preta e Nova Galileia' },
  { estado: 'Mato Grosso do Sul', cidades: 'Campo Grande, Paraíso das Águas e Chapadão do Sul' },
  { estado: 'Goiás', cidades: 'Goiânia' },
  { estado: 'Sul e Sudeste', cidades: 'Santa Catarina, Curitiba e São Paulo' },
]

export const faq = [
  { p: 'Como funciona a primeira consulta?', r: 'Você entra em contato pelo WhatsApp ou telefone, conta brevemente o seu caso e agendamos uma conversa, presencial ou por vídeo. Nela entendemos a situação e explicamos os caminhos possíveis.' },
  { p: 'Vocês atendem fora de Cuiabá?', r: 'Sim. Além da sede em Cuiabá e do escritório em Primavera do Leste, atuamos em outras cidades de MT, MS, GO, PR, SC e SP. Com o processo eletrônico, é possível atuar em todos os tribunais do país.' },
  { p: 'O que levar para a análise de um contrato bancário?', r: 'Os contratos ou cédulas de crédito, extratos da operação, comprovantes de pagamento, apólices de seguro vinculadas e eventuais notificações do banco. Se não tiver tudo, não tem problema: orientamos como solicitar.' },
  { p: 'Estou com parcelas em dia. Ainda assim vale a pena revisar?', r: 'Sim. Estar em dia é uma vantagem na negociação, e a revisão pode identificar cobranças indevidas e oportunidades de reorganizar o crédito antes que o caixa aperte.' },
  { p: 'O atendimento pode ser online?', r: 'Sim. Reuniões por vídeo, envio de documentos e assinatura digital permitem acompanhar todo o caso de onde você estiver.' },
]
