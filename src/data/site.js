// Dados e textos do site — conforme o "Modelo do Site PC Advocacia" (dez/2026).
// Textos observam o Código de Ética da OAB e o Provimento nº 205/2021:
// publicidade informativa, sem promessa de resultado, sem valores e sem casos concretos.

export const contato = {
  marca: 'Dra. Perolina Crescêncio',
  subtitulo: 'Advocacia & Consultoria',
  nomeCompleto: 'Perolina Cezar Neta Crescêncio',
  oab: 'OAB/MT 24.216/O',
  telefone: '(65) 99256-3651',
  telefoneFixo: '(65) 3623-7787',
  whatsapp: '5565992563651', // só números, com DDI + DDD
  mensagemWhatsapp: 'Olá, vim pelo site e gostaria de atendimento.',
  // O modelo prevê contato@perolinacrescencio.adv.br — trocar aqui quando o domínio estiver ativo.
  email: 'advperolinacezar@gmail.com',
  horario: 'Segunda a sexta, das 8h às 18h',
  horarioCurto: 'Seg. a sex., 8h às 18h',
  instagram: 'https://instagram.com/dra.perolinacezaradv',
  instagramUser: '@dra.perolinacezaradv',
  lattes: 'http://lattes.cnpq.br/3978947861815646',
}

export const whatsappLink = `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(contato.mensagemWhatsapp)}`

export const unidades = [
  {
    nome: 'Cuiabá/MT',
    tipo: 'Sede',
    endereco: 'Rua Praça Conde de Azambuja, 61',
    bairro: 'Centro Norte · CEP 78.005-090',
    mapa: 'Praça Conde de Azambuja, 61, Centro Norte, Cuiabá, MT, 78005-090',
  },
  {
    nome: 'Primavera do Leste/MT',
    tipo: 'Escritório',
    endereco: 'Av. Paraná, 1.740, Qd. 02, Lt. 102/A',
    bairro: 'Parque das Águas · CEP 78.850-000',
    mapa: 'Avenida Paraná, 1740, Parque das Águas, Primavera do Leste, MT, 78850-000',
  },
]

