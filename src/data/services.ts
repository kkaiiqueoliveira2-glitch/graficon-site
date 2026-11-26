import { Zap, Settings, Layers, Cog, Box, TestTube, Wrench, Printer, FlaskConical, type LucideIcon } from "lucide-react";

export type ServiceFaq = {
  q: string;
  a: string;
};

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
  seoTitle: string;
  seoDescription: string;
  longDescription: string[];
  bullets: string[];
  faq: ServiceFaq[];
  /**
   * Pergunta que abre pronta nos botões de IA (ver `PerguntarIA.tsx`).
   * É sempre técnica, sobre a decisão que o comprador tem em mãos — nunca sobre
   * a reputação da Graficon, que nenhum modelo conhece hoje.
   */
  promptIA: string;
  /**
   * Pré-preenche o campo "qual peça" do formulário no rodapé da página.
   * Quem chega numa página de serviço já disse o que quer ao clicar nela:
   * repetir a pergunta custa um campo e não acrescenta informação.
   */
  pecaPadrao?: string;
  /** Exemplo do campo livre, ajustado ao serviço da página. */
  exemploMensagem?: string;
  /**
   * Sintomas que o cliente sente, na linguagem dele, não na nossa.
   * A página abre pelo problema antes de falar de processo: quem procura
   * esse serviço está com máquina parada ou peça fora de medida, e se
   * reconhece na descrição do sintoma muito antes de se reconhecer em
   * "controle de espessura e dureza".
   */
  dores?: string[];
  /**
   * Mensagem que abre pronta no WhatsApp a partir desta página.
   * Genérica para todas as páginas desperdiça o único sinal que a Gilda
   * tem de por onde o lead entrou.
   */
  waMensagem?: string;
};

