/* ==========================================================================
   O CIDADÃO v4.0 — Fonte Única de Dados (data.js)
   Compatível com file:// local e deploy estático no Netlify.
   Para atualizar datas, pautas, glossário ou estados, edite apenas este arquivo.
   ========================================================================== */
window.OC_DATA = (function () {
  "use strict";

  const META = {
    version: "4.0",
    cycle: "2027",
    updatedAt: "2026-12-06",
    title: "O Cidadão · Guia Prático de Controle Social e Ação Cívica"
  };

  /* 1. DIRETÓRIO DAS 27 UFs (Localizador Cívico Municipal e Estadual) */
  const UFS = {
    AC: { nome: "Acre", capital: "Rio Branco", tce: "https://tceac.tc.br", mpe: "https://www.mpac.mp.br", tcm: null },
    AL: { nome: "Alagoas", capital: "Maceió", tce: "https://www.tceal.tc.br", mpe: "https://www.mpal.mp.br", tcm: null },
    AP: { nome: "Amapá", capital: "Macapá", tce: "https://www.tce.ap.gov.br", mpe: "https://www.mpap.mp.br", tcm: null },
    AM: { nome: "Amazonas", capital: "Manaus", tce: "https://www2.tce.am.gov.br", mpe: "https://www.mpam.mp.br", tcm: null },
    BA: { nome: "Bahia", capital: "Salvador", tce: "https://www.tce.ba.gov.br", mpe: "https://www.mpba.mp.br", tcm: "https://www.tcm.ba.gov.br", tcmScope: "estado" },
    CE: { nome: "Ceará", capital: "Fortaleza", tce: "https://www.tce.ce.gov.br", mpe: "https://www.mpce.mp.br", tcm: null },
    DF: { nome: "Distrito Federal", capital: "Brasília", tce: "https://www.tc.df.gov.br", mpe: "https://www.mpdft.mp.br", tcm: null },
    ES: { nome: "Espírito Santo", capital: "Vitória", tce: "https://www.tcees.tc.br", mpe: "https://www.mpes.mp.br", tcm: null },
    GO: { nome: "Goiás", capital: "Goiânia", tce: "https://portal.tce.go.gov.br", mpe: "https://www.mpgo.mp.br", tcm: "https://www.tcmgo.tc.br", tcmScope: "estado" },
    MA: { nome: "Maranhão", capital: "São Luís", tce: "https://www.tce.ma.gov.br", mpe: "https://www.mpma.mp.br", tcm: null },
    MT: { nome: "Mato Grosso", capital: "Cuiabá", tce: "https://www.tce.mt.gov.br", mpe: "https://www.mpmt.mp.br", tcm: null },
    MS: { nome: "Mato Grosso do Sul", capital: "Campo Grande", tce: "https://www.tce.ms.gov.br", mpe: "https://www.mpms.mp.br", tcm: null },
    MG: { nome: "Minas Gerais", capital: "Belo Horizonte", tce: "https://www.tce.mg.gov.br", mpe: "https://www.mpmg.mp.br", tcm: null },
    PA: { nome: "Pará", capital: "Belém", tce: "https://www.tcepa.tc.br", mpe: "https://www2.mppa.mp.br", tcm: "https://www.tcm.pa.gov.br", tcmScope: "estado" },
    PB: { nome: "Paraíba", capital: "João Pessoa", tce: "https://tce.pb.gov.br", mpe: "https://www.mppb.mp.br", tcm: null },
    PR: { nome: "Paraná", capital: "Curitiba", tce: "https://www1.tce.pr.gov.br", mpe: "https://mppr.mp.br", tcm: null },
    PE: { nome: "Pernambuco", capital: "Recife", tce: "https://www.tcepe.tc.br", mpe: "https://portal.mppe.mp.br", tcm: null },
    PI: { nome: "Piauí", capital: "Teresina", tce: "https://www.tcepi.tc.br", mpe: "https://www.mppi.mp.br", tcm: null },
    RJ: { nome: "Rio de Janeiro", capital: "Rio de Janeiro", tce: "https://www.tcerj.tc.br", mpe: "https://www.mprj.mp.br", tcm: "https://www.tcmrio.tc.br", tcmScope: "capital" },
    RN: { nome: "Rio Grande do Norte", capital: "Natal", tce: "https://www.tce.rn.gov.br", mpe: "https://www.mprn.mp.br", tcm: null },
    RS: { nome: "Rio Grande do Sul", capital: "Porto Alegre", tce: "https://portal.tce.rs.gov.br", mpe: "https://www.mprs.mp.br", tcm: null },
    RO: { nome: "Rondônia", capital: "Porto Velho", tce: "https://tcero.tc.br", mpe: "https://www.mpro.mp.br", tcm: null },
    RR: { nome: "Roraima", capital: "Boa Vista", tce: "https://www.tcerr.tc.br", mpe: "https://www.mprr.mp.br", tcm: null },
    SC: { nome: "Santa Catarina", capital: "Florianópolis", tce: "https://www.tcesc.tc.br", mpe: "https://www.mpsc.mp.br", tcm: null },
    SP: { nome: "São Paulo", capital: "São Paulo", tce: "https://www.tce.sp.gov.br", mpe: "https://www.mpsp.mp.br", tcm: "https://portal.tcm.sp.gov.br", tcmScope: "capital" },
    SE: { nome: "Sergipe", capital: "Aracaju", tce: "https://www.tce.se.gov.br", mpe: "https://www.mpse.mp.br", tcm: null },
    TO: { nome: "Tocantins", capital: "Palmas", tce: "https://www.tce.to.gov.br", mpe: "https://www.mpto.mp.br", tcm: null }
  };

  /* 2. TESTE DA CANETA (12 casos: 6 municipais, 3 compartilhados, 3 federais)
     Cada caso possui genPreset para passagem direta de estado ao Gerador. */
  const SCEN = [
    {
      esfera: "Municipal",
      q: "O posto de saúde do seu bairro está há 3 meses sem medicamentos básicos previstos na lista municipal.",
      a: "mun",
      x: "A atenção básica (UBS/postos) e o estoque local de medicamentos essenciais são geridos pela Secretaria Municipal de Saúde e pela Prefeitura.",
      f: "Peça via e-SIC/Ouvidoria municipal o estoque atual, a ata de compra vigente e o prazo de reposição. Leve cópia ao Conselho Municipal de Saúde.",
      genPreset: { nivel: "lai", alvo: "mun", pauta: "saude_mun" }
    },
    {
      esfera: "Municipal",
      q: "Sua rua recebeu recapeamento recente, mas o asfalto cedeu em menos de 60 dias e não há placa da obra.",
      a: "mun",
      x: "Contratos de pavimentação urbana, fiscalização de medição e garantia de obra viária local cabem à Prefeitura (Secretaria de Obras).",
      f: "Consulte o contrato no Portal da Transparência da prefeitura, fotografe com data e protocole pedido de acesso à medição e ao laudo de recebimento da obra.",
      genPreset: { nivel: "lai", alvo: "mun", pauta: "asfalto_mun" }
    },
    {
      esfera: "Compartilhado",
      q: "Uma creche municipal financiada com recurso federal (FNDE ou emenda) está parada há 14 meses, mesmo com verba já empenhada.",
      a: "amb",
      x: "Responsabilidade compartilhada: a União transfere o recurso, a emenda tem autoria parlamentar e a Prefeitura executa a licitação e a obra.",
      f: "Verifique o instrumento no Transferegov, confira os pagamentos na transparência da prefeitura e protocole pedidos separados (Fala.BR e e-SIC municipal).",
      genPreset: { nivel: "lai", alvo: "mun", pauta: "obras_mun" }
    },
    {
      esfera: "Municipal",
      q: "Faltam vagas em creche pública no seu bairro e a prefeitura não divulga a ordem da fila de espera.",
      a: "mun",
      x: "Educação infantil (creches e pré-escolas) é responsabilidade prioritária do Município; a transparência da fila é exigível pela LAI.",
      f: "Solicite via e-SIC municipal os critérios de prioridade e a fila anonimizada por unidade. Em caso de omissão prolongada, procure o Conselho Tutelar ou a Defensoria Pública.",
      genPreset: { nivel: "lai", alvo: "mun", pauta: "creche_mun" }
    },
    {
      esfera: "Federal",
      q: "O painel de votações registra voto contrário de um deputado federal a um projeto que ele defendeu publicamente em vídeo.",
      a: "leg",
      x: "Voto nominal em plenário ou comissão é ato individual do parlamentar no Legislativo federal. O contraste entre fala e voto é verificável em fonte primária.",
      f: "Guarde o link oficial do painel de votação com data e envie pergunta objetiva ao gabinete ou manifestação pública baseada no Sanduíche de Fatos.",
      genPreset: { nivel: "mail", alvo: "dep", pauta: "voto_pl" }
    },
    {
      esfera: "Municipal",
      q: "A Câmara de Vereadores aprova aumento do próprio subsídio ou alteração no plano diretor sem divulgar as atas e votos.",
      a: "mun",
      x: "Competência exclusiva do Legislativo Municipal (com sanção ou veto do Prefeito conforme o caso). Atas e votações são documentos públicos.",
      f: "Consulte o portal da Câmara Municipal, solicite a ata nominal via e-SIC legislativo e cobre os vereadores da comissão responsável.",
      genPreset: { nivel: "mail", alvo: "mun", pauta: "contrato_mun" }
    },
    {
      esfera: "Compartilhado",
      q: "O município recebeu uma transferência especial ('emenda Pix') e não publicou plano de trabalho nem objeto no Transferegov.",
      a: "amb",
      x: "Pela ADPF 854 (vigente desde 01/01/2026), emendas Pix exigem plano de trabalho, objeto e finalidade no Transferegov, envolvendo autor federal e prefeitura recebedora.",
      f: "Salve o print com URL e data, cobre a prefeitura via e-SIC e, persistindo a omissão, comunique ao TCE/TCM ou ao TCU.",
      genPreset: { nivel: "tc", alvo: "mun", pauta: "emendas" }
    },
    {
      esfera: "Municipal",
      q: "O ônibus da linha municipal atrasa diariamente e a prefeitura contratou a empresa sem publicar a planilha de custos da tarifa.",
      a: "mun",
      x: "Transporte coletivo intramunicipal, concessão de linhas e fiscalização de horários são competências diretas da Prefeitura.",
      f: "Peça via e-SIC municipal o contrato de concessão, a planilha tarifária e o relatório de multas aplicadas à concessionária nos últimos 6 meses.",
      genPreset: { nivel: "lai", alvo: "mun", pauta: "asfalto_mun" }
    },
    {
      esfera: "Federal",
      q: "O relatório setorial da Comissão Mista de Orçamento (CMO) reduz a dotação de saúde e amplia reservas de emendas no Orçamento da União.",
      a: "leg",
      x: "Alteração no projeto de lei orçamentária durante a tramitação é ato do Legislativo federal, com peso decisivo do relator setorial e do relator-geral.",
      f: "Envie manifestação técnica ao relator e aos líderes antes da votação do relatório, citando o número exato da programação orçamentária.",
      genPreset: { nivel: "cons", alvo: "rel", pauta: "loa27" }
    },
    {
      esfera: "Municipal",
      q: "Uma licitação de merenda escolar na sua cidade teve apenas um fornecedor com preço muito acima do praticado em municípios vizinhos.",
      a: "mun",
      x: "A compra de merenda escolar municipal (mesmo complementada por repasse do PNAE) é licitada e contratada pela Prefeitura, sob fiscalização do CAE e do TCE.",
      f: "Solicite via e-SIC a íntegra do processo licitatório e notas fiscais; acione o Conselho de Alimentação Escolar (CAE) e, com provas, represente ao TCE/MPE.",
      genPreset: { nivel: "lai", alvo: "mun", pauta: "contrato_mun" }
    },
    {
      esfera: "Federal",
      q: "Um decreto federal bloqueia ou limita o empenho de um programa previsto na Lei Orçamentária para cumprir a meta fiscal.",
      a: "exe",
      x: "A programação orçamentária e financeira (contingenciamento ou bloqueio) é formalizada por decreto do Poder Executivo federal.",
      f: "Verifique os anexos por ministério e solicite via Fala.BR os critérios técnicos adotados para o corte no programa acompanhado.",
      genPreset: { nivel: "lai", alvo: "exe", pauta: "loa27" }
    },
    {
      esfera: "Compartilhado",
      q: "Uma liminar do STF ou de um Tribunal de Justiça suspende a execução de uma lei aprovada pelo Legislativo.",
      a: "jud",
      x: "Decisão judicial pertence ao Poder Judiciário e não é revertida por decreto do Executivo nem por protesto genérico contra o prefeito ou ministério.",
      f: "Consulte o número do processo no site do tribunal para ler a decisão original e acompanhe eventuais recursos ou projetos de lei corretivos.",
      genPreset: { nivel: "cons", alvo: "dep", pauta: "voto_pl" }
    }
  ];

  /* 3. PORTAIS OFICIAIS (Organizados em 4 categorias orientadas à tarefa) */
  const TOOL_CATS = [
    { id: "", label: "Todos" },
    { id: "dinheiro", label: "Dinheiro, obras e emendas" },
    { id: "votacoes", label: "Votações e mandatos" },
    { id: "protocolar", label: "Protocolar e denunciar" },
    { id: "dados", label: "Dados abertos e APIs (técnico)" }
  ];

  const TOOLS = [
    { n: "Radar da Transparência Pública (Atricon)", u: "https://radardatransparencia.atricon.org.br", d: "Diretório nacional oficial dos Tribunais de Contas com acesso direto aos portais de transparência de prefeituras e câmaras municipais.", cat: "dinheiro", tags: ["municipal", "transparência", "tce"], c: "RT", local: true },
    { n: "Transferegov.br", u: "https://www.gov.br/transferegov/", d: "Acompanhe convênios federais no seu município e os planos de trabalho obrigatórios das emendas Pix (ADPF 854).", cat: "dinheiro", tags: ["emendas", "municipal", "obras"], c: "TF", local: true },
    { n: "Fala.BR — LAI e Ouvidoria", u: "https://falabr.cgu.gov.br", d: "Canal oficial para pedidos de acesso à informação (prazo legal 20+10 dias) e ouvidorias — inclui centenas de prefeituras integradas.", cat: "protocolar", tags: ["lai", "ouvidoria", "sigilo", "municipal"], c: "FB", local: true },
    { n: "Portal da Transparência — Governo Federal", u: "https://www.portaltransparencia.gov.br", d: "Consulta central de despesas, repasses para municípios, emendas, convênios e contratos federais.", cat: "dinheiro", tags: ["orçamento", "emendas", "repasses"], c: "PT" },
    { n: "Transparência de Emendas (ADPF 854)", u: "https://portaldatransparencia.gov.br/emendas/adpf854", d: "Painel dedicado ao rastreamento de emendas parlamentares conforme determinação do STF.", cat: "dinheiro", tags: ["emendas", "adpf 854", "rastreio"], c: "AD" },
    { n: "SIGA Brasil (Senado Federal)", u: "https://www12.senado.leg.br/orcamento/sigabrasil", d: "Painéis do Orçamento da União: compare autorizado, empenhado, liquidado e pago por programa ou estado.", cat: "dinheiro", tags: ["orçamento", "execução", "senado"], c: "SG" },
    { n: "Tesouro Transparente", u: "https://www.tesourotransparente.gov.br", d: "Relatórios fiscais oficiais, transferências constitucionais a estados e municípios e execução do Tesouro.", cat: "dinheiro", tags: ["fiscal", "municipal", "dados"], c: "TT" },
    { n: "Orçamento 2027 (Congresso Nacional)", u: "https://www.congressonacional.leg.br/web/orcamento/acompanhe/orcamento-anual/-/loa/2027", d: "Tramitação, relatórios setoriais e parecer final da LOA e LDO de 2027 na CMO.", cat: "votacoes", tags: ["loa", "ldo", "cmo"], c: "LO" },
    { n: "Deputados — Câmara dos Deputados", u: "https://www.camara.leg.br/deputados", d: "Lista de deputados por estado com contato de gabinete, presença e gastos detalhados da Cota Parlamentar (CEAP).", cat: "votacoes", tags: ["câmara", "cota", "mandatos"], c: "DE" },
    { n: "Painel de Votações — Câmara", u: "https://www.camara.leg.br/internet/votacao/", d: "Registro nominal oficial de como cada deputado votou em plenário.", cat: "votacoes", tags: ["votações", "câmara", "prova"], c: "PV" },
    { n: "Senadores — Senado Federal", u: "https://www25.senado.leg.br/web/senadores/em-exercicio", d: "Senadores em exercício, votações nominais, comissões e gastos de gabinete.", cat: "votacoes", tags: ["senado", "votações", "mandatos"], c: "SN" },
    { n: "e-Cidadania (Senado Federal)", u: "https://www12.senado.leg.br/ecidadania", d: "Consultas públicas oficiais, audiências interativas e envio de sugestões legislativas.", cat: "protocolar", tags: ["consulta", "participação", "senado"], c: "EC" },
    { n: "e-Democracia (Câmara dos Deputados)", u: "https://edemocracia.camara.leg.br", d: "Participe de audiências públicas interativas e envie perguntas diretamente às comissões.", cat: "protocolar", tags: ["audiência", "participação", "câmara"], c: "ED" },
    { n: "Ouvidoria do TCU", u: "https://portal.tcu.gov.br/ouvidoria/", d: "Comunicação de irregularidades envolvendo recursos federais, obras da União e emendas (com opção de sigilo).", cat: "protocolar", tags: ["denúncia", "tcu", "controle"], c: "TC" },
    { n: "Controladoria-Geral da União (CGU)", u: "https://www.gov.br/cgu", d: "Controle interno, auditorias em municípios que recebem verba federal e integridade no Executivo.", cat: "protocolar", tags: ["controle", "auditoria", "cgu"], c: "CG" },
    { n: "MPF — Sala de Atendimento ao Cidadão", u: "https://www.mpf.mp.br/mpfservicos", d: "Envio de representações e denúncias de dano ao patrimônio público federal pela internet.", cat: "protocolar", tags: ["mpf", "denúncia", "justiça"], c: "MP" },
    { n: "Dados Abertos da Câmara (API / JSON)", u: "https://dadosabertos.camara.leg.br", d: "Para analistas e coletivos técnicos: endpoints abertos de deputados, proposições, votações e despesas em JSON/CSV.", cat: "dados", tags: ["api", "json", "automação"], c: "DA" },
    { n: "Dados Abertos do Senado (API)", u: "https://legis.senado.leg.br/dadosabertos/docs", d: "Documentação oficial de APIs para monitoramento automatizado de matérias, votações e orçamento.", cat: "dados", tags: ["api", "senado", "automação"], c: "DS" }
  ];

  /* 4. GERADOR DE TEXTO (Pautas locais + federais, Alvos, Tons e 3 Exemplos Prontos) */
  const PAUTAS = {
    obras_mun: { grupo: "Local / Municipal", n: "a execução e situação de obra pública no município", i: "acompanhar contrato, medições e prazo evita que recursos empenhados fiquem parados sem entrega à população" },
    saude_mun: { grupo: "Local / Municipal", n: "o abastecimento de medicamentos e o atendimento na rede municipal de saúde", i: "a regularidade do estoque e das filas na atenção básica impacta diretamente o atendimento no bairro" },
    creche_mun: { grupo: "Local / Municipal", n: "a oferta de vagas, a fila de espera e a estrutura em creches e escolas municipais", i: "a transparência da fila e dos recursos educacionais garante planejamento e prioridade justa às famílias" },
    asfalto_mun: { grupo: "Local / Municipal", n: "a qualidade de pavimentação, iluminação ou transporte público municipal", i: "contratos de manutenção urbana e mobilidade precisam demonstrar execução compatível com os pagamentos realizados" },
    contrato_mun: { grupo: "Local / Municipal", n: "a transparência de contrato, licitação ou ata legislativa municipal", i: "o acesso público a editais, notas fiscais e votações na Câmara Municipal é garantia prevista na LAI" },
    emendas: { grupo: "Federal / Compartilhada", n: "a transparência e o plano de trabalho de emendas parlamentares (ADPF 854)", i: "desde 01/01/2026, transferências especiais exigem plano de trabalho, objeto e finalidade no Transferegov" },
    loa27: { grupo: "Federal / Orçamento", n: "a alocação e execução do Orçamento de 2027 (LOA/LDO)", i: "o orçamento define limites e escolhas concretas sobre onde investir ou conter despesas públicas" },
    cota: { grupo: "Federal / Mandato", n: "os gastos da cota parlamentar (CEAP) e a atuação em plenário e comissões", i: "o acompanhamento periódico de despesas e presença fortalece o controle social sobre mandatos" },
    voto_pl: { grupo: "Federal / Legislativo", n: "o posicionamento e voto nominal em projeto de lei ou PEC em tramitação", i: "comparar discurso público e voto registrado permite cobrança técnica e verificável" },
    social: { grupo: "Federal / Políticas", n: "a continuidade e execução de programas sociais e educacionais federais", i: "a previsibilidade de execução orçamentária afeta diretamente famílias e estudantes beneficiários" }
  };

  const ALVOS = {
    mun: { t: "Prefeito(a) / Vereador(a) [NOME]", v: "Prezado(a) Senhor(a) Prefeito(a) / Vereador(a) ou Responsável pelo Órgão Municipal", ch: "Ouvidoria / e-SIC Municipal" },
    dep: { t: "Deputado(a) Federal [NOME]", v: "Excelentíssimo(a) Senhor(a) Deputado(a) Federal", ch: "Câmara dos Deputados" },
    sen: { t: "Senador(a) [NOME]", v: "Excelentíssimo(a) Senhor(a) Senador(a)", ch: "Senado Federal" },
    rel: { t: "Relator(a) da Comissão / Orçamento [NOME]", v: "Excelentíssimo(a) Senhor(a) Relator(a)", ch: "Comissão / Relatoria" },
    exe: { t: "[Órgão / Ministério]", v: "Ao(À) Senhor(a) Ouvidor(a) ou Responsável pelo Órgão", ch: "Ouvidoria do Órgão (Fala.BR)" }
  };

  const TONS = {
    tecnico: { ab: "Solicito esclarecimento técnico com base em registros e informações públicas.", fe: "Agradeço resposta fundamentada, acompanhada dos respectivos documentos ou links oficiais." },
    firme: { ab: "Apresento solicitação formal sobre o tema a seguir, de interesse direto da população local.", fe: "Aguardo resposta objetiva por escrito no prazo indicado para fins de acompanhamento público." },
    cordato: { ab: "Escrevo como cidadão(ã) interessado(a) em compreender os dados e critérios adotados sobre o tema.", fe: "Agradeço desde já a atenção e o retorno." }
  };

  const GEN_EXAMPLES = {
    local_lai: {
      label: "Exemplo local (LAI · Obra parada)",
      nivel: "lai",
      alvo: "mun",
      pauta: "obras_mun",
      mun: "Campinas",
      uf: "SP",
      mat: "Contrato nº 142/2025 · Creche Jardim das Flores",
      nome: "Moradores do Jardim das Flores (Ação Coletiva)",
      link: "https://portaltransparencia.campinas.sp.gov.br (consulta em 06/12/2026)",
      valor: "R$ 1.850.000,00 (empenhado em 2025)",
      impacto: "A obra está sem operários há 8 meses e cerca de 120 crianças do bairro aguardam vaga em creche.",
      tom: "tecnico"
    },
    saude_lai: {
      label: "Exemplo local (LAI · Posto de saúde)",
      nivel: "lai",
      alvo: "mun",
      pauta: "saude_mun",
      mun: "Belo Horizonte",
      uf: "MG",
      mat: "UBS Centro-Sul · Relação Municipal de Medicamentos",
      nome: "Cidadão(ã) — pedido reservado via e-SIC",
      link: "https://transparencia.pbh.gov.br",
      valor: "",
      impacto: "Pacientes hipertensos e diabéticos relatam falta contínua de medicação básica há 60 dias na unidade.",
      tom: "tecnico"
    },
    federal_mail: {
      label: "Exemplo federal (E-mail · Voto em PL)",
      nivel: "mail",
      alvo: "dep",
      pauta: "voto_pl",
      mun: "Curitiba",
      uf: "PR",
      mat: "Painel de Votações · Sessão de 12/11/2026",
      nome: "Grupo Cívico Local — Curitiba/PR",
      link: "https://www.camara.leg.br/internet/votacao/",
      valor: "",
      impacto: "A decisão altera regras de custeio que repercutem nos serviços públicos do nosso estado.",
      tom: "firme"
    }
  };

  /* 5. PLANO DE 30 DIAS (6 dimensões com 3 passos específicos — sem repetição!) */
  const DIM = [
    {
      id: "p1", n: "Monitoramento local (Prefeitura e Câmara)", ic: "🏘️", imp: 5, esf: 2, q: "A", qt: "Comece aqui · alto impacto, baixo esforço",
      start: "Use o Localizador da Seção 02 para abrir o portal da sua prefeitura e anotar 1 contrato ou obra parada do seu bairro.",
      kpi: "Nº de protocolos e-SIC/Ouvidoria registrados com prazo acompanhado",
      arm: "Cobrar a prefeitura por um problema que depende de repasse federal sem checar o Transferegov.",
      when: "Quando você quer ver resultado concreto a poucos quilômetros de casa.",
      tools: "Localizador Municipal · Portal da Prefeitura · Câmara Municipal · e-SIC",
      steps: [
        "Escolha 1 único serviço ou obra do seu bairro (posto, creche, rua ou linha de ônibus).",
        "Busque o contrato ou repasse no Portal da Transparência da prefeitura e salve o print com data e URL.",
        "Protocole 1 pedido objetivo no e-SIC/Ouvidoria municipal e anote o prazo legal de 20 dias."
      ]
    },
    {
      id: "p2", n: "Fiscalização de emendas e obras (ADPF 854)", ic: "💰", imp: 5, esf: 4, q: "B", qt: "Alto impacto · maior esforço",
      start: "Liste 5 emendas destinadas ao seu município no Portal da Transparência e confira no Transferegov se há plano de trabalho.",
      kpi: "% de emendas analisadas com plano de trabalho e execução verificável",
      arm: "Confundir valor autorizado ou empenhado com dinheiro efetivamente pago e obra entregue.",
      when: "Quando há suspeita de obra inacabada ou emenda Pix sem prestação de contas.",
      tools: "Transferegov · Portal da Transparência (ADPF 854) · TCE/TCM",
      steps: [
        "Filtre as emendas do seu município por ano e anote autor, valor empenhado e número do instrumento.",
        "Cruze no Transferegov se existe plano de trabalho, objeto e finalidade publicados.",
        "Se faltar plano de trabalho ou a obra estiver parada, peça informações via LAI e comunique ao TCE/TCU."
      ]
    },
    {
      id: "p3", n: "Acompanhamento de mandatos e votações", ic: "🗳️", imp: 4, esf: 2, q: "A", qt: "Alto impacto · baixo esforço",
      start: "Escolha 2 representantes do seu estado ou cidade e confira votações nominais e cota parlamentar do mês passado.",
      kpi: "Nº de votos nominais e despesas conferidos na fonte primária",
      arm: "Divulgar ausência em plenário sem verificar licença médica, missão oficial ou obstrução registrada em ata.",
      when: "Para criar memória documentada de como seus representantes votam fora de época eleitoral.",
      tools: "Painel de Votações · Câmara · Senado · Câmara Municipal",
      steps: [
        "Defina 2 mandatos e 1 tema prioritário para acompanhar durante 30 dias.",
        "Salve o link oficial do painel de votações e o demonstrativo mensal de despesas.",
        "Envie 1 e-mail formal ao gabinete pedindo a justificativa técnica de um voto específico."
      ]
    },
    {
      id: "p4", n: "Comunicação cívica baseada em prova", ic: "📣", imp: 4, esf: 3, q: "A", qt: "Multiplicação · esforço moderado",
      start: "Transforme 1 protocolo ou achado já conferido em um texto curto (Sanduíche de Fatos) para seu grupo de bairro.",
      kpi: "100% das publicações com data, fonte primária clicável e zero adjetivos pessoais",
      arm: "Publicar antes de checar a fonte primária ou transformar o dado em ataque pessoal.",
      when: "Sempre DEPOIS de ter o documento conferido — nunca antes.",
      tools: "Sanduíche de Fatos · Dossiê de 1 página · Imprensa local",
      steps: [
        "Aplique o Teste do Espelho: você publicaria esse mesmo dado se envolvesse um político de sua preferência?",
        "Estruture o texto em 3 blocos: Fato com link oficial → Impacto no bairro → Pergunta objetiva.",
        "Compartilhe com moradores ou jornalistas locais e mantenha um canal aberto para correção pública."
      ]
    },
    {
      id: "p5", n: "Via legal e órgãos de controle", ic: "⚖️", imp: 5, esf: 4, q: "B", qt: "Alto impacto · esforço técnico",
      start: "Organize seus prints datados em um Dossiê de 1 página e verifique se o órgão competente é TCE/TCM, TCU ou MP.",
      kpi: "Nº de representações ou pedidos LAI protocolados com documentação completa",
      arm: "Enviar denúncia sem documento anexo ou imputar crime sem prova documental.",
      when: "Quando o pedido inicial foi ignorado ou há indício material de irregularidade.",
      tools: "Gerador (LAI / TC / Dossiê) · TCE/TCM · TCU · MPF/MPE · Defensoria",
      steps: [
        "Reúna PDFs oficiais e prints com URL e data em uma pasta numerada.",
        "Gere o Dossiê de 1 página na Seção 05 contendo resumo factual e anexos listados.",
        "Protocole no TCE/MPE (verba municipal/estadual) ou TCU/MPF (verba federal), usando sigilo se necessário."
      ]
    },
    {
      id: "p6", n: "Atuação em grupo (2 a 3 pessoas)", ic: "🤝", imp: 5, esf: 3, q: "A", qt: "Sustentação · esforço compartilhado",
      start: "Convide 2 vizinhos ou colegas para uma conversa de 30 minutos e dividam 3 papéis simples: dados, protocolo e revisão.",
      kpi: "Rotina mensal mantida por 3 meses consecutivos sem sobrecarregar ninguém",
      arm: "Criar grupo grande de WhatsApp cheio de debates partidários sem tarefas claras.",
      when: "Para diluir risco pessoal de exposição e garantir continuidade do monitoramento.",
      tools: "Planilha compartilhada · Conselhos Municipais · Associações de bairro",
      steps: [
        "Combinem a regra apartidária do grupo e decidam quem assina (nome coletivo ou associação).",
        "Dividam 1 foco por mês (ex.: saúde do bairro ou transparência da Câmara Municipal).",
        "Participem como ouvintes de 1 reunião do Conselho Municipal (Saúde, Educação ou FUNDEB)."
      ]
    }
  ];

  /* 6. RADAR DE BRASÍLIA — CONJUNTURA COM EXPIRAÇÃO AUTOMÁTICA (expiresAt)
     Itens com expiresAt vencido são rebaixados automaticamente pelo app.js */
  const NOW = [
    {
      t: "Votação da LOA 2027 (Orçamento da União)",
      p: "now", tag: "até 17/12/2026", expiresAt: "2026-12-17",
      d: "O cronograma da Comissão Mista de Orçamento (CMO) prevê a votação do Orçamento de 2027 até 17 de dezembro (relatoria-geral: Sen. Eduardo Braga).",
      a: "Manifestações técnicas enviadas antes da votação do relatório têm maior chance de influenciar o texto final.",
      l: "#gerador", lb: "Gerar manifestação (Consulta)", preset: { nivel: "cons", alvo: "rel", pauta: "loa27" }
    },
    {
      t: "Relatório final da LDO 2027",
      p: "now", tag: "CMO · até 09/12/2026", expiresAt: "2026-12-09",
      d: "A Lei de Diretrizes Orçamentárias orienta metas e prioridades do orçamento anual e tramita colada à LOA na CMO.",
      a: "Compare o relatório final com o texto original para detectar alterações de metas e possíveis jabutis.",
      l: "#caneta", lb: "Rever Teste da Caneta"
    },
    {
      t: "Decreto do salário mínimo 2027",
      p: "warn", tag: "dezembro/2026", expiresAt: "2026-12-31",
      d: "O PLOA 2027 projeta R$ 1.741 (com estimativa de até R$ 1.744 após revisão INPC/PIB; vigente em 2026: R$ 1.621). O valor definitivo sai por decreto.",
      a: "Cite sempre o valor como projeção até a publicação oficial do decreto no Diário Oficial da União.",
      l: "#portais", lb: "Consultar fontes oficiais"
    },
    {
      t: "Posse da 58ª legislatura e novas Mesas",
      p: "warn", tag: "01/02/2027", expiresAt: "2027-02-02",
      d: "Em 1º de fevereiro de 2027 tomam posse a Câmara renovada e 2/3 do Senado eleitos em outubro de 2026, com eleição das novas presidências.",
      a: "Refaça o levantamento dos representantes do seu estado após a posse e acompanhe quem assume as comissões temáticas.",
      l: "#radar", lb: "Ver Mapa do Poder"
    },
    {
      t: "Emendas Pix sob regras da ADPF 854",
      p: "ok", tag: "regra vigente", expiresAt: null,
      d: "Desde 01/01/2026, transferências especiais exigem plano de trabalho, objeto e finalidade no Transferegov. Municípios omissos ficam sujeitos a sanções.",
      a: "Use o Transferegov para checar 3 emendas enviadas à sua cidade. A ausência de plano de trabalho é achado documentável.",
      l: "#portais", lb: "Abrir Transferegov"
    },
    {
      t: "Fechamento fiscal de 2026 (5º bimestre)",
      p: "ok", tag: "dado oficial · nov/2026", expiresAt: "2027-03-31",
      d: "Relatório bimestral registrou contingenciamento de R$ 12,3 bi e bloqueio de R$ 304,3 mi (já com a dedução prevista na LC 239/2026).",
      a: "Consulte o SIGA Brasil para ver como a limitação de empenho afetou programas no seu estado.",
      l: "#portais", lb: "Abrir SIGA Brasil"
    }
  ];

  const TIMELINE = [
    { d: "Dezembro de 2026", t: "LOA 2027, LDO 2027 e Decreto do Mínimo", x: "Fechamento do orçamento federal na CMO e definição por decreto do salário mínimo de 2027.", hot: true, expiresAt: "2026-12-31" },
    { d: "Janeiro de 2027", t: "Regime de duodécimo e programação financeira", x: "Enquanto a LOA não é sancionada, vigora o limite mensal de 1/12. Acompanhe o decreto de execução por órgão.", hot: false, expiresAt: "2027-01-31" },
    { d: "1º de fevereiro de 2027", t: "Posse da 58ª legislatura", x: "Posse dos eleitos em 2026, eleição das Mesas Diretoras da Câmara e do Senado e instalação das comissões.", hot: true, expiresAt: "2027-02-15" },
    { d: "Abril a julho de 2027", t: "LDO 2028 e audiências públicas", x: "Janela propositiva para contribuições em consultas públicas da nova LDO federal e das LDOs municipais.", hot: false, expiresAt: "2027-07-31" },
    { d: "Agosto a dezembro de 2027", t: "PLOA 2028 e votações orçamentárias", x: "Envio do orçamento até 31/08 na União (e prazos das leis orgânicas nos municípios) e debate de emendas.", hot: true, expiresAt: "2027-12-31" },
    { d: "2028", t: "Ciclo de eleições municipais", x: "Ano de maior atenção sobre prefeituras, câmaras municipais e balanços de execução local.", hot: false, expiresAt: null }
  ];

  /* 7. MAPA DO PODER — FALLBACK ESTÁTICO DATADO + PAPÉIS DECISÓRIOS REAIS */
  const ROLES_GUIDE = [
    { cargo: "Relator da matéria ou orçamento", poder: "Redige o texto final, acolhe ou rejeita emendas e pode inserir ou barrar jabutis.", como: "Envie nota técnica de 1 página antes da leitura do parecer na comissão." },
    { cargo: "Presidente da Comissão", poder: "Define o que entra na pauta, marca audiências públicas e controla o ritmo da votação.", como: "Solicite audiência pública ou pautamento via e-mail institucional e e-Democracia/e-Cidadania." },
    { cargo: "Líder de Bancada", poder: "Orienta o voto do partido em plenário e negocia destaques e obstruções.", como: "Cobre coerência entre a orientação oficial da bancada e o discurso público do partido." },
    { cargo: "Vereador / Comissão de Finanças (Municipal)", poder: "Relata a LOA/LDO da cidade, fiscaliza contratos da prefeitura e convoca secretários.", como: "Compareça ou envie perguntas por escrito às audiências públicas na Câmara Municipal." }
  ];

  const HOUSES_STATIC = {
    cam_fallback: {
      title: "Câmara dos Deputados · 57ª legislatura (snapshot de referência)",
      sub: "Exibindo referência estática datada enquanto a API da Câmara não responde. Clique em uma bancada.",
      total: 513, maj: 257, majLabel: "maioria absoluta 257",
      src: "Snapshot estático de referência (Câmara dos Deputados · 57ª legislatura). Recarregue para consultar a API ao vivo.",
      data: [
        { n: "PL", v: 92, cor: "#2fe08f" }, { n: "PT", v: 68, cor: "#ff6b6b" }, { n: "UNIÃO", v: 59, cor: "#59a7ff" },
        { n: "PP", v: 50, cor: "#ffcc4d" }, { n: "PSD", v: 44, cor: "#00cec9" }, { n: "MDB", v: 44, cor: "#a685ff" },
        { n: "REPUBLICANOS", v: 44, cor: "#fd79a8" }, { n: "Outras legendas", v: 112, cor: "rgba(255,255,255,.35)" }
      ]
    },
    sen_fallback: {
      title: "Senado Federal · 57ª legislatura (snapshot de referência)",
      sub: "Exibindo referência estática datada enquanto a API do Senado não responde.",
      total: 81, maj: 41, majLabel: "maioria absoluta 41",
      src: "Snapshot estático de referência (Senado Federal). Recarregue para consultar a API ao vivo.",
      data: [
        { n: "PSD", v: 15, cor: "#00cec9" }, { n: "PL", v: 14, cor: "#2fe08f" }, { n: "MDB", v: 11, cor: "#a685ff" },
        { n: "PT", v: 9, cor: "#ff6b6b" }, { n: "UNIÃO", v: 7, cor: "#59a7ff" }, { n: "PP", v: 6, cor: "#ffcc4d" },
        { n: "Outras legendas", v: 19, cor: "rgba(255,255,255,.35)" }
      ]
    },
    ele27: {
      title: "Câmara eleita em out/2026 · 58ª legislatura (posse 01/02/2027)",
      sub: "Composição anunciada após as eleições gerais de 2026. No Senado (2/3 renovados), o PL atingiu a maior bancada eleita (28 cadeiras).",
      total: 513, maj: 257, majLabel: "maioria absoluta 257",
      src: "Fonte: Agência Câmara (05/10/2026), Agência Senado (27/10/2026) e TSE. Pode variar por diplomação, licenças e trocas partidárias.",
      data: [
        { n: "PL", v: 121, cor: "#2fe08f", d: "Maior bancada eleita na Câmara (e maior no Senado, com 28 cadeiras).", p: "Compare declarações públicas e voto nominal em pautas sociais, trabalhistas e orçamentárias.", l: "Sozinha não alcança maioria absoluta (257); depende de composição em plenário." },
        { n: "PT / PCdoB / PV (federação)", v: 88, cor: "#ff6b6b", d: "Federação partidária com núcleo histórico no campo governista.", p: "Cobre execução orçamentária efetiva: o que foi prometido e sancionado chegou à ponta?", l: "Foco principal na entrega administrativa e cumprimento de metas." },
        { n: "União Brasil / PP (federação)", v: 87, cor: "#59a7ff", d: "Federação com peso expressivo em comissões, relatorias e Mesas.", p: "Cobre transparência de emendas e entregas concretas no estado e no município.", l: "Voto frequentemente negociado por pauta; cobrança local por mandato tende a ser mais efetiva." },
        { n: "PSD", v: 43, cor: "#00cec9", d: "Bancada com forte base de gestores locais e pautas técnicas.", p: "Cobre comparações objetivas de eficiência e execução entre municípios.", l: "Costuma responder melhor a evidências técnicas e notas objetivas." },
        { n: "Republicanos", v: 41, cor: "#ffcc4d", d: "Bancada disciplinada com forte atuação municipalista.", p: "Cobre coerência entre posicionamento público declarado e voto registrado.", l: "A liderança partidária exerce peso relevante na orientação dos votos." },
        { n: "Demais partidos e federações", v: 133, cor: "rgba(255,255,255,.35)", d: "MDB, PSB, Podemos, PSOL/Rede, PDT, Novo, Solidariedade, Avante, PRD, Cidadania e demais legendas.", p: "Acompanhe parlamentar por parlamentar: em votações apertadas, cada voto individual decide.", l: "Bloco heterogêneo; exige análise específica por mandato." }
      ]
    }
  };

  const PIPE = [
    { n: "Iniciativa", s: "Etapa 1", w: "Executivo (PL, MP, PLN) ou parlamentar (PL, PEC)", e: "Sugestão legislativa no e-Cidadania ou proposta a vereador/deputado.", t: "A qualquer momento", p: "Baixa pressão · efeito de médio prazo", toolCat: "protocolar", genPreset: { nivel: "cons", alvo: "dep", pauta: "voto_pl" } },
    { n: "Comissões", s: "Etapa 2", w: "Relator e presidente da comissão; pareceres e audiências", e: "Nota técnica curta entregue ao relator, audiência no e-Democracia ou Câmara Municipal.", t: "Semanas a meses", p: "MAIOR ALAVANCAGEM · o texto nasce aqui", toolCat: "votacoes", genPreset: { nivel: "cons", alvo: "rel", pauta: "voto_pl" } },
    { n: "Orçamento (CMO)", s: "Etapa 3", w: "Relator-geral e relatores setoriais (LDO e LOA)", e: "Manifestação citando o número da programação orçamentária antes do relatório final.", t: "Out–Dez (LOA) e Abr–Jul (LDO)", p: "Alta alavancagem em janela previsível", toolCat: "dinheiro", genPreset: { nivel: "cons", alvo: "rel", pauta: "loa27" } },
    { n: "Plenário", s: "Etapa 4", w: "Presidente da Casa, líderes de bancada e votação nominal", e: "Pressão focada até 48h antes; registro e cobrança do voto nominal depois.", t: "Horas — janela curtíssima", p: "Baixa margem para mudar o texto", toolCat: "votacoes", genPreset: { nivel: "mail", alvo: "dep", pauta: "voto_pl" } },
    { n: "Sanção / Veto", s: "Etapa 5", w: "Presidente, Governador ou Prefeito (veto total ou parcial)", e: "Manifestação formal citando o artigo específico do texto aprovado.", t: "15 dias úteis após o recebimento", p: "Competência do Executivo", toolCat: "protocolar", genPreset: { nivel: "mail", alvo: "exe", pauta: "loa27" } },
    { n: "Execução", s: "Etapa 6", w: "Órgãos executores (empenho, liquidação e pagamento)", e: "Transferegov, SIGA Brasil e transparência municipal: acompanhar se virou serviço.", t: "Ao longo de todo o ano", p: "Onde a maioria das promessas trava", toolCat: "dinheiro", genPreset: { nivel: "lai", alvo: "mun", pauta: "obras_mun" } },
    { n: "Controle Externo", s: "Etapa 7", w: "TCU, TCE/TCM, CGU e Ministério Público", e: "Pedido LAI (20+10 dias) e representação fundamentada com provas datadas.", t: "LAI: até 30 dias · apuração técnica", p: "Fiscalização institucional formal", toolCat: "protocolar", genPreset: { nivel: "tc", alvo: "mun", pauta: "emendas" } }
  ];

  /* 8. QUIZ (20 questões equilibradas: 10 municipais/controle geral + 10 federais/orçamento) */
  const QUIZ = [
    { c: "local", d: "fácil", q: "Falta medicamento básico há meses no posto de saúde do bairro. Qual é o primeiro alvo institucional correto?", o: ["Senado Federal", "Prefeitura / Secretaria Municipal de Saúde e Conselho Municipal de Saúde", "Supremo Tribunal Federal", "Banco Central"], a: 1, e: "A gestão direta das Unidades Básicas de Saúde (atenção primária) e a compra local de medicamentos cabem ao Município.", s: "#caneta" },
    { c: "controle", d: "fácil", q: "Qual lei garante a qualquer cidadão pedir informação pública sem justificar o motivo, com prazo de 20 dias (+10)?", o: ["Lei 13.460/2017", "Lei 12.527/2011 (LAI)", "Lei 8.443/1992", "LC 239/2026"], a: 1, e: "A Lei de Acesso à Informação (LAI) vale para União, Estados e Municípios, dispensa justificativa e prevê recurso.", s: "#continuidade" },
    { c: "local", d: "fácil", q: "Qual a principal vantagem prática de iniciar suas cobranças no nível municipal?", o: ["Não precisa apresentar provas", "Proximidade física com serviços, audiências vazias e impacto mais direto de um único protocolo", "Prazos da LAI são de 24 horas no município", "Substitui totalmente a fiscalização federal"], a: 1, e: "Na sua cidade, um pedido bem fundamentado em canal oficial disputa muito menos ruído e chega direto a quem executa o serviço.", s: "#local" },
    { c: "seguranca", d: "fácil", q: "Se você mora em cidade pequena ou depende de serviço público e teme retaliação, qual degrau da Escada de Cobrança priorizar?", o: ["Postagem pública em rede social pessoal", "Degrau 1: canal formal reservado (LAI/Ouvidoria com sigilo legal quando cabível) ou atuação coletiva", "Discussão em comentários de notícias", "Nenhuma ação é possível"], a: 1, e: "Canais com protocolo e sigilo/reserva legal ou a assinatura coletiva (associação/grupo) reduzem a exposição pessoal desnecessária.", s: "#metodo" },
    { c: "local", d: "média", q: "Obra de creche municipal paga com verba federal está parada há um ano. Qual sequência de verificação é mais eficaz?", o: ["Culpar apenas o Congresso sem olhar documentos", "Transferegov (instrumento e plano) → Transparência da Prefeitura → Pedido LAI → TCE/TCU", "Esperar a eleição seguinte", "Publicar boato sem link"], a: 1, e: "Em convênios e emendas, a responsabilidade é compartilhada: cruzar o repasse federal com a execução municipal dá solidez técnica à cobrança.", s: "#local" },
    { c: "local", d: "fácil", q: "Onde o cidadão encontra o canal para fiscalizar contratos, licitações e contas da própria prefeitura?", o: ["Exclusivamente no Senado", "No Portal da Transparência/e-SIC municipal e no TCE/TCM do seu estado", "Apenas no Banco Central", "No Diário Oficial da União"], a: 1, e: "Contas e contratos municipais são fiscalizados localmente via transparência/e-SIC da prefeitura, Câmara Municipal e TCE/TCM estadual.", s: "#local" },
    { c: "local", d: "média", q: "Qual espaço colegiado local permite acompanhar diretamente recursos da educação no município?", o: ["Conselho Municipal do FUNDEB / Educação", "Comissão Mista de Orçamento (CMO)", "Receita Federal", "Casa Civil"], a: 0, e: "Conselhos municipais (Saúde, Educação, FUNDEB, Alimentação Escolar) têm assento previsto em lei para participação social.", s: "#continuidade" },
    { c: "seguranca", d: "fácil", q: "O que compõe a técnica do 'Sanduíche de Fatos' para cobranças defensáveis?", o: ["Adjetivo forte + ataque pessoal + pedido de curtida", "Fato verificável com data e link oficial + Impacto local concreto + Pergunta objetiva", "Opinião pessoal + print cortado sem URL", "Manchete sem leitura do documento"], a: 1, e: "Evidência antes de adjetivo protege sua credibilidade e dificulta que o cobrado desvie da pergunta.", s: "#metodo" },
    { c: "seguranca", d: "média", q: "O que é o 'Teste do Espelho' nas regras de blindagem contra a polarização?", o: ["Conferir a gramática do texto", "Aplicar ao seu próprio campo político o mesmo critério técnico aplicado ao adversário", "Publicar a mesma mensagem em duas redes", "Copiar o texto de um partido"], a: 1, e: "Simetria de critério é o que diferencia controle social legítimo de torcida partidária.", s: "#metodo" },
    { c: "controle", d: "média", q: "Por que salvar prints com URL visível e baixar o PDF oficial (DOU, ata, contrato) ao montar um dossiê?", o: ["Apenas por estética", "Porque páginas podem sair do ar ou mudar de endereço; o registro datado preserva a prova", "Porque o TCE não aceita texto escrito", "Para aumentar o tamanho do arquivo"], a: 1, e: "Provas datadas com endereço oficial garantem verificabilidade futura caso o documento seja alterado ou removido.", s: "#continuidade" },
    { c: "orcamento", d: "média", q: "O que passou a ser exigido das transferências especiais ('emendas Pix') a partir de 01/01/2026 pela ADPF 854?", o: ["Proibição definitiva da modalidade", "Plano de trabalho, objeto e finalidade no Transferegov, sob risco de sanções por omissão", "Aprovação em plebiscito local", "Sigilo bancário do município"], a: 1, e: "A decisão do STF criou uma régua objetiva: emenda Pix sem plano de trabalho publicado é irregularidade documentável.", s: "#radar" },
    { c: "orcamento", d: "fácil", q: "Sobre autorizado, empenhado, liquidado e pago no orçamento público:", o: ["São palavras sinônimas", "Autorizado é limite; empenho reserva o crédito; liquidação comprova entrega; pagamento quita a despesa", "Empenho significa que a obra terminou", "Liquidação é o corte no orçamento"], a: 1, e: "Orçamento autorizado ou empenhado não garante serviço entregue; liquidação e pagamento mostram a execução real.", s: "#referencia" },
    { c: "orcamento", d: "fácil", q: "No ciclo orçamentário brasileiro, qual é o papel da LDO?", o: ["Fixar o valor do salário mínimo", "Definir metas, prioridades e regras que orientam a elaboração do orçamento anual (LOA)", "Julgar contas de prefeitos", "Criar impostos estaduais"], a: 1, e: "A Lei de Diretrizes Orçamentárias (tanto federal quanto municipal) orienta a lei orçamentária do ano seguinte.", s: "#radar" },
    { c: "legislativo", d: "média", q: "O que é um 'jabuti' no processo legislativo?", o: ["Projeto de iniciativa popular", "Dispositivo estranho ao tema original inserido em relatório ou emenda durante a tramitação", "Votação em segundo turno de PEC", "Relatório do Tribunal de Contas"], a: 1, e: "Comparar o texto original com o parecer do relator é a forma mais eficaz de detectar jabutis.", s: "#referencia" },
    { c: "legislativo", d: "fácil", q: "Onde é possível conferir o voto individual de cada deputado federal em votações nominais?", o: ["Apenas em redes sociais", "No Painel de Votações da Câmara dos Deputados", "No Portal da Transparência da prefeitura", "No site do Tesouro Nacional"], a: 1, e: "O painel nominal da Câmara (e equivalente no Senado) fornece prova documental primária do voto.", s: "#portais" },
    { c: "legislativo", d: "média", q: "Qual é a etapa de maior alavancagem para influenciar o texto de um projeto ou orçamento?", o: ["Depois da sanção presidencial", "Nas comissões e na relatoria, antes da votação do parecer", "Apenas em comentários após o encerramento da sessão", "Na fase de arquivamento"], a: 1, e: "É nas comissões e na mesa do relator que o texto é efetivamente redigido e emendado.", s: "#radar" },
    { c: "legislativo", d: "fácil", q: "Qual o quórum mínimo de maioria absoluta na Câmara dos Deputados (513 cadeiras)?", o: ["121", "257", "308", "41"], a: 1, e: "Maioria absoluta é o primeiro número inteiro acima da metade do total de membros: 257 na Câmara e 41 no Senado.", s: "#radar" },
    { c: "legislativo", d: "média", q: "Quem tem competência constitucional para derrubar um veto presidencial?", o: ["O próprio Presidente por portaria", "O STF", "O Congresso Nacional em sessão conjunta, por maioria absoluta nas duas Casas", "O TCU"], a: 2, e: "Nos termos da CF/88 (art. 66, §4º), a derrubada exige 257 votos na Câmara e 41 no Senado em sessão conjunta.", s: "#radar" },
    { c: "orcamento", d: "difícil", q: "Se a Lei Orçamentária Anual (LOA) não for sancionada até o início do ano, o que ocorre?", o: ["Paralisação automática de todos os serviços", "Regime de duodécimo, com limite mensal proporcional de 1/12 até a sanção", "Execução livre sem limite", "Bloqueio judicial imediato"], a: 1, e: "O duodécimo garante a continuidade de despesas essenciais em parcelas mensais limitadas.", s: "#referencia" },
    { c: "controle", d: "média", q: "Qual órgão emite parecer prévio sobre as contas do Presidente da República (julgadas pelo Congresso)?", o: ["CGU", "TCU (Tribunal de Contas da União)", "Receita Federal", "TCE estadual"], a: 1, e: "O TCU fiscaliza recursos federais e emite parecer prévio técnico; nos municípios, papel análogo cabe ao TCE/TCM junto à Câmara Municipal.", s: "#continuidade" }
  ];

  /* 9. GLOSSÁRIO COMPLETO (Inclui Jabuti e TODAS as siglas usadas no site) */
  const GLOSS = [
    ["Jabuti", "Dispositivo estranho ao assunto original inserido de carona em um projeto de lei, medida provisória ou relatório durante a tramitação.", "Compare o texto inicial com o parecer do relator para identificar jabutis antes da votação."],
    ["LAI (Lei 12.527/2011)", "Lei de Acesso à Informação que garante a qualquer cidadão pedir documentos públicos a órgãos federais, estaduais e municipais, sem precisar justificar o motivo.", "Prazo legal de resposta: 20 dias, prorrogáveis por mais 10 mediante justificativa."],
    ["e-SIC", "Sistema Eletrônico do Serviço de Informação ao Cidadão usado por prefeituras, câmaras e estados para receber pedidos pela LAI.", "Procure no site da sua prefeitura por 'e-SIC', 'Acesso à Informação' ou 'Ouvidoria'."],
    ["Fala.BR", "Plataforma integrada da CGU para enviar pedidos LAI e manifestações de ouvidoria a órgãos federais e a centenas de municípios conveniados.", "Gera número de protocolo rastreável e permite acompanhar recursos de prazo."],
    ["ADPF 854", "Ação no STF que fixou regras obrigatórias de transparência e rastreabilidade para emendas parlamentares, incluindo as 'emendas Pix'.", "Desde 01/01/2026, transferência especial sem plano de trabalho no Transferegov é irregularidade documentável."],
    ["Transferência especial (Emenda Pix)", "Modalidade de emenda parlamentar com repasse direto do governo federal para o caixa de estados ou municípios, sem convênio prévio (CF, art. 166-A).", "Exige acompanhamento no Transferegov e na transparência da prefeitura."],
    ["LDO / LOA / PLOA", "LDO define metas e prioridades; LOA é o orçamento anual aprovado; PLOA é o projeto de orçamento enviado pelo Executivo ao Legislativo.", "O mesmo ciclo (PPA, LDO e LOA) existe na União, nos Estados e na sua cidade."],
    ["CMO", "Comissão Mista de Orçamento do Congresso Nacional (deputados e senadores), responsável por analisar LDO, LOA e relatórios orçamentários.", "No município, papel semelhante é feito pela Comissão de Finanças e Orçamento da Câmara Municipal."],
    ["Empenho", "Primeira etapa da execução da despesa pública: reserva de dotação orçamentária para atender a uma despesa específica.", "Empenho não significa dinheiro pago nem obra concluída."],
    ["Liquidação", "Segunda etapa da execução: verificação documental de que o serviço foi prestado ou o bem foi entregue conforme contratado.", "Acompanhar empenho × liquidação × pagamento revela se a obra avançou na ponta."],
    ["Restos a pagar", "Despesas empenhadas mas não pagas até 31 de dezembro, transferidas para o exercício seguinte.", "Sinaliza compromissos pendentes e ajuda a rastrear obras arrastadas entre anos."],
    ["Duodécimo", "Regra de execução mensal limitada a 1/12 do orçamento previsto quando a LOA ainda não foi sancionada no início do ano.", "Explica o ritmo provisório de gastos no começo do exercício fiscal."],
    ["Bloqueio × contingenciamento", "Bloqueio ocorre quando despesas superam o teto de gastos; contingenciamento ocorre para cumprir a meta fiscal diante de queda de receita.", "Formalizados por decreto de programação orçamentária e financeira do Executivo."],
    ["CEAP (Cota Parlamentar)", "Cota para o Exercício da Atividade Parlamentar que ressarce gastos ligados ao mandato (passagens, escritório, divulgação, combustível).", "Todos os comprovantes são públicos nos portais da Câmara e do Senado."],
    ["PEC (Proposta de Emenda à Constituição)", "Proposta que altera o texto da Constituição Federal; exige aprovação por 3/5 dos votos em dois turnos na Câmara (308) e no Senado (49).", "Não passa por sanção ou veto presidencial."],
    ["Medida Provisória (MP)", "Norma editada pelo Presidente da República com força imediata de lei em casos de relevância e urgência, mas que precisa ser aprovada pelo Congresso em até 120 dias.", "Se caducar sem votação, a responsabilidade é compartilhada entre Executivo e Legislativo."],
    ["TCE / TCM", "Tribunais de Contas Estaduais (e Municipais, onde existem) responsáveis por fiscalizar prefeituras, câmaras municipais e governos estaduais.", "São a instância principal de controle externo para contratos e obras da sua cidade."],
    ["MPE / MPF", "Ministério Público Estadual (MPE) e Federal (MPF), responsáveis por defender o patrimônio público, direitos coletivos e apurar improbidade.", "Acione o MPE para verbas municipais/estaduais e o MPF para recursos federais."],
    ["Conselhos Municipais", "Órgãos colegiados previstos em lei (Saúde, Educação, FUNDEB, Assistência Social, Cidade) com participação direta de cidadãos e entidades locais.", "Suas reuniões são públicas e têm poder real de acompanhar gastos e serviços locais."],
    ["Centrão", "Expressão usada para partidos de perfil pragmático que concentram presidências de comissões, relatorias e Mesas Diretoras no Congresso.", "A pressão mais efetiva foca em relator, presidente de comissão e parlamentar do seu estado."],
    ["BPC e INPC", "BPC é o Benefício de Prestação Continuada (vinculado ao salário mínimo); INPC é o índice de inflação usado no reajuste de pisos e benefícios.", "Ajudam a entender por que o valor do salário mínimo impacta diretamente o orçamento."],
    ["LC 239/2026 e Lei 15.270/2025", "Normas fiscais recentes do ciclo 2026–2027 (deduções no contingenciamento e alterações no Imposto de Renda) que moldam o espaço orçamentário federal.", "Servem de referência contextual no Radar de Brasília."]
  ];

  const GLOSS_ALIASES = {
    jabuti: "jabuti",
    lai: "lai (lei 12.527/2011)",
    esic: "e-sic",
    falabr: "fala.br",
    adpf854: "adpf 854",
    emendapix: "transferência especial (emenda pix)",
    ldo: "ldo / loa / ploa",
    loa: "ldo / loa / ploa",
    ploa: "ldo / loa / ploa",
    cmo: "cmo",
    empenho: "empenho",
    liquidacao: "liquidação",
    duodecimo: "duodécimo",
    contingenciamento: "bloqueio × contingenciamento",
    ceap: "ceap (cota parlamentar)",
    pec: "pec (proposta de emenda à constituição)",
    mp: "medida provisória (mp)",
    tce: "tce / tcm",
    mpe: "mpe / mpf",
    conselhos: "conselhos municipais",
    centrao: "centrão",
    bpc: "bpc e inpc"
  };

  /* 10. PERGUNTAS FREQUENTES (Alinhadas à v4.0) */
  const FAQ = [
    ["Preciso entender de política ou me filiar a partido para usar este guia?", "Não. O método foi desenhado para quem está começando do zero, sem exigir jargão, formação jurídica nem filiação partidária. Você aprende aplicando em um caso real."],
    ["Posso cobrar sem expor meu nome em cidade pequena?", "Sim. O Degrau 1 da Escada de Cobrança prioriza canais formais com protocolo e sigilo ou identidade reservada (quando previstos em lei/regulamento), além da atuação coletiva em grupo de 2 ou 3 pessoas, associação ou conselho municipal."],
    ["Posso sofrer processo por cobrar um político ou prefeitura?", "Criticar atos públicos e pedir informações oficiais com base em documentos públicos integra o direito constitucional de petição e informação. Evite ofensas pessoais, exposição de dados privados e acusações sem prova. Este guia é educativo e não substitui orientação jurídica."],
    ["Por que a v4.0 prioriza começar pelo município?", "Porque na sua cidade o asfalto, o posto de saúde, a creche e a Câmara Municipal estão a poucos quilômetros de casa — e um único pedido técnico em canal oficial costuma ter peso imediato, sem competir com o ruído de Brasília."],
    ["Meus dados ficam salvos em algum servidor?", "Não. O site não tem banco de dados nem envia formulários. A cidade/UF escolhida, o Plano de 30 dias e sua melhor marca no Quiz ficam salvos apenas no navegador do seu aparelho."],
    ["Este guia tem lado político?", "Não. A regra central é a simetria: evidência antes de adjetivo, aplicando exatamente os mesmos critérios de verificação a qualquer governo, oposição, partido ou esfera de poder."]
  ];

  return {
    META, UFS, SCEN, TOOL_CATS, TOOLS, PAUTAS, ALVOS, TONS, GEN_EXAMPLES,
    DIM, NOW, TIMELINE, ROLES_GUIDE, HOUSES_STATIC, PIPE, QUIZ, GLOSS, GLOSS_ALIASES, FAQ
  };
})();