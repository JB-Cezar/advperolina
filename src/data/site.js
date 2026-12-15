// Dados centrais do site — edite aqui telefone, e-mail, endereço etc.
export const contato = {
  nome: 'Dra. Perolina Cezar Neta Crescêncio',
  nomeCurto: 'Dra. Perolina Crescêncio',
  subtitulo: 'Advocacia & Consultoria',
  oab: 'OAB/MT 24.216/O',
  telefone: '(65) 99256-3651',
  whatsapp: '5565992563651', // só números, com DDI + DDD
  email: 'contato@perolinacrescencio.adv.br', // TODO
  cidades: ['Cuiabá/MT', 'Primavera do Leste/MT'],
  horario: 'Seg. a Sex. — 08:00 às 18:00',
  instagram: 'https://instagram.com/',
}

// A foto da Dra. Perolina fica em src/assets/perolina.jpg (usada na seção Sobre).
// Atenção: a pessoa do banner de referência NÃO é a Dra. Perolina — não usar.
export const imagens = {
  hero: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=2000&q=80',
  banner: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=2000&q=80',
}

export const areas = [
  { titulo: 'Direito Bancário', icone: 'bank', texto: 'Defesa em ações de cobrança, execução e monitórias.' },
  { titulo: 'Gestão do Passivo Bancário', icone: 'handshake', texto: 'Renegociação e reestruturação de dívidas.' },
  { titulo: 'Revisão de Contratos', icone: 'contract', texto: 'Análise de juros, encargos e cláusulas abusivas.' },
  { titulo: 'Busca e Apreensão', icone: 'car', texto: 'Defesa em processos de veículos e máquinas.' },
  { titulo: 'Anulação de Leilões', icone: 'gavel', texto: 'Combate a irregularidades em leilões judiciais e extrajudiciais.' },
  { titulo: 'Direito Bancário Rural', icone: 'seedling', texto: 'Prorrogação de dívidas e operações de crédito rural.' },
  { titulo: 'Terceiro Setor', icone: 'people', texto: 'Assessoria jurídica a ONGs, Fundações e Associações (CEBAS, convênios, compliance).' },
  { titulo: 'Direito Empresarial', icone: 'building', texto: 'Soluções para empresas em relações com instituições financeiras.' },
]

export const diferenciais = [
  { titulo: 'Defesa estratégica do devedor', texto: 'Atuação técnica para proteger seu patrimônio frente a bancos e credores.' },
  { titulo: 'Atendimento personalizado', texto: 'Cada caso recebe análise própria, com comunicação clara em todas as etapas.' },
  { titulo: 'Foco no agronegócio', texto: 'Experiência com crédito rural e a realidade do produtor mato-grossense.' },
  { titulo: 'Atendimento online', texto: 'Consultas por vídeo e assinatura digital, de onde você estiver.' },
]

// Placeholder — substituir por artigos reais (ou integrar com um blog/CMS depois)
export const artigos = [
  { titulo: 'Juros abusivos: como identificar no seu contrato bancário', categoria: 'Direito Bancário', resumo: 'Entenda quais encargos podem ser revistos judicialmente e quando vale a pena agir.' },
  { titulo: 'Prorrogação de dívidas rurais: o que diz a lei', categoria: 'Crédito Rural', resumo: 'O produtor tem direito ao alongamento em casos de frustração de safra. Saiba como.' },
  { titulo: 'CEBAS: o que sua entidade precisa saber', categoria: 'Terceiro Setor', resumo: 'Requisitos, benefícios e cuidados para obter e manter a certificação.' },
]