export const services: Service[] = [
  {
    slug: "galvanizacao-e-cromo",
    dores: [
      "O cilindro perdeu medida e saiu de especificação",
      "A camada de cromo descascou, riscou ou está manchada",
      "O desgaste voltou pouco tempo depois do último serviço",
    ],
    waMensagem:
      "Olá! Vi a página de cromo duro no site. Tenho um cilindro que precisa de reposição de camada.",
    pecaPadrao: "Cilindro para cromo duro",
    exemploMensagem:
      "Ex: repor camada de cromo duro, voltar à medida original...",
    icon: Zap,
    title: "Cromo Duro e Galvanização",
    description:
      "Reposição de camada de cromo duro em cilindros e hastes para devolver a medida original e a resistência ao desgaste, com controle de espessura e dureza.",
    image: "/services/svc-galvanizacao.webp",
    seoTitle: "Cromo Duro em Cilindros e Hastes em SP | Graficon",
    seoDescription:
      "Reposição de camada de cromo duro para recuperar a medida original de cilindros e hastes industriais em São Paulo. Mande a medida e a foto e receba um orçamento técnico.",
    longDescription: [
      "Quando um cilindro perde medida por desgaste, na maioria dos casos ele não precisa ser substituído. A reposição de camada de cromo duro devolve a peça à medida original e à dureza de projeto, por um custo bem menor do que comprar um cilindro novo.",
      "O processo é feito com controle rigoroso de espessura, dureza e acabamento. A camada de cromo tem alta resistência ao desgaste, o que prolonga a vida útil da peça e sustenta o desempenho ao longo das tiragens. A galvanização entra quando a aplicação pede uma camada metálica de base antes do acabamento final.",
      "Sobre escopo, para não fazer ninguém perder tempo: trabalhamos apenas com cilindros e hastes de máquinas industriais e gráficas. Não fazemos cromagem de peça avulsa, decorativa nem automotiva. Se a sua peça é de máquina, mande a medida e a foto que avaliamos se dá para recuperar.",
    ],
    bullets: [
      "Devolve a medida original da peça",
      "Alta resistência ao desgaste",
      "Controle de espessura, dureza e acabamento",
      "Custa menos que um cilindro novo",
    ],
    faq: [
      {
        q: "O cromo duro serve para recuperar a medida de um cilindro desgastado?",
        a: "Sim, e é o uso mais comum. O cromo duro devolve medida e acabamento a cilindros e hastes que sofreram desgaste em operação, restaurando as condições técnicas de uso por um custo menor do que comprar uma peça nova.",
      },
      {
        q: "Vocês fazem cromo em peça avulsa, aro, roda ou peça automotiva?",
        a: "Não. A Graficon trabalha só com cilindros e hastes de máquinas industriais e gráficas. Cromagem decorativa, automotiva ou de peça avulsa não é o nosso serviço, e preferimos dizer isso antes de você perder tempo pedindo orçamento.",
      },
      {
        q: "Qual a diferença entre galvanização e cromo duro?",
        a: "A galvanização deposita uma camada metálica de proteção e base no cilindro, enquanto o cromo duro aplica uma camada de alta dureza voltada à resistência ao desgaste e à recuperação de medida. Na prática, os dois processos se complementam para entregar uma superfície durável e dentro da especificação.",
      },
      {
        q: "Vocês atendem cilindros para flexografia e rotogravura?",
        a: "Sim. Trabalhamos com cilindros para flexografia, rotogravura, embalagens, papel e celulose e outras aplicações industriais, ajustando o processo de galvanização e cromo à exigência de cada uso.",
      },
    ],
    promptIA:
      "Vale mais a pena recuperar um cilindro industrial desgastado com cromo duro ou comprar um cilindro novo? Quais critérios técnicos devo usar pra decidir?",
  },
  {
    slug: "preparacao-tecnica-e-tratamentos",
    dores: [
      "Não sei qual tratamento a peça realmente precisa",
      "Já mandei fazer antes e o desgaste voltou rápido",
      "A peça está fora de medida e não encaixa mais no equipamento",
    ],
    waMensagem:
      "Olá! Vi a página de metalização e niquelagem no site. Queria avaliar uma peça.",
    pecaPadrao: "Eixo ou cilindro para metalização",
    exemploMensagem:
      "Ex: metalização de eixo, niquelagem, carboneto de cromo...",
    icon: Settings,
    title: "Metalização, Niquelagem e Tratamentos",
    description:
      "Metalização de eixo, niquelagem e carboneto de cromo em cilindros e hastes, com a análise técnica que define o tratamento certo para cada aplicação.",
    image: "/services/svc-preparacao.webp",
    seoTitle: "Metalização de Eixo, Niquelagem e Carboneto de Cromo | Graficon",
    seoDescription:
      "Metalização de eixo, niquelagem e carboneto de cromo em cilindros e hastes industriais em São Paulo. Mande a medida e a foto e receba um orçamento técnico.",
    longDescription: [
      "Além do cromo duro, a Graficon aplica metalização de eixo, niquelagem e carboneto de cromo em cilindros e hastes de máquinas industriais e gráficas. São tratamentos de superfície usados para devolver medida, aumentar a resistência ao desgaste e prolongar a vida útil da peça.",
      "Cada cilindro tem uma aplicação, um material e uma exigência diferente. Antes de executar, a etapa de preparação técnica analisa essas variáveis para definir qual tratamento faz sentido: nem toda peça precisa do mesmo processo, e indicar o caminho errado é a principal causa de retrabalho e desgaste precoce.",
      "É a fase em que a experiência de +40 anos mais pesa: identificar a causa do desgaste e indicar o caminho técnico certo antes de qualquer aplicação. Atendemos indústrias e gráficas em São Paulo e região.",
    ],
    bullets: [
      "Metalização de eixo e recuperação de medida",
      "Niquelagem e carboneto de cromo",
      "Análise técnica de materiais e aplicação",
      "Ajustes e correções dimensionais",
    ],
    faq: [
      {
        q: "Vocês fazem metalização de eixo e niquelagem?",
        a: "Sim. Trabalhamos com metalização de eixo, niquelagem e carboneto de cromo, sempre em cilindros e hastes de máquinas industriais e gráficas. Não atendemos peça avulsa nem cromagem decorativa ou automotiva.",
      },
      {
        q: "Como sei qual tratamento a minha peça precisa?",
        a: "Essa é justamente a etapa de preparação técnica. Analisamos material, medidas, tipo de aplicação e estado da peça para indicar o tratamento adequado e dar um orçamento técnico, não um valor genérico. Mande a medida e a foto no WhatsApp que avaliamos.",
      },
      {
        q: "Por que a preparação técnica é importante antes do revestimento?",
        a: "Porque ela define o tratamento e o revestimento certos para a aplicação real do cilindro. Pular essa etapa é a principal causa de retrabalho, descolamento de camada e desgaste precoce. Uma boa preparação garante repetibilidade e durabilidade.",
      },
      {
        q: "Dá para corrigir medidas e desvios dimensionais nessa etapa?",
        a: "Sim. A preparação técnica inclui ajustes e correções dimensionais para que o cilindro volte à especificação e encaixe corretamente no equipamento do cliente.",
      },
    ],
    promptIA:
      "Quando usar metalização de eixo em vez de cromo duro para recuperar a medida de um cilindro industrial? Quais critérios técnicos decidem?",
  },
  {
    slug: "processos-de-revestimento",
    dores: [
      "O rolo de borracha está marcando o material na passagem",
      "A borracha do rolo endureceu, ficou brilhante e não pega tinta",
      "O cilindro perdeu diâmetro e desregulou a máquina",
    ],
    waMensagem:
      "Olá! Vi a página de revestimento e reencape no site. Tenho um rolo de borracha pra avaliar.",
    pecaPadrao: "Cilindro para revestimento",
    exemploMensagem:
      "Ex: reencape de rolo entintador de offset, retífica de rolo de borracha...",
    icon: Layers,
    title: "Revestimento e Reencape de Borracha",
    description:
      "Vulcanização, reencape e retífica de rolos de borracha em NBR, neoprene, silicone, Hypalon, EPDM, SBR e PU, até 1.400 mm de diâmetro e 5.500 mm de comprimento.",
    image: "/services/svc-revestimento.webp",
    seoTitle: "Revestimento de Cilindros e Reencape de Rolo de Borracha | SP",
    seoDescription:
      "Vulcanização e reencape de rolo de borracha em NBR, neoprene, silicone, Hypalon, EPDM e PU. Até 1.400 mm x 5.500 mm, dureza em Shore A. São Paulo.",
    longDescription: [
      "O revestimento é o coração do nosso trabalho. Aplicamos a camada técnica sobre o cilindro com controle rigoroso de processo, garantindo precisão dimensional, uniformidade de superfície e repetibilidade entre as peças.",
      "Reencapamos e retificamos rolos e cilindros de borracha para offset (rolos entintadores e molhadores), flexografia, rotogravura, embalagens, papel e celulose. Cada aplicação pede uma dureza e um composto diferentes: o que funciona para flexografia pode não ser o ideal para offset ou para uma peça de uso industrial pesado.",
      "Fazemos a vulcanização da borracha em vários elastômeros: nitrílica (NBR), neoprene, silicone, Hypalon, EPDM, SBR e poliuretano. Se a aplicação pede um composto fora dessa lista, desenvolvemos no nosso laboratório conforme a necessidade da peça. O revestimento vai até 1.400 mm de diâmetro e 5.500 mm de comprimento.",
      "A dureza sai na indicação do cliente ou é definida junto com a gente, pela aplicação. Ela se mede em Shore A, com durômetro, e não apertando a borracha com o dedo. Mole demais, a tinta espalha; dura demais, a borracha não encosta direito e a cor falha. Quando a superfície fica lisa e brilhante (vitrificada), a borracha para de pegar tinta: se ainda sobra espessura, a retífica resolve; se não sobra, o caminho é o reencape.",
      "Cilindro emborrachado que perdeu diâmetro, endureceu ou passou a marcar a superfície costuma voltar à condição de uso com reencape, sem precisar de peça nova. Mande a medida e a foto que avaliamos.",
    ],
    bullets: [
      "Vulcanização e reencape de rolos e cilindros de borracha",
      "NBR, neoprene, silicone, Hypalon, EPDM, SBR e PU",
      "Composto desenvolvido no nosso laboratório",
      "Até 1.400 mm de diâmetro e 5.500 mm de comprimento",
      "Dureza na sua indicação, medida em Shore A",
      "Precisão dimensional e uniformidade",
      "Alta resistência para longas tiragens",
    ],
    faq: [
      {
        q: "Vocês fazem reencape de rolo de borracha?",
        a: "Sim. Reencapamos rolos e cilindros de borracha para offset, flexografia, rotogravura, embalagens, papel e celulose, ajustando a dureza e o acabamento à aplicação real da peça.",
      },
      {
        q: "Meu cilindro emborrachado está marcando o material. Dá para recuperar?",
        a: "Na maioria dos casos, sim. Marcação, perda de diâmetro e endurecimento da borracha são sinais de desgaste normal do revestimento, e o reencape devolve a peça à condição de uso. Mande a medida e uma foto que avaliamos antes de orçar.",
      },
      {
        q: "A borracha do meu rolo está brilhando. Precisa trocar?",
        a: "Nem sempre. Borracha lisa e brilhante (vitrificada) para de pegar tinta, mas, se ainda houver espessura, a retífica devolve a superfície de trabalho. Se não houver, fazemos o reencape. Mande a medida e a foto que avaliamos.",
      },
      {
        q: "Quais borrachas vocês vulcanizam?",
        a: "Nitrílica (NBR), neoprene, silicone, Hypalon, EPDM, SBR e poliuretano. Quando a aplicação pede um composto diferente, desenvolvemos no nosso laboratório conforme a necessidade da peça.",
      },
      {
        q: "Qual o tamanho máximo de cilindro que vocês revestem?",
        a: "Até 1.400 mm de diâmetro e 5.500 mm de comprimento. Mande o diâmetro, o comprimento e uma foto da peça que avaliamos.",
      },
      {
        q: "Como vocês definem a dureza da borracha?",
        a: "Pela sua indicação ou junto com você, pela aplicação real do cilindro: tipo de máquina, tinta, material processado e pressão de trabalho, com a dureza medida em Shore A no durômetro. É por isso que pedimos a medida e a foto antes de fechar o orçamento, em vez de dar um valor genérico por telefone.",
      },
    ],
    promptIA:
      "Quando um rolo de borracha de máquina gráfica precisa de reencape em vez de limpeza ou retífica? Que sinais indicam fim de vida do revestimento?",
  },
  {
    // Página do grupo "Rolos Gráficos" do Google Ads (06/11/2026). Antes o
    // anúncio de gráfica caía na página genérica de revestimento.
    slug: "rolos-graficos",
    dores: [
      "A impressão saiu manchada, com falha de cor ou fantasma",
      "O rolo entintador endureceu e não transfere mais a tinta",
      "O rolo molhador está marcando ou deixando a água irregular",
    ],
    waMensagem:
      "Olá! Vi a página de rolos gráficos no site. Tenho um rolo de impressão pra avaliar.",
    pecaPadrao: "Rolo de máquina gráfica",
    exemploMensagem:
      "Ex: rolo entintador de offset GTO, rolo de flexografia endurecido...",
    icon: Printer,
    title: "Rolos Gráficos: Offset, Flexo e Rotogravura",
    description:
      "Reencape e retífica de rolo entintador, molhador e de impressão para offset, flexografia, rotogravura e embalagem, com a dureza certa para a sua máquina.",
    image: "/services/svc-graficos.webp",
    seoTitle: "Reencape de Rolo de Offset e Flexografia em SP | Graficon",
    seoDescription:
      "Reencape e retífica de rolo entintador e molhador de offset, rolo de flexografia e rotogravura. Dureza em Shore A, até 1.400 x 5.500 mm. São Paulo.",
    longDescription: [
      "Muita falha de impressão que parece problema de tinta está na borracha do rolo. Rolo entintador endurecido não transfere a tinta por igual, rolo molhador gasto deixa a água irregular, e a superfície lisa e brilhante (vitrificada) para de pegar tinta. O resultado aparece no impresso: mancha, falha de cor, fantasma e perda de registro.",
      "Reencapamos e retificamos rolos de offset (entintadores, molhadores e de impressão), de flexografia e de rotogravura, para gráficas, convertedoras e fábricas de embalagem. Atendemos rolos de máquinas como GTO, Speedmaster e Roland, e rolos de linhas de embalagem e cartonagem.",
      "Cada posição da máquina pede uma dureza e um composto. A dureza sai na indicação do cliente ou é definida junto com a gente, pela tinta, pelo material e pela pressão de trabalho, e é medida em Shore A com durômetro. Quando a borracha ainda tem espessura, a retífica devolve a superfície de trabalho; quando não tem, o caminho é o reencape.",
      "Mande a medida e uma foto do rolo pelo WhatsApp. Avaliamos se é caso de retífica ou de reencape antes de passar o orçamento.",
    ],
    bullets: [
      "Rolo entintador, molhador e de impressão de offset",
      "Rolos de flexografia e rotogravura",
      "Reencape e retífica na medida da máquina",
      "Dureza na sua indicação, medida em Shore A",
      "Até 1.400 mm de diâmetro e 5.500 mm de comprimento",
      "Mais de 40 anos atendendo gráficas em São Paulo",
    ],
    faq: [
      {
        q: "Vocês reencapam rolo de offset?",
        a: "Sim. Reencapamos e retificamos rolos entintadores, molhadores e de impressão de offset, além de rolos de flexografia e rotogravura. Mande a medida e a foto que avaliamos.",
      },
      {
        q: "A impressão está falhando. Pode ser o rolo?",
        a: "Com frequência é. Borracha endurecida ou vitrificada não transfere a tinta por igual e aparece como mancha, falha de cor ou fantasma. Medimos a dureza em Shore A para saber se o rolo ainda trabalha na especificação.",
      },
      {
        q: "Retífica ou reencape: qual o meu rolo precisa?",
        a: "Depende da espessura de borracha que sobrou. Se ainda há espessura, a retífica devolve a superfície. Se não há, o caminho é o reencape. Avaliamos pela medida e pela foto antes do orçamento.",
      },
      {
        q: "Qual dureza de borracha usar no rolo da minha máquina?",
        a: "Varia pela posição do rolo, pela tinta e pelo material impresso. Seguimos a sua indicação ou definimos junto com você, sempre medindo em Shore A.",
      },
    ],
    promptIA:
      "Como saber se a falha de impressão em offset vem do rolo entintador e não da tinta? Quando um rolo de offset precisa de retífica e quando precisa de reencape?",
  },
  {
    // Página do grupo "Vulcanização e Elastômeros" do Google Ads (06/11/2026).
    // Elastômeros e medida máxima confirmados pela Gilda em 20/10/2026.
    slug: "vulcanizacao-de-borracha",
    dores: [
      "A borracha do rolo não aguenta o produto químico, o óleo ou a temperatura da linha",
      "O revestimento atual descola, trinca ou desgasta antes do esperado",
      "Ninguém encontra o composto certo para a aplicação",
    ],
    waMensagem:
      "Olá! Vi a página de vulcanização no site. Preciso de um revestimento de borracha pra um cilindro.",
    pecaPadrao: "Cilindro para vulcanização",
    exemploMensagem:
      "Ex: revestimento em silicone para alta temperatura, rolo em NBR para óleo...",
    icon: FlaskConical,
    title: "Vulcanização de Borracha em Cilindros",
    description:
      "Vulcanização de rolos e cilindros em NBR, neoprene, silicone, Hypalon, EPDM, SBR e poliuretano, com composto desenvolvido no nosso laboratório.",
    image: "/services/svc-vulcanizacao.webp",
    seoTitle: "Vulcanização de Rolos e Cilindros de Borracha em SP | Graficon",
    seoDescription:
      "Vulcanização de cilindros em NBR, neoprene, silicone, Hypalon, EPDM, SBR e PU. Composto de laboratório, até 1.400 x 5.500 mm, dureza em Shore A.",
    longDescription: [
      "O composto da borracha decide quanto o rolo dura. Um revestimento que não combina com o produto químico, o óleo ou a temperatura da linha incha, trinca ou descola antes do tempo, e a máquina para de novo.",
      "Vulcanizamos rolos e cilindros em sete elastômeros: nitrílica (NBR), neoprene, silicone, Hypalon, EPDM, SBR e poliuretano. Se a aplicação pede um composto fora dessa lista, desenvolvemos no nosso laboratório conforme a necessidade da peça.",
      "O revestimento vai até 1.400 mm de diâmetro e 5.500 mm de comprimento. A dureza sai na sua indicação ou é definida junto com a gente, pela aplicação, e é medida em Shore A.",
      "Para orçar, mande pelo WhatsApp a medida da peça, uma foto e o que o cilindro enfrenta no dia a dia: produto, temperatura e o composto que ele usa hoje, se você souber.",
    ],
    bullets: [
      "NBR, neoprene, silicone, Hypalon, EPDM, SBR e PU",
      "Composto desenvolvido no nosso laboratório",
      "Até 1.400 mm de diâmetro e 5.500 mm de comprimento",
      "Dureza na sua indicação, medida em Shore A",
      "Atendemos gráfica, embalagem, papel e indústria em geral",
    ],
    faq: [
      {
        q: "Quais borrachas vocês vulcanizam?",
        a: "Nitrílica (NBR), neoprene, silicone, Hypalon, EPDM, SBR e poliuretano. Quando a aplicação pede outro composto, desenvolvemos no nosso laboratório.",
      },
      {
        q: "Como escolher o composto do revestimento?",
        a: "Pelo que o cilindro enfrenta: produto químico, óleo, solvente, temperatura e atrito. Se você não tem a especificação, definimos junto com você a partir da aplicação.",
      },
      {
        q: "Qual o tamanho máximo de cilindro?",
        a: "Até 1.400 mm de diâmetro e 5.500 mm de comprimento. Mande a medida e a foto da peça que avaliamos.",
      },
      {
        q: "Vocês vendem borracha ou peça de borracha avulsa?",
        a: "Não. Nosso trabalho é revestir e recuperar cilindros e rolos: a borracha é vulcanizada sobre a sua peça.",
      },
    ],
    promptIA:
      "Qual elastômero usar no revestimento de um rolo industrial exposto a óleo, solvente ou alta temperatura? Quando escolher NBR, EPDM, silicone ou poliuretano?",
  },
  {
    slug: "usinagem-e-fabricacao",
    dores: [
      "A peça saiu de medida e precisa voltar à especificação",
      "Preciso de uma peça sob desenho e não acho quem faça",
      "O reparo anterior não segurou a tolerância",
    ],
    waMensagem:
      "Olá! Vi a página de usinagem e fabricação no site. Preciso de um orçamento.",
    pecaPadrao: "Peça para usinagem",
    exemploMensagem:
      "Ex: retífica, ajuste de medida, fabricação sob desenho...",
    icon: Cog,
    title: "Usinagem e Fabricação",
    description:
      "Capacidade técnica para usinagem e fabricação de cilindros industriais, atendendo diferentes equipamentos, medidas e aplicações.",
    image: "/services/svc-usinagem.webp",
    seoTitle: "Usinagem e Fabricação de Cilindros Industriais | Graficon SP",
    seoDescription:
      "Estrutura e capacidade técnica para usinagem e fabricação de cilindros industriais, conforme equipamentos, medidas e aplicações. São Paulo.",
    longDescription: [
      "Além do revestimento, contamos com estrutura para usinagem e fabricação de cilindros industriais, atendendo diferentes equipamentos, medidas e especificações.",
      "Cada peça é trabalhada com balanceamento adequado e conferência dimensional, assegurando encaixe perfeito e desempenho na máquina do cliente.",
      "Isso permite entregar uma solução completa: do corpo do cilindro ao acabamento final revestido, sem o cliente precisar coordenar vários fornecedores.",
    ],
    bullets: [
      "Usinagem conforme especificação",
      "Fabricação para diferentes equipamentos",
      "Balanceamento e conferência dimensional",
      "Acabamento de precisão",
    ],
    faq: [
      {
        q: "A Graficon fabrica cilindros novos ou só reveste?",
        a: "Fazemos os dois. Além do revestimento e da recuperação, temos estrutura para usinagem e fabricação de cilindros industriais conforme o equipamento, a medida e a aplicação do cliente.",
      },
      {
        q: "Vocês fazem cilindros sob medida para a minha máquina?",
        a: "Sim. Trabalhamos a partir da especificação do seu equipamento, com conferência dimensional e balanceamento, para garantir encaixe e desempenho corretos na máquina.",
      },
      {
        q: "É possível usinar e revestir o mesmo cilindro com vocês?",
        a: "Sim. Usinagem, fabricação e revestimento ficam com um único fornecedor, o que reduz prazo e evita problemas de compatibilidade entre etapas.",
      },
    ],
    promptIA:
      "Quando compensa mandar fabricar um cilindro industrial sob medida em vez de adaptar um de catálogo? Que riscos a adaptação traz?",
  },
  {
    slug: "cilindros-especiais",
    dores: [
      "Minha aplicação foge do que existe em catálogo",
      "Ninguém quer fazer em quantidade pequena",
      "Preciso repor um cilindro antigo e não tenho o desenho",
    ],
    waMensagem:
      "Olá! Vi a página de cilindros especiais no site. Tenho uma aplicação fora do padrão.",
    pecaPadrao: "Cilindro especial",
    exemploMensagem:
      "Ex: cilindro sob desenho, aplicação fora do padrão...",
    icon: Box,
    title: "Cilindros Especiais",
    description:
      "Processos diferenciados, materiais especiais ou condições particulares: soluções adequadas para cada necessidade técnica.",
    image: "/services/svc-especiais.webp",
    seoTitle: "Cilindros Especiais sob Medida | Graficon SP",
    seoDescription:
      "Soluções para demandas específicas: processos diferenciados, materiais especiais ou condições particulares de aplicação. São Paulo.",
    longDescription: [
      "Algumas demandas fogem do padrão por material, dimensão, processo ou condição de uso. Para esses casos, desenvolvemos soluções sob medida.",
      "Avaliamos a necessidade técnica e indicamos a melhor combinação de processo e material, entregando um cilindro adequado à sua aplicação específica.",
      "É aqui que os +40 anos de experiência fazem diferença: quanto mais incomum o desafio, mais conta o repertório técnico de quem já resolveu casos parecidos.",
    ],
    bullets: [
      "Soluções sob medida",
      "Materiais e processos especiais",
      "Atendimento a condições particulares",
      "Avaliação técnica dedicada",
    ],
    faq: [
      {
        q: "O que é considerado um cilindro especial?",
        a: "É qualquer cilindro que foge do padrão por material, dimensão, processo ou condição de uso. Por exemplo: peças muito grandes, aplicações de alta exigência ou combinações específicas de revestimento. Para esses casos desenvolvemos solução sob medida.",
      },
      {
        q: "Vocês atendem demandas fora do padrão da indústria gráfica?",
        a: "Sim. Além da indústria gráfica, atendemos aplicações industriais diversas que exigem revestimento técnico de cilindros e peças, sempre a partir de uma avaliação técnica dedicada.",
      },
      {
        q: "Como começo um projeto de cilindro especial?",
        a: "Descreva a peça, o material e a condição de uso pelo formulário ou pelo WhatsApp (11) 91529-1313. A partir disso fazemos a avaliação técnica e indicamos a melhor combinação de processo e material.",
      },
    ],
    promptIA:
      "Que cuidados extras um cilindro industrial fora do padrão exige na escolha de material e de revestimento? O que costuma dar errado nesses casos?",
  },
  {
    slug: "prova-e-analise",
    dores: [
      "O desgaste volta sempre e ninguém explica a causa",
      "Não sei se a camada aplicada está na especificação",
      "Preciso comprovar dureza e espessura para o meu cliente",
    ],
    waMensagem:
      "Olá! Vi a página de prova e análise no site. Preciso avaliar um cilindro.",
    pecaPadrao: "Cilindro para analise",
    exemploMensagem:
      "Ex: verificar dureza, espessura de camada, causa do desgaste...",
    icon: TestTube,
    title: "Prova e Análise",
    description:
      "Provas e análises técnicas para verificação da qualidade dos cilindros revestidos: acabamento, uniformidade e características técnicas.",
    image: "/services/svc-prova.webp",
    seoTitle: "Prova e Análise de Cilindros Revestidos | Graficon SP",
    seoDescription:
      "Provas e análises técnicas para verificação da qualidade dos cilindros revestidos: acabamento, uniformidade e características técnicas. São Paulo.",
    longDescription: [
      "Antes da entrega, cada cilindro passa por provas e análises técnicas que verificam acabamento, uniformidade e as características definidas no projeto.",
      "Esse controle de qualidade final garante que a peça saia aprovada e pronta para operar com segurança e desempenho.",
      "É o que sustenta o nosso 100% de controle de qualidade: nenhum cilindro é entregue sem confirmar que está dentro da especificação combinada.",
    ],
    bullets: [
      "Verificação de acabamento e uniformidade",
      "Conferência das especificações técnicas",
      "Controle de qualidade rigoroso",
      "Aprovação com segurança",
    ],
    faq: [
      {
        q: "Como a Graficon garante a qualidade do cilindro revestido?",
        a: "Cada cilindro passa por provas e análises técnicas antes da entrega, verificando acabamento, uniformidade e as características definidas no projeto. Nenhuma peça é liberada sem confirmar que está dentro da especificação combinada.",
      },
      {
        q: "O que é verificado na etapa de prova e análise?",
        a: "Verificamos acabamento de superfície, uniformidade da camada, medidas e as características técnicas acordadas para a aplicação. É o controle de qualidade final antes da entrega.",
      },
      {
        q: "Recebo algum retorno técnico sobre o cilindro entregue?",
        a: "Sim. A aprovação na prova e análise confirma que a peça está apta a operar com segurança e desempenho, e ficamos à disposição para alinhar os resultados conforme a necessidade do cliente.",
      },
    ],
    promptIA:
      "Como verificar se um cilindro revestido saiu dentro da especificação de espessura e dureza? Que medições devo exigir do fornecedor?",
  },
  {
    slug: "cilindro-hidraulico-e-haste",
    dores: [
      "O cilindro está vazando pela vedação",
      "A haste está riscada, ovalizada ou fora de medida",
      "A peça nova demora e a máquina está parada",
    ],
    waMensagem:
      "Olá! Vi a página de cilindro hidráulico no site. A máquina é: ___ / Medida da haste: ___",
    pecaPadrao: "Haste ou pistão de cilindro hidráulico",
    exemploMensagem:
      "Ex: haste riscada, pistão fora de medida, cilindro vazando...",
    icon: Wrench,
    image: "/services/svc-hidraulico.webp",
    title: "Cilindro Hidráulico e Haste",
    description:
      "Recuperação de haste e pistão de cilindro hidráulico: reposição de camada de cromo, correção de medida e acabamento para a peça voltar a operar.",
    seoTitle: "Recuperação de Cilindro Hidráulico e Haste em SP | Graficon",
    seoDescription:
      "Conserto de pistão hidráulico e recuperação de haste de cilindro: reposição de cromo, correção de medida e acabamento. Orçamento técnico em São Paulo.",
    longDescription: [
      "Haste de cilindro hidráulico riscada, ovalizada ou fora de medida costuma ser recuperável. Repomos a camada de cromo, corrigimos a medida e devolvemos o acabamento necessário para a vedação trabalhar sem vazar, o que quase sempre sai mais barato e mais rápido do que comprar uma haste nova.",
      "O mesmo vale para pistões e camisas que perderam especificação por desgaste de operação. O diagnóstico começa pela medida e pelo estado da superfície: nem toda peça compensa recuperar, e dizemos isso antes de orçar.",
      "Atendemos indústrias, oficinas e frotas em São Paulo e região. Mande a medida e a foto da peça pelo WhatsApp e avaliamos se dá para recuperar.",
    ],
    bullets: [
      "Reposição de cromo em haste e pistão",
      "Correção de medida e ovalização",
      "Acabamento adequado à vedação",
      "Diagnóstico antes do orçamento",
    ],
    faq: [
      {
        q: "Vocês consertam pistão e haste de cilindro hidráulico?",
        a: "Sim. Trabalhamos com recuperação de haste e pistão: reposição de camada de cromo, correção de medida e acabamento. O que não fazemos é peça avulsa de uso decorativo ou automotivo, como aro e para-choque.",
      },
      {
        q: "Minha haste está riscada e o cilindro vaza. Isso tem conserto?",
        a: "Normalmente sim. Risco na haste danifica a vedação e é uma das causas mais comuns de vazamento. Repor a camada de cromo e refazer o acabamento devolve a superfície que o retentor precisa para trabalhar.",
      },
      {
        q: "Compensa recuperar ou é melhor comprar uma haste nova?",
        a: "Depende do estado da peça e da profundidade do desgaste. É exatamente isso que avaliamos com a medida e a foto antes de orçar. Quando não compensar, falamos.",
      },
    ],
    promptIA:
      "Quando compensa recuperar a haste de um cilindro hidráulico com cromo duro em vez de trocar a peça? Que profundidade de desgaste inviabiliza o reparo?",
  },
];

export const getServiceBySlug = (slug?: string) =>
  services.find((s) => s.slug === slug);
