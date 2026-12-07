// Dados centrais do site — edite aqui telefone, e-mail, endereço etc.
export const contato = {
  nome: 'Dra. Perolina Cezar Neta Crescêncio',
  nomeCurto: 'Dra. Perolina Crescêncio',
  subtitulo: 'Advocacia & Consultoria',
  oab: 'OAB/MT 00.000', // TODO: número real da OAB
  telefone: '(65) 9 9999-0000', // TODO: número real
  whatsapp: '5565999990000', // só números, com DDI + DDD — TODO
  email: 'contato@perolinacrescencio.adv.br', // TODO
  cidades: ['Cuiabá/MT', 'Primavera do Leste/MT'],
  horario: 'Seg. a Sex. — 08:00 às 18:00',
  instagram: 'https://instagram.com/',
}

// Imagens sem pessoas (a foto do banner de referência NÃO é da Dra. Perolina).
// Quando houver foto profissional dela, troque `sobre` pelo arquivo em src/assets.
export const imagens = {
  hero: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=2000&q=80',
  banner: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=2000&q=80',
  sobre: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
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
