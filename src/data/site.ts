import type { SiteConfig } from "@/types/navigation";

const WHATSAPP_BASE = "https://wa.me/5531988546374";

export const siteConfig: SiteConfig = {
  name: "Projeto Social Sylvio Silva",
  shortName: "Sylvio Silva",
  subtitle: "Projeto Social • Brazilian Jiu-Jitsu",
  slogan: "UM TIME. UMA FAMÍLIA.",
  heroPhrase: "Para muitos, o chão é o fim. Para nós, é só o começo.",
  heroDescription:
    "Formando cidadãos dentro e fora do tatame através da disciplina, do respeito e da força coletiva do Jiu-Jitsu.",
  navItems: [
    { label: "Início", href: "#inicio" },
    { label: "O Projeto", href: "#projeto" },
    { label: "Além do Tatame", href: "#alem-do-tatame" },
    { label: "Equipe", href: "#equipe" },
    { label: "Conquistas", href: "#conquistas" },
    { label: "Contato", href: "#contato" },
  ],
  ctaLabel: "Apoiar o Projeto",
  ctaHref: "#apoiar",
  missionHistory: {
    eyebrow: "Nossa Missão e História",
    title: "Inclusão, acolhimento e formação humana pelo Jiu-Jitsu.",
    location: "Santa Luzia • MG",
    lead: "Em Santa Luzia/MG, o Projeto Social Sylvio Silva utiliza o Brazilian Jiu-Jitsu como ferramenta de inclusão, formação pessoal, acolhimento e transformação social para crianças e adolescentes — valorizando o potencial, a dignidade e o protagonismo de cada aluno.",
    pillars: [
      {
        title: "Formação Cidadã",
        description:
          "Cada treino fortalece a autonomia, a responsabilidade e o senso de pertencimento, preparando crianças e adolescentes para os desafios da vida.",
      },
      {
        title: "Ambiente Seguro e Positivo",
        description:
          "Um espaço de convivência saudável onde o tatame se torna ponto de encontro, escuta, incentivo e construção de vínculos duradouros.",
      },
    ],
    historyBlock: {
      badge: "Nossa História",
      title: "Uma trajetória construída com propósito e comunidade.",
      description:
        "Espaço reservado para o relato oficial da fundação, marcos iniciais e trajetória do projeto em Santa Luzia/MG.",
      statusNote: "Conteúdo oficial aguardando confirmação com a liderança do projeto.",
    },
  },
  beyondMat: {
    eyebrow: "Nossos Valores",
    title: "Muito além do tatame.",
    subtitle:
      "Acolhemos crianças e adolescentes com respeito à sua história, formando cidadãos dentro e fora do tatame por meio de princípios sólidos que orientam cada aula.",
    closingStatement:
      "Mais do que ensinar técnicas de Jiu-Jitsu, construímos caráter, confiança e futuro.",
    values: [
      {
        id: "inclusao-social",
        title: "Inclusão Social",
        description:
          "Portas abertas para que crianças e adolescentes tenham acesso ao esporte de forma digna, participativa e acolhedora.",
        iconName: "users",
      },
      {
        id: "disciplina",
        title: "Disciplina",
        description:
          "Constância, compromisso e foco desenvolvidos na rotina do tatame e levados para a escola, a família e a comunidade.",
        iconName: "shield-check",
      },
      {
        id: "respeito",
        title: "Respeito",
        description:
          "Valorização mútua entre alunos, professores e famílias, cultivando empatia, ética e convivência harmoniosa.",
        iconName: "heart-handshake",
      },
      {
        id: "uniao",
        title: "União",
        description:
          "Um time que caminha junto como família, fortalecendo laços de amizade, cooperação e apoio coletivo.",
        iconName: "sparkles",
      },
      {
        id: "superacao",
        title: "Superação",
        description:
          "Cada desafio no tatame ensina a levantar, aprender com o processo e acreditar na própria capacidade de evoluir.",
        iconName: "flame",
      },
      {
        id: "acolhimento",
        title: "Acolhimento",
        description:
          "Escuta atenta, cuidado humano e um ambiente onde cada jovem se sente seguro, pertencente e valorizado.",
        iconName: "home",
      },
    ],
  },
  team: {
    eyebrow: "Liderança e Instrutores",
    title: "Nossa Equipe",
    subtitle:
      "Pessoas comprometidas com o ensino do Brazilian Jiu-Jitsu e com a formação integral de crianças e adolescentes em Santa Luzia/MG.",
    members: [
      {
        id: "silvio-jose-da-silva",
        name: "Silvio José da Silva",
        role: "Responsável / Liderança do Projeto",
        bio: "À frente da coordenação e da condução do Projeto Social Sylvio Silva, dedicando-se à formação esportiva, humana e cidadã dos alunos.",
        isPlaceholder: false,
        photoLabel: "Fotografia oficial em preparação",
      },
      {
        id: "instrutor-slot-1",
        name: "Professor / Instrutor",
        role: "Equipe Técnica • Em confirmação",
        bio: "Espaço reservado para apresentação oficial dos professores e instrutores que integram a equipe do projeto.",
        isPlaceholder: true,
        photoLabel: "Espaço reservado para fotografia oficial",
      },
      {
        id: "instrutor-slot-2",
        name: "Professor / Instrutor",
        role: "Equipe Técnica • Em confirmação",
        bio: "Espaço reservado para apresentação oficial dos professores e instrutores que integram a equipe do projeto.",
        isPlaceholder: true,
        photoLabel: "Espaço reservado para fotografia oficial",
      },
    ],
  },
  achievements: {
    eyebrow: "Formação Esportiva",
    title: "Conquistas e Competições",
    subtitle:
      "Participar de competições vai muito além do pódio: cada experiência no campeonato fortalece o caráter, o controle emocional e o espírito coletivo dos nossos alunos.",
    pillars: [
      {
        id: "superacao-tatame",
        title: "Superação Pessoal",
        description:
          "Encarar novos desafios com coragem, transformando nervosismo em concentração, autoconfiança e aprendizado contínuo.",
        iconName: "trophy",
      },
      {
        id: "disciplina-regras",
        title: "Disciplina e Regras",
        description:
          "O ambiente competitivo reforça o respeito às regras, aos árbitros, aos adversários e à preparação diária nos treinos.",
        iconName: "shield-check",
      },
      {
        id: "espirito-equipe",
        title: "Espírito de Equipe",
        description:
          "Na vitória ou no aprendizado, ninguém luta sozinho: professores, colegas e famílias torcem e crescem juntos.",
        iconName: "users",
      },
      {
        id: "evolucao-constante",
        title: "Reconhecimento do Esforço",
        description:
          "Valorizamos cada passo da jornada esportiva — da dedicação nos treinos à postura exemplar dentro e fora dos eventos.",
        iconName: "award",
      },
    ],
    recordsHeader: {
      badge: "Marcos e Resultados Oficiais",
      title: "Mural preparado para registros confirmados.",
      description:
        "Assim que os campeonatos, datas e resultados oficiais forem validados pela liderança do projeto, eles serão publicados aqui.",
    },
    milestoneSlots: [
      {
        id: "marco-campeonatos",
        tag: "Participações",
        title: "Campeonatos e Festivais",
        description:
          "Espaço reservado para listar os eventos esportivos oficiais em que a equipe esteve presente.",
      },
      {
        id: "marco-resultados",
        tag: "Desempenho",
        title: "Resultados e Destaques",
        description:
          "Espaço reservado para registrar colocações, pódios e reconhecimentos confirmados pela coordenação.",
      },
      {
        id: "marco-graduacoes",
        tag: "Jornada",
        title: "Graduações e Marcos do Projeto",
        description:
          "Espaço reservado para celebrar trocas de faixa, conquistas coletivas e momentos marcantes da equipe.",
      },
    ],
  },
  gallery: {
    eyebrow: "Acervo Visual",
    title: "Galeria",
    subtitle:
      "Explore os registros organizados por categoria. Os espaços abaixo estão preparados para receber as fotografias oficiais do projeto.",
    categories: [
      {
        id: "treinamentos",
        label: "Treinamentos",
        description:
          "A rotina no tatame: aquecimento, ensino técnico, disciplina e a energia das aulas em Santa Luzia/MG.",
        items: [
          {
            id: "treino-1",
            title: "Fundamentos no Tatame",
            caption: "Registro esperado: instrução técnica e atenção dos alunos durante a explicação das posições.",
            aspectLabel: "Fotografia oficial • Treinamentos",
          },
          {
            id: "treino-2",
            title: "Treino Coletivo",
            caption: "Registro esperado: prática em dupla com foco em respeito, controle e cooperação entre colegas.",
            aspectLabel: "Fotografia oficial • Treinamentos",
          },
          {
            id: "treino-3",
            title: "Energia e Concentração",
            caption: "Registro esperado: formação da turma no início ou encerramento da aula no tatame.",
            aspectLabel: "Fotografia oficial • Treinamentos",
          },
        ],
      },
      {
        id: "nossa-equipe",
        label: "Nossa Equipe",
        description:
          "Os momentos de união entre liderança, instrutores, alunos e comunidade — um time, uma família.",
        items: [
          {
            id: "equipe-1",
            title: "Liderança e Alunos",
            caption: "Registro esperado: Silvio José da Silva junto aos alunos após o treino.",
            aspectLabel: "Fotografia oficial • Nossa Equipe",
          },
          {
            id: "equipe-2",
            title: "Time Reunido",
            caption: "Registro esperado: foto oficial do grupo completo representando a união da família no tatame.",
            aspectLabel: "Fotografia oficial • Nossa Equipe",
          },
          {
            id: "equipe-3",
            title: "Acolhimento Comunitário",
            caption: "Registro esperado: momentos de integração com famílias, apoiadores e atividades do projeto.",
            aspectLabel: "Fotografia oficial • Nossa Equipe",
          },
        ],
      },
      {
        id: "competicoes-conquistas",
        label: "Competições e Conquistas",
        description:
          "A vivência dos campeonatos, o apoio na beira do tatame e a celebração de cada conquista confirmada.",
        items: [
          {
            id: "comp-1",
            title: "Entrada no Campeonato",
            caption: "Registro esperado: atletas preparados para competir, acompanhados pela equipe técnica.",
            aspectLabel: "Fotografia oficial • Competições",
          },
          {
            id: "comp-2",
            title: "Superação em Luta",
            caption: "Registro esperado: momentos de garra, foco e respeito às regras durante as disputas.",
            aspectLabel: "Fotografia oficial • Competições",
          },
          {
            id: "comp-3",
            title: "Celebração da Equipe",
            caption: "Registro esperado: registros oficiais de pódios, certificados e reconhecimento coletivo.",
            aspectLabel: "Fotografia oficial • Conquistas",
          },
        ],
      },
    ],
  },
  support: {
    eyebrow: "Inscrições e Apoio",
    title: "Faça parte dessa família.",
    subtitle:
      "Seja matriculando crianças e adolescentes ou fortalecendo o projeto por meio de apoio, patrocínio e voluntariado, você ajuda a transformar vidas pelo Jiu-Jitsu.",
    familiesCard: {
      badge: "Para Famílias • Inscrições",
      title: "Matricule seu filho ou filha no tatame.",
      description:
        "O Projeto Social Sylvio Silva acolhe crianças e adolescentes em Santa Luzia/MG em um ambiente seguro, disciplinado e acolhedor, com acompanhamento próximo da equipe.",
      notice:
        "As aulas funcionam mediante contribuição. Informações sobre horários, turmas disponíveis e condições de contribuição são passadas diretamente pelo WhatsApp.",
      ctaLabel: "Falar sobre matrícula no WhatsApp",
      whatsappHref: `${WHATSAPP_BASE}?text=${encodeURIComponent(
        "Olá! Gostaria de saber mais informações sobre matrícula, turmas, horários e contribuição para participar do Projeto Social Sylvio Silva."
      )}`,
    },
    supportersCard: {
      badge: "Para Apoiadores, Empresas e Voluntários",
      title: "Fortaleça o futuro dos nossos alunos.",
      description:
        "Cada gesto de apoio ajuda a manter o tatame ativo, ampliar oportunidades e oferecer estrutura digna para quem treina com a gente.",
      ways: [
        {
          id: "doacoes-financeiras",
          title: "Doações Financeiras",
          description:
            "Contribuições que auxiliam na manutenção das atividades, estrutura do espaço e ações do projeto.",
          iconName: "heart-handshake",
        },
        {
          id: "kimonos-equipamentos",
          title: "Kimonos, Materiais e Equipamentos",
          description:
            "Doação de kimonos, faixas, tatames e itens de treino para apoiar os alunos no dia a dia.",
          iconName: "shirt",
        },
        {
          id: "patrocinios",
          title: "Patrocínios",
          description:
            "Parcerias com empresas e comércios que acreditam no esporte como agente de transformação social.",
          iconName: "building-2",
        },
        {
          id: "voluntariado",
          title: "Voluntariado",
          description:
            "Pessoas dispostas a somar com tempo, conhecimento e apoio organizacional em eventos e atividades.",
          iconName: "hand-helping",
        },
      ],
      ctaLabel: "Quero apoiar ou patrocinar pelo WhatsApp",
      whatsappHref: `${WHATSAPP_BASE}?text=${encodeURIComponent(
        "Olá! Tenho interesse em apoiar ou patrocinar o Projeto Social Sylvio Silva. Como podemos conversar?"
      )}`,
    },
  },
  contact: {
    eyebrow: "Fale Conosco",
    title: "Contato",
    subtitle:
      "Entre em contato diretamente com a coordenação do Projeto Social Sylvio Silva para matrículas, visitas, parcerias ou informações.",
    whatsapp: {
      label: "Canal Principal • WhatsApp",
      display: "(31) 98854-6374",
      href: WHATSAPP_BASE,
      note: "Atendimento direto para matrículas, dúvidas, doações e parcerias.",
    },
    email: {
      label: "E-mail",
      display: "silviojose1981@hotmail.com",
      href: "mailto:silviojose1981@hotmail.com",
    },
    instagram: {
      label: "Instagram",
      handle: "@projetosylviosilva",
      href: "https://www.instagram.com/projetosylviosilva/",
    },
    address: {
      label: "Endereço",
      street: "Rua do Divino, 740",
      neighborhoodCity: "São Benedito, Santa Luzia/MG",
      mapsLabel: "Abrir no Google Maps",
      mapsHref:
        "https://www.google.com/maps/search/?api=1&query=Rua+do+Divino,+740,+S%C3%A3o+Benedito,+Santa+Luzia+-+MG",
    },
  },
  footer: {
    institutionalLine:
      "Projeto Social Sylvio Silva Brazilian Jiu-Jitsu • Santa Luzia/MG",
    cnpj: "CNPJ: 32.566.578/0001-04",
    quickLinks: [
      { label: "Início", href: "#inicio" },
      { label: "O Projeto", href: "#projeto" },
      { label: "Além do Tatame", href: "#alem-do-tatame" },
      { label: "Equipe", href: "#equipe" },
      { label: "Conquistas", href: "#conquistas" },
      { label: "Galeria", href: "#galeria" },
      { label: "Apoiar", href: "#apoiar" },
      { label: "Contato", href: "#contato" },
    ],
  },
};