export const mapaLink = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
export const mapaEmbed = (q) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`

// Seção 02 · Sobre — faixa de credenciais
export const credenciais = [
  { titulo: 'OAB/MT 24.216/O', texto: 'Inscrição na Ordem dos Advogados do Brasil, Seccional de Mato Grosso' },
  { titulo: 'Desde 2010', texto: 'Graduada em Direito pelo Centro Universitário Cândido Rondon (Unirondon)' },
  { titulo: 'Duas unidades', texto: 'Cuiabá e Primavera do Leste, com atuação em MT, MS, GO, PR, SC e SP' },
  { titulo: 'Processo eletrônico', texto: 'Atuação em tribunais de todo o país por meio dos sistemas eletrônicos' },
]

// Seção 02 · Sobre — atuação institucional
// TODO: confirmar com a advogada a descrição da atuação no Instituto Kurâdomôdo.
export const atuacaoInstitucional = [
  { titulo: 'ABMCJ/MT', texto: 'Secretária-Adjunta da Diretoria Executiva, triênio 2026-2029' },
  { titulo: 'CMDCA', texto: 'Conselheira do Conselho Municipal dos Direitos da Criança e do Adolescente' },
  { titulo: 'Diagnóstico Precoce do Câncer Infanto-Juvenil', texto: 'Coordenadora técnica e docente por dois anos' },
  { titulo: 'AACC-MT', texto: 'Procuradora Jurídica da Associação de Amigos da Criança com Câncer de Mato Grosso' },
  { titulo: 'Instituto Kurâdomôdo', texto: 'Atuação institucional em cultura e sustentabilidade' },
]

// Seção 03 · Áreas de atuação (12 áreas agrupadas por público)
export const publicos = [
  {
    titulo: 'Empresas e Agronegócio',
    icone: 'building',
    texto: 'Para empresas, produtores rurais e seus garantidores.',
    areas: [
      'Direito Bancário e gestão do passivo',
      'Agronegócio e crédito rural',
      'Regularização fiduciária e leilões',
      'Direito Empresarial e contratos',
      'Direito Tributário',
      'Direito do Trabalho (empresas)',
    ],
  },
  {
    titulo: 'Pessoas e Famílias',
    icone: 'heart',
    texto: 'Para quem precisa proteger direitos, patrimônio e vínculos familiares.',
    areas: [
      'Direito de Família e Sucessões',
      'Direito Civil e indenizações',
      'Direito do Consumidor',
      'Direito Previdenciário',
      'Direito do Trabalho',
      'Direito Penal',
    ],
  },
  {
    titulo: 'Terceiro Setor',
    icone: 'sparkle',
    texto: 'Para ONGs, fundações, associações e institutos.',
    areas: [
      'Constituição, estatutos e atas',
      'CEBAS e certificações',
      'Convênios, parcerias e prestação de contas',
      'Compliance e governança',
      'Regularização imobiliária de entidades',
      'Contratos com fornecedores',
    ],
  },
]

// Seção 04 · Como trabalho
export const etapas = [
  { titulo: 'Diagnóstico', texto: 'Leitura completa de contratos, extratos e documentos, com mapa de riscos e prazos.' },
  { titulo: 'Estratégia', texto: 'Plano escrito com as alternativas possíveis, vantagens, riscos e cronograma.' },
  { titulo: 'Atuação', texto: 'Negociação extrajudicial e, quando necessário, medidas judiciais.' },
  { titulo: 'Acompanhamento', texto: 'Relatórios periódicos em linguagem simples, com cada andamento explicado.' },
]

export const citacao = 'Quem entende a própria situação jurídica decide melhor. Por isso, cada documento que entrego é feito para ser compreendido.'

// Seção 06 · Onde atuamos
export const atuacao = [
  { estado: 'Mato Grosso', cidades: 'Cuiabá, Primavera do Leste, Rondonópolis, Poxoréu, Pedra Preta e Nova Galileia' },
  { estado: 'Mato Grosso do Sul', cidades: 'Campo Grande, Paraíso das Águas e Chapadão do Sul' },
  { estado: 'Goiás', cidades: 'Goiânia' },
  { estado: 'Sul e Sudeste', cidades: 'Curitiba, Santa Catarina e São Paulo' },
]

// Seção 07 · Artigos — só publicar com os textos completos prontos (ver App.jsx)
export const artigos = [
  {
    categoria: 'Direito Bancário',
    titulo: 'Prorrogação de parcelas: quando a empresa pode pedir ao banco',
    resumo: 'Linhas como FCO, BNDES e programas com garantia de fundos públicos têm regras próprias de carência e reprogramação. Entenda quais documentos o banco costuma pedir e por que o pedido deve ser feito antes do vencimento.',
    leitura: 'Leitura de 5 minutos',
  },
  {
    categoria: 'Crédito Rural',
    titulo: 'Prorrogação e alongamento da dívida rural: o que diz a regulamentação',
    resumo: 'O Manual de Crédito Rural prevê hipóteses em que o produtor pode pedir a prorrogação e o alongamento das parcelas, como frustração de safra e dificuldade de comercialização. Veja os requisitos e como reunir as provas.',
    leitura: 'Leitura de 6 minutos',
  },
  {
    categoria: 'Terceiro Setor',
    titulo: 'Prestação de contas de convênios: os erros mais comuns',
    resumo: 'Documentos fora do prazo, despesas sem nexo com o plano de trabalho e alterações não autorizadas estão entre os pontos que mais geram glosas. Saiba como organizar a prestação de contas desde o início do projeto.',
    leitura: 'Leitura de 5 minutos',
  },
]

// Seção 08 · Perguntas frequentes
export const faq = [
  { p: 'Como funciona o primeiro atendimento?', r: 'O primeiro contato serve para entender a sua necessidade e indicar os documentos necessários. A análise jurídica é feita a partir da documentação, e as condições de contratação são apresentadas por escrito antes do início dos trabalhos.' },
  { p: 'O escritório atende fora de Cuiabá?', r: 'Sim. Além de Cuiabá e Primavera do Leste, há atuação em outras cidades de Mato Grosso, Mato Grosso do Sul, Goiás, Paraná, Santa Catarina e São Paulo, presencialmente ou por meio do processo eletrônico.' },
  { p: 'Quais documentos levar para a análise de um contrato bancário?', r: 'Em geral, o contrato ou a cédula de crédito, os aditivos, os extratos da operação e da conta corrente e os comprovantes de pagamento. A lista final depende de cada caso.' },
  { p: 'O atendimento pode ser on-line?', r: 'Sim. Reuniões por vídeo, envio de documentos digitais e assinatura eletrônica de contratos e procurações.' },
  // TODO: as duas respostas abaixo não vieram no modelo — revisar com a advogada.
  { p: 'O escritório atende entidades sem fins lucrativos?', r: 'Sim. O escritório presta assessoria a ONGs, fundações, associações e institutos, em temas como estatutos e atas, certificações como o CEBAS, convênios e prestação de contas, compliance e governança.' },
  { p: 'Como acompanho o andamento do meu caso?', r: 'Por relatórios periódicos em linguagem simples e por contato direto com a advogada responsável. Cada andamento relevante é explicado, com o que foi feito e quais são os próximos passos.' },
]

export const assuntos = ['Empresas e Agronegócio', 'Pessoas e Famílias', 'Terceiro Setor']
