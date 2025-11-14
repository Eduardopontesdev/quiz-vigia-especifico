const quizQuestions = [
  {
    question:
      "Um vigia está em sua ronda noturna em um prédio público e nota uma porta destrancada em uma área que deveria estar fechada. Qual a primeira atitude correta a ser tomada?",
    answers: {
      a: "Entrar imediatamente para investigar a fundo e confrontar possíveis invasores.",
      b: "Fechar a porta e continuar a ronda, sem registrar a ocorrência para não gerar alarde.",
      c: "Comunicar imediatamente o fato à central de segurança ou ao superior responsável e aguardar instruções, mantendo distância segura.",
      d: "Tirar uma foto e postar em redes sociais para alertar a comunidade sobre a falha de segurança.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Durante o controle de acesso, uma pessoa tenta entrar na instituição afirmando ser um novo funcionário, mas não possui identificação nem está na lista de funcionários autorizados. Como o vigia deve proceder?",
    answers: {
      a: "Permitir a entrada, pois a pessoa afirmou ser funcionário e pode estar com pressa.",
      b: "Solicitar que a pessoa retorne mais tarde com a devida autorização ou identificação, ou aguarde contato com o setor responsável para confirmação.",
      c: "Ligar para a polícia imediatamente, pois é uma clara tentativa de invasão.",
      d: "Pedir desculpas e indicar a saída sem maiores verificações.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O vigia observa um pequeno vazamento de água em um banheiro durante o expediente. Qual a ação mais apropriada?",
    answers: {
      a: "Ignorar, pois vazamentos são responsabilidade da equipe de manutenção e não do vigia.",
      b: "Tentar consertar o vazamento por conta própria, usando ferramentas disponíveis.",
      c: "Registrar a ocorrência no livro e comunicar o setor de manutenção ou superior responsável para que a equipe competente possa intervir.",
      d: "Colocar um balde embaixo e avisar apenas no final do turno, se lembrar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de desmaio de um visitante na recepção, qual a primeira e mais importante atitude do vigia (que não é profissional da saúde)?",
    answers: {
      a: "Tentar levantar a pessoa rapidamente e dar-lhe água com açúcar.",
      b: "Chamar imediatamente o SAMU (192) ou outro serviço de emergência médica e, se souber, aplicar técnicas básicas de primeiros socorros sem mover a pessoa bruscamente.",
      c: "Mover a pessoa para um local mais confortável, longe dos olhares dos curiosos.",
      d: "Gritar por ajuda sem tomar qualquer outra medida, esperando que alguém com conhecimento apareça.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O que é um 'Livro de Ocorrências' e qual sua principal finalidade para o vigia?",
    answers: {
      a: "É um diário pessoal do vigia, para anotar pensamentos e desabafos.",
      b: "É um registro oficial onde o vigia anota detalhadamente todas as ocorrências, movimentações e observações relevantes do seu turno, servindo como documento para a segurança e fiscalização.",
      c: "É um manual de instruções sobre como operar os equipamentos de segurança.",
      d: "É uma lista de contatos de emergência para uso exclusivo do vigia.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Ao realizar uma ronda, o vigia encontra um objeto esquecido em um local de grande circulação. Qual a melhor conduta?",
    answers: {
      a: "Pegar o objeto e guardá-lo em sua mochila pessoal para devolver depois, se alguém procurar.",
      b: "Deixar o objeto onde está, pois não é sua responsabilidade.",
      c: "Isolar a área ao redor do objeto (se suspeito ou de grande porte) e comunicar imediatamente o superior ou a área de achados e perdidos, seguindo os procedimentos da instituição.",
      d: "Descartar o objeto imediatamente no lixo, para evitar problemas.",
    },
    correctAnswer: "c",
  },
  {
    question: "Qual a importância da ética profissional para um vigia?",
    answers: {
      a: "É importante apenas para parecer bem na frente dos superiores, não afetando o trabalho diário.",
      b: "A ética garante que o vigia aja com honestidade, responsabilidade, discrição e respeito, sendo fundamental para a credibilidade e eficácia de suas funções e para a imagem da instituição.",
      c: "Permite ao vigia fazer favores especiais para amigos e familiares que trabalham no local.",
      d: "Não tem importância, desde que o trabalho seja feito.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Um colega de trabalho pede ao vigia para permitir a entrada de uma pessoa não autorizada, 'apenas por um minutinho', sem registro. Como o vigia deve agir?",
    answers: {
      a: "Permitir a entrada, pois é um colega de trabalho e confia nele.",
      b: "Negar a entrada, explicando que as regras de controle de acesso devem ser seguidas por todos, sem exceções, e que registrar a entrada é um procedimento de segurança indispensável.",
      c: "Permitir, mas pedir para a pessoa sair antes que o superior chegue.",
      d: "Ignorar o pedido e fingir que não ouviu.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O vigia noturno percebe um foco de incêndio pequeno em uma lixeira, causado por um cigarro mal apagado. Qual a primeira ação mais adequada, considerando que ele possui um extintor por perto?",
    answers: {
      a: "Sair correndo e ligar para o Corpo de Bombeiros (193), sem tentar combater.",
      b: "Tentar combater o fogo com o extintor adequado se for seguro e o fogo for controlável, acionando o alarme de incêndio em seguida se necessário, e comunicando a ocorrência.",
      c: "Despejar um balde de água, independentemente do tipo de material em chamas.",
      d: "Aguardar a chegada dos bombeiros sem fazer nada.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual a principal função do Equipamento de Proteção Individual (EPI) para o vigia?",
    answers: {
      a: "Deixar o vigia com uma aparência mais profissional.",
      b: "Proteger o vigia de riscos à sua saúde e segurança durante a execução de suas tarefas.",
      c: "Identificar o vigia como um funcionário da empresa.",
      d: "Servir como um item decorativo no posto de trabalho.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O vigia, ao fiscalizar a saída de um veículo de carga, nota que a nota fiscal não confere com o material transportado. Qual a conduta imediata, baseada na sua função de zelo pelo patrimônio?",
    answers: {
      a: "Liberar o veículo e anotar a divergência para relatar no dia seguinte.",
      b: "Determinar que o motorista descarregue o material e libere o veículo.",
      c: "Reter o veículo temporariamente, comunicar imediatamente o superior responsável pela logística/patrimônio para esclarecer a divergência, e registrar o fato.",
      d: "Apenas pedir desculpas ao motorista pelo engano na nota.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Um sistema de alarme de segurança dispara inesperadamente durante o dia. Qual a ordem de prioridade das ações do vigia?",
    answers: {
      a: "Ir direto ao ponto de disparo e tentar resetar o sistema sem verificar o local.",
      b: "Verificar o local do alarme, comunicar o superior sobre o disparo e o que foi encontrado, e aguardar as instruções, registrando tudo.",
      c: "Ignorar, pois alarmes falsos são comuns.",
      d: "Anotar no livro e ir tomar um café, voltando depois para ver se o alarme parou.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Em uma ronda externa, o vigia percebe que a iluminação de segurança em uma área crítica não está funcionando. O que ele deve fazer?",
    answers: {
      a: "Não fazer nada, pois é uma falha da equipe de eletricidade.",
      b: "Comunicar imediatamente o problema ao superior ou setor de manutenção, registrando a falha e redobrando a atenção na área afetada.",
      c: "Tentar trocar a lâmpada por conta própria, mesmo sem conhecimento técnico.",
      d: "Avisar o colega do próximo turno para que ele resolva.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Um dos princípios básicos da prevenção de incêndio é conhecer as classes de fogo. Qual classe de fogo é combatida, preferencialmente, com extintores de CO2 ou Pó Químico Seco, por envolver equipamentos elétricos energizados?",
    answers: {
      a: "Classe A (Sólidos)",
      b: "Classe B (Líquidos Inflamáveis)",
      c: "Classe C (Equipamentos Elétricos)",
      d: "Classe D (Metais Pirofóricos)",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual é a postura adequada do vigia ao receber uma reclamação ou solicitação de um cidadão ou funcionário?",
    answers: {
      a: "Interromper a pessoa, dizendo que ele só cuida da vigilância.",
      b: "Ouvir atentamente, manter a calma, responder com urbanidade e, se for o caso, encaminhar a solicitação ao setor competente, registrando a ocorrência.",
      c: "Ignorar a reclamação e virar as costas para mostrar autoridade.",
      d: "Prometer resolver o problema pessoalmente, mesmo que não tenha autonomia.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "No que se refere ao uso correto do EPI, qual a responsabilidade principal do vigia?",
    answers: {
      a: "Apenas utilizar quando o superior estiver por perto.",
      b: "Garantir a guarda e a conservação do equipamento e comunicar qualquer dano ou extravio imediatamente.",
      c: "Emprestar o equipamento a colegas que não o tenham.",
      d: "Usar o EPI apenas em dias de chuva ou frio.",
    },
    correctAnswer: "b",
  },
  {
    question: "Ao iniciar seu turno, o vigia deve sempre:",
    answers: {
      a: "Trocar de roupa e ir direto para o posto, sem se preocupar com o que aconteceu antes.",
      b: "Ler atentamente o Livro de Ocorrências e receber o repasse de informações do colega que está saindo, verificando pendências e anormalidades.",
      c: "Fazer uma ligação pessoal para se atualizar das notícias do dia.",
      d: "Apenas assinar o livro de ponto e começar a ronda imediatamente.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o principal objetivo das rondas de inspeção realizadas pelo vigia?",
    answers: {
      a: "Encontrar um local tranquilo para descansar.",
      b: "Interagir socialmente com outros funcionários.",
      c: "Observar, inspecionar e verificar se todas as áreas estão em conformidade com as normas de segurança, prevenindo anomalias e incidentes.",
      d: "Contar a quantidade de pessoas que entraram no prédio.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Um dos pilares da ética profissional do vigia é a discrição e o sigilo. Qual situação viola diretamente este princípio?",
    answers: {
      a: "Registrar detalhadamente no Livro de Ocorrências que o setor X recebeu uma entrega.",
      b: "Informar a um amigo que trabalha em outra empresa sobre dados confidenciais de reuniões internas que o vigia ouviu.",
      c: "Pedir que um visitante mostre o documento de identificação.",
      d: "Comunicar ao superior imediato uma falha de segurança encontrada na ronda.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Em caso de acidente de trabalho com um colega, qual o número de emergência que o vigia deve acionar prioritariamente para solicitar socorro médico profissional no Brasil?",
    answers: {
      a: "190 (Polícia Militar)",
      b: "192 (SAMU - Serviço de Atendimento Móvel de Urgência)",
      c: "193 (Corpo de Bombeiros)",
      d: "199 (Defesa Civil)",
    },
    correctAnswer: "b",
  },
  // **********************************************
  // *********** 90 NOVAS QUESTÕES ****************
  // **********************************************
  {
    question:
      "Um entregador chega sem aviso prévio exigindo acesso imediato a uma área restrita para deixar documentos urgentes. O que o Vigia deve fazer?",
    answers: {
      a: "Abrir a porta, pois é um documento urgente e ele parece estar com pressa.",
      b: "Reter o entregador na área de acesso, contatar o destinatário interno para autorização e registro, antes de liberar.",
      c: "Recusar a entrega, alegando que não é sua responsabilidade.",
      d: "Permitir a entrada e pedir para o entregador anotar o nome no livro de ocorrências.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Durante uma ronda, você encontra um extintor de incêndio com o lacre rompido. Qual a ação correta?",
    answers: {
      a: "Tentar consertar o lacre, pois é um problema simples de resolver.",
      b: "Deixar no local, mas inspecionar mais tarde para ver se alguém consertou.",
      c: "Isolar o extintor, registrar a ocorrência e comunicar imediatamente o superior para providenciar a substituição e manutenção.",
      d: "Usar o extintor para ver se ainda está funcionando antes de comunicar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia recebe um telefonema que contém uma ameaça vaga e solicita informações sobre o superior. Como o Vigia deve reagir?",
    answers: {
      a: "Fornecer o nome do superior imediatamente, para acalmar a situação.",
      b: "Desligar o telefone imediatamente e não registrar nada.",
      c: "Manter a calma, não fornecer nenhuma informação sigilosa e registrar todos os detalhes da chamada (horário, voz, conteúdo) para posterior comunicação à chefia.",
      d: "Fazer perguntas pessoais ao interlocutor para intimidá-lo.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Um colega de trabalho sofre um corte profundo no braço e está sangrando muito. Após chamar o serviço de emergência, qual a ação imediata do Vigia?",
    answers: {
      a: "Levantar o braço da vítima e apertar levemente acima do corte.",
      b: "Fazer a vítima beber água para se acalmar e estancar o sangramento naturalmente.",
      c: "Usar luvas (se disponíveis) e fazer pressão direta e firme sobre o ferimento com um pano limpo ou gaze para controlar a hemorragia.",
      d: "Esperar a chegada do SAMU, pois qualquer intervenção pode piorar a situação.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o principal agente extintor para fogos de Classe A (materiais sólidos como madeira, papel)?",
    answers: {
      a: "Gás Carbônico (CO2)",
      b: "Pó Químico Seco (PQS)",
      c: "Água, por atuar por resfriamento e abafamento.",
      d: "Espuma Mecânica.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Um funcionário de alto escalão solicita que o Vigia ignore um procedimento de segurança. A conduta ética do Vigia é:",
    answers: {
      a: "Atender ao pedido do superior, pois ele tem mais autoridade.",
      b: "Fingir que atendeu ao pedido, mas secretamente manter o procedimento.",
      c: "Recusar-se educadamente a quebrar o procedimento de segurança, explicando que sua função é zelar pela segurança de todos e do patrimônio.",
      d: "Comunicar à imprensa sobre a quebra de segurança.",
    },
    correctAnswer: "c",
  },
  {
    question: "O que significa 'Vigilância' no contexto da função de Vigia?",
    answers: {
      a: "A ação de portar arma de fogo em locais públicos.",
      b: "A observação atenta e constante de um local ou área para prevenir, detectar e inibir anormalidades.",
      c: "A atividade de cobrança e fiscalização de impostos.",
      d: "A função de limpeza e conservação de ambientes internos.",
    },
    correctAnswer: "b",
  },
  {
    question: "O Vigia deve acatar ordens de quem?",
    answers: {
      a: "De qualquer funcionário mais antigo da instituição.",
      b: "Somente de seus superiores imediatos ou de quem for formalmente designado para dar ordens na área de segurança e controle.",
      c: "De qualquer pessoa que esteja acima do Vigia na hierarquia geral.",
      d: "Apenas as ordens escritas, ignorando as verbais.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O Vigia está inspecionando mochilas na saída e um funcionário se recusa. Qual o procedimento, considerando que a revista está prevista nas normas da empresa?",
    answers: {
      a: "Utilizar força para revistar a mochila do funcionário.",
      b: "Deixar o funcionário ir e não fazer nada para evitar conflito.",
      c: "Explicar calmamente a norma, solicitar a presença de um superior ou testemunha e, se a recusa persistir, registrar a ocorrência no livro.",
      d: "Confiscar a mochila até que o funcionário concorde com a revista.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a principal anomalia que o Vigia deve buscar ao inspecionar janelas e portas durante a ronda?",
    answers: {
      a: "Sujeira acumulada nas esquadrias.",
      b: "Pintura descascada ou vidros rachados.",
      c: "Sinais de arrombamento, dano físico, ou que estejam destrancadas ou abertas sem motivo aparente.",
      d: "A presença de insetos ou pequenos animais.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a maneira mais eficaz de garantir que um recado urgente transmitido pelo telefone seja devidamente entregue?",
    answers: {
      a: "Transmitir o recado de forma vaga e confiar na memória.",
      b: "Gritar o recado para o destinatário mais próximo no prédio.",
      c: "Anotar o recado detalhadamente, incluindo nome do remetente e destinatário, e confirmar a entrega pessoalmente ou por meio de comunicação interna segura.",
      d: "Anotar apenas o número de telefone e dizer que a pessoa ligue de volta.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Um colega está engasgado e incapaz de tossir ou falar. O que o Vigia treinado deve tentar fazer imediatamente?",
    answers: {
      a: "Oferecer água para a pessoa tentar engolir o objeto.",
      b: "Deitar a pessoa no chão para que ela relaxe.",
      c: "Aplicar a Manobra de Heimlich (compressões abdominais) rapidamente.",
      d: "Tentar remover o objeto com o dedo, introduzindo-o na boca da vítima.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em um incêndio de Classe C (equipamentos elétricos), por que é perigoso usar água?",
    answers: {
      a: "Porque a água danifica permanentemente o equipamento.",
      b: "Porque a água é condutora de eletricidade e pode eletrocutar o Vigia ou espalhar o fogo.",
      c: "Porque a água aumenta a temperatura do equipamento.",
      d: "Porque a água reage com os metais e libera gases tóxicos.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O Vigia é solicitado a mentir em um relatório para proteger um superior. Sua conduta deve ser baseada em qual princípio?",
    answers: {
      a: "Hierarquia, atendendo ao pedido do superior.",
      b: "Economia processual, simplificando o relatório.",
      c: "Honestidade e veracidade. O relatório deve refletir exatamente os fatos observados, independentemente das consequências para terceiros.",
      d: "Discrição, omitindo a informação sem mentir.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia encontra R$ 100,00 no chão do pátio. Qual o procedimento correto e ético?",
    answers: {
      a: "Guardar o dinheiro consigo, pois não se sabe a quem pertence.",
      b: "Entregar imediatamente o valor à chefia ou ao setor de achados e perdidos, registrando a entrega.",
      c: "Usar o dinheiro para comprar algo para si e para os colegas.",
      d: "Deixar o dinheiro onde está para ver se o dono volta para buscar.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Quem define as instruções de trabalho (o que e como o Vigia deve fazer) e as regras de segurança?",
    answers: {
      a: "Os próprios Vigias em consenso, com base na experiência.",
      b: "A chefia imediata e o setor de segurança da instituição, através de ordens de serviço e procedimentos operacionais.",
      c: "Qualquer funcionário de cargo superior.",
      d: "O último Vigia que trabalhou no posto.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Um visitante se recusa a preencher o formulário de identificação, alegando que é um incômodo. O Vigia deve:",
    answers: {
      a: "Permitir a entrada, pois o formulário é apenas um protocolo.",
      b: "Permitir a entrada e preencher o formulário com dados falsos.",
      c: "Explicar que o preenchimento é uma regra de segurança obrigatória para acesso à área, e que, sem ele, a entrada não pode ser permitida.",
      d: "Ligar para o superior para pedir uma exceção.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Ao realizar a ronda em um pátio de estacionamento, o Vigia encontra um veículo com a porta aberta e as chaves na ignição. Qual a ação imediata?",
    answers: {
      a: "Apenas registrar no livro, sem tocar no veículo.",
      b: "Ligar o veículo e levá-lo para um local mais seguro.",
      c: "Retirar as chaves, trancar o veículo (se possível) e comunicar imediatamente o fato ao superior ou proprietário (se identificado), registrando a ocorrência.",
      d: "Esperar ao lado do carro até o proprietário voltar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a principal função do registro de ocorrências (livro de ocorrências) para o serviço de vigilância?",
    answers: {
      a: "Servir como um diário de bordo para o desabafo do Vigia.",
      b: "Ajudar o Vigia a lembrar de quem lhe deve um favor.",
      c: "Servir como documento histórico e prova legal de todos os eventos, atividades e anormalidades ocorridas durante o turno.",
      d: "Listar os materiais de limpeza utilizados durante o dia.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de queimadura de primeiro grau (vermelhidão e dor leve), qual a primeira medida de primeiros socorros?",
    answers: {
      a: "Cobrir a área com manteiga ou pasta de dente.",
      b: "Furar as bolhas que aparecerem para liberar o líquido.",
      c: "Esfregar gelo diretamente na queimadura.",
      d: "Resfriar a área queimada imediatamente com água corrente fria por vários minutos.",
    },
    correctAnswer: "d",
  },
  {
    question: "O que é o 'triângulo do fogo'?",
    answers: {
      a: "A relação entre o Vigia, o patrimônio e a polícia.",
      b: "Os três elementos essenciais necessários para que haja combustão: Combustível, Comburente (Oxigênio) e Calor.",
      c: "Os três tipos de extintores mais comuns (água, CO2 e PQS).",
      d: "A área de maior risco de incêndio em uma planta industrial.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o princípio que estabelece que o Vigia deve tratar a todos os cidadãos e colegas com cortesia, sem distinção?",
    answers: {
      a: "Eficiência.",
      b: "Urbanidade e Impessoalidade.",
      c: "Segregação.",
      d: "Personalidade.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se o Vigia notar que um equipamento importante (ex: gerador) está fazendo um barulho anormal, sua conduta deve ser:",
    answers: {
      a: "Desligar o equipamento imediatamente para evitar a quebra.",
      b: "Ignorar o barulho, pois o equipamento está funcionando.",
      c: "Comunicar imediatamente o superior e o setor técnico responsável, registrando a anormalidade, pois pode indicar um risco futuro.",
      d: "Abrir o equipamento e tentar identificar a causa do barulho.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Um funcionário de um setor vizinho pede ao Vigia para fazer um serviço que não consta em suas atribuições. O Vigia deve:",
    answers: {
      a: "Aceitar a tarefa para demonstrar boa vontade.",
      b: "Realizar a tarefa, mas cobrar um favor em troca.",
      c: "Recusar-se educadamente, informando que suas tarefas são definidas pela sua chefia e que ele não pode se ausentar de seu posto ou função.",
      d: "Ligar para a chefia do funcionário vizinho para reclamar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento correto para liberar a saída de materiais de alto valor da instituição?",
    answers: {
      a: "Basta a autorização verbal de qualquer funcionário.",
      b: "Confiar na palavra do portador do material.",
      c: "Verificar se a autorização de saída possui a assinatura ou carimbo do superior responsável, confrontando o documento com os itens a serem retirados.",
      d: "Deixar o material sair e pedir para o superior assinar depois.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o principal foco de atenção do Vigia ao inspecionar as áreas de caixotes de lixo e descarte?",
    answers: {
      a: "A cor dos sacos de lixo.",
      b: "O peso excessivo dos caixotes.",
      c: "Prevenção de incêndios (descarte inadequado de materiais inflamáveis) e o descarte indevido de documentos ou materiais sigilosos.",
      d: "O cheiro forte que emana dos caixotes.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Após uma ocorrência, o Vigia é solicitado a preencher um Relatório de Ocorrência. O que deve ser priorizado na redação?",
    answers: {
      a: "Detalhes pessoais e emocionais do Vigia.",
      b: "Opiniões e julgamentos sobre o ocorrido.",
      c: "Clareza, objetividade, uso de linguagem formal e descrição fiel dos fatos (quem, o quê, quando, onde, como e porquê), sem juízo de valor.",
      d: "Termos técnicos e jargões da segurança.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de crise convulsiva de um indivíduo, qual a conduta INCORRETA do Vigia?",
    answers: {
      a: "Garantir que a pessoa esteja em um local seguro, afastado de objetos perigosos.",
      b: "Afastar os curiosos e aguardar o fim da crise.",
      c: "Tentar segurar a pessoa ou colocar objetos na sua boca para evitar que ela morda a língua.",
      d: "Cronometrar a duração da crise convulsiva.",
    },
    correctAnswer: "c",
  },
  {
    question: "Qual a função principal do alarme de incêndio?",
    answers: {
      a: "Combater o fogo automaticamente.",
      b: "Liberar fumaça tóxica para assustar os invasores.",
      c: "Alertar o maior número de pessoas o mais rápido possível sobre a existência de fogo para que a evacuação possa começar.",
      d: "Informar apenas o Vigia sobre o local do fogo.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia deve utilizar o celular pessoal durante o horário de serviço?",
    answers: {
      a: "Sim, para manter contato com a família e amigos, pois é um direito.",
      b: "Sim, para jogar e passar o tempo quando o movimento estiver fraco.",
      c: "Apenas para emergências ou uso estritamente profissional, devendo evitar o uso para assuntos particulares que desviem a atenção da vigilância.",
      d: "Apenas se estiver com o fone de ouvido para não incomodar os colegas.",
    },
    correctAnswer: "c",
  },
  {
    question: "Para um Vigia, o que significa 'zelar pelo patrimônio'?",
    answers: {
      a: "Apenas cuidar dos objetos de uso pessoal do superior.",
      b: "Garantir a integridade física de bens móveis e imóveis, prevenindo danos, furtos, roubos e vandalismo.",
      c: "Fazer a limpeza das salas de reuniões.",
      d: "Controlar a entrada de correspondências e documentos.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Um Vigia tem o direito de aplicar punições a um funcionário que desrespeitou as normas?",
    answers: {
      a: "Sim, ele tem poder disciplinar no local de trabalho.",
      b: "Somente se o funcionário for de cargo inferior ao dele.",
      c: "Não. A função do Vigia é apenas relatar e registrar o ocorrido no Livro de Ocorrências e para o superior, cabendo a outros setores a aplicação de penalidades.",
      d: "Apenas se for uma situação de flagrante desrespeito.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento ao permitir o acesso de uma equipe de serviço (ex: limpeza ou manutenção externa) após o horário normal de expediente?",
    answers: {
      a: "Abrir a porta e deixar a equipe trabalhar, pois eles são de serviço.",
      b: "Apenas registrar a hora de entrada do líder da equipe.",
      c: "Verificar a Ordem de Serviço ou autorização, registrar a entrada de cada membro da equipe e conferir a saída de todos.",
      d: "Deixar o acesso liberado, pois é uma equipe de confiança.",
    },
    correctAnswer: "c",
  },
  {
    question: "O que é um 'ponto vulnerável' em uma ronda de vigilância?",
    answers: {
      a: "Um ponto de descanso onde o Vigia pode parar por um tempo.",
      b: "Qualquer local ou objeto que apresente um risco elevado de segurança, como portões antigos, muros baixos, áreas escuras ou câmeras inoperantes.",
      c: "O local onde o Vigia guarda seus pertences pessoais.",
      d: "Uma área de grande fluxo de funcionários.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Ao registrar uma ocorrência de natureza delicada, como uma discussão entre funcionários, o Vigia deve registrar:",
    answers: {
      a: "Quem ele acha que estava certo e quem estava errado.",
      b: "Apenas os fatos observados, as falas diretas (se relevantes) e as partes envolvidas, mantendo a imparcialidade e evitando opiniões.",
      c: "O Vigia deve evitar registrar discussões para não criar problemas.",
      d: "O nome do funcionário que ele considera o mais 'problemático'.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual a melhor forma de proteger a vítima de trauma na cabeça e pescoço (coluna cervical) enquanto se aguarda o socorro especializado?",
    answers: {
      a: "Tentar fazer a vítima se levantar e caminhar lentamente.",
      b: "Aplicar gelo na cabeça e no pescoço da vítima.",
      c: "Não mover a vítima sob hipótese alguma, imobilizando a cabeça e o pescoço (se possível) para evitar lesões medulares.",
      d: "Mover a vítima para um local mais confortável e ventilado.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia identifica o cheiro de gás em uma sala. Qual a primeira ação correta e segura?",
    answers: {
      a: "Acender a luz para inspecionar a fonte do cheiro.",
      b: "Tentar encontrar a fonte do vazamento usando um isqueiro.",
      c: "Não acender ou apagar luzes, ventilar o ambiente abrindo janelas (se seguro) e comunicar imediatamente a emergência.",
      d: "Correr e tocar o alarme de incêndio.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O que a discrição profissional exige do Vigia em relação às informações internas?",
    answers: {
      a: "Divulgar informações sigilosas para a imprensa, em nome da transparência.",
      b: "Comentar com a família e amigos sobre as rotinas e falhas de segurança da instituição.",
      c: "Manter o sigilo sobre dados, rotinas, falhas de segurança ou conversas que possam prejudicar a instituição se divulgadas.",
      d: "Usar informações sigilosas para obter vantagens pessoais.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o papel do Vigia na conservação de bens e equipamentos da instituição?",
    answers: {
      a: "Apenas utilizar os equipamentos para seu próprio benefício.",
      b: "Consertar os equipamentos que apresentarem defeito.",
      c: "Notificar e registrar qualquer dano, mau uso ou desperdício de materiais, garantindo que o patrimônio seja usado adequadamente.",
      d: "Comprar novos equipamentos sem autorização.",
    },
    correctAnswer: "c",
  },
  {
    question: "O Vigia deve se submeter à fiscalização e orientação de:",
    answers: {
      a: "Qualquer funcionário da instituição, independentemente do cargo.",
      b: "Somente pessoas da área de segurança.",
      c: "Qualquer superior hierárquico, mesmo que não seja da área de segurança, desde que a ordem esteja de acordo com as normas da instituição.",
      d: "Apenas ao Vigia que está há mais tempo na função.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Ao receber um crachá de identificação de volta de um visitante, o Vigia deve:",
    answers: {
      a: "Apenas jogar o crachá em uma caixa de devolução.",
      b: "Verificar se o crachá é o mesmo que foi entregue, se está em bom estado e registrar a hora exata da saída.",
      c: "Entregar o crachá para o próximo visitante, para economizar tempo.",
      d: "Perguntar ao visitante se ele encontrou algum colega de trabalho.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o procedimento ao notar um grupo de pessoas em atitude suspeita nas proximidades do perímetro da instituição?",
    answers: {
      a: "Aproximar-se sozinho e confrontar o grupo imediatamente.",
      b: "Manter a observação discreta, evitar o confronto, e comunicar a situação à central de segurança ou, se necessário e sob orientação, às autoridades competentes.",
      c: "Fazer um gesto ameaçador para intimidar o grupo.",
      d: "Fugir do local para garantir sua segurança pessoal.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O que é essencial incluir no registro de uma tentativa de invasão (ocorrência)?",
    answers: {
      a: "O nome completo do Vigia.",
      b: "A data, hora, local exato, descrição detalhada dos fatos (o que viram/ouviram), e as ações tomadas pelo Vigia (ligou para quem).",
      c: "A opinião do Vigia sobre a motivação dos invasores.",
      d: "O resultado do último jogo de futebol.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se um Vigia encontrar uma pessoa inconsciente, mas respirando, sua primeira preocupação após chamar ajuda é:",
    answers: {
      a: "Dar um tapa leve no rosto para que a pessoa acorde.",
      b: "Dar algo para a pessoa cheirar, como álcool ou amônia.",
      c: "Garantir que as vias aéreas estejam desobstruídas e colocar a pessoa em Posição Lateral de Segurança (PLS), se não houver trauma.",
      d: "Tentar fazer a pessoa beber água imediatamente.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a melhor atitude do Vigia ao notar que um incêndio é grande demais para ser contido com o extintor disponível?",
    answers: {
      a: "Tentar apagar o fogo sozinho, arriscando a própria vida.",
      b: "Abandonar a tentativa de combate, acionar o alarme de incêndio e focar na evacuação segura das pessoas.",
      c: "Esperar para ver se o fogo se apaga sozinho.",
      d: "Ligar para a imprensa para registrar o incêndio.",
    },
    correctAnswer: "b",
  },
  {
    question: "Em qual situação o Vigia está agindo com **impessoalidade**?",
    answers: {
      a: "Ao liberar o acesso de um amigo sem a devida identificação.",
      b: "Ao tratar um parente com a mesma exigência de identificação e registro aplicada a qualquer outro visitante.",
      c: "Ao aplicar regras mais rigorosas a pessoas que ele não gosta.",
      d: "Ao ceder a pressões de funcionários de alto escalão.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "A principal diferença entre o papel do Vigia e o da Polícia Militar (PM) é:",
    answers: {
      a: "O Vigia tem poder de polícia, mas a PM não.",
      b: "O Vigia pode prender em flagrante, e a PM não.",
      c: "O Vigia realiza vigilância e proteção patrimonial (preventiva/privada), enquanto a PM realiza policiamento ostensivo e repressivo (segurança pública).",
      d: "O Vigia porta arma de fogo, e a PM não.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o papel do Vigia na manutenção da disciplina no ambiente de trabalho?",
    answers: {
      a: "Aplicar advertências e suspensões aos funcionários.",
      b: "Não intervir diretamente, mas sim observar e registrar as situações de indisciplina para que o superior ou setor de RH tome as medidas cabíveis.",
      c: "Fazer uma 'punição' informal, como um castigo verbal.",
      d: "Reunir os funcionários e dar um sermão sobre a disciplina.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o motivo principal para registrar a hora de entrada e saída de TODOS os visitantes e prestadores de serviço?",
    answers: {
      a: "Para controlar o tempo que a pessoa passou no banheiro.",
      b: "Para fins de estatística anual da instituição.",
      c: "Para saber quem está no prédio em caso de emergência (controle de evacuação) e para fins de rastreabilidade e segurança.",
      d: "Para criar um ranking de visitantes mais frequentes.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia deve inspecionar no quadro de energia elétrica durante a ronda?",
    answers: {
      a: "Apenas se tiver conhecimento técnico para reparos.",
      b: "Sinais de superaquecimento (cheiro de queimado), fusíveis queimados ou ruídos anormais, comunicando o setor técnico imediatamente.",
      c: "Verificar se as contas de luz estão pagas.",
      d: "Desligar e ligar a chave geral para testar o sistema.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se o Vigia for questionado por um repórter sobre um incidente grave ocorrido, ele deve:",
    answers: {
      a: "Prestar todas as informações, pois é um servidor público e deve ser transparente.",
      b: "Inventar uma história para proteger a imagem da instituição.",
      c: "Recusar-se educadamente a prestar qualquer informação, orientando o repórter a procurar o setor de Comunicação Social ou o superior da instituição.",
      d: "Pedir dinheiro ao repórter em troca de informações sigilosas.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de suspeita de fratura, qual é a ação primordial do Vigia?",
    answers: {
      a: "Tentar alinhar o osso da vítima imediatamente.",
      b: "Imobilizar o membro ou área lesionada (com cuidado) no local onde se encontra e nunca tentar colocar o osso no lugar ou mover a vítima bruscamente.",
      c: "Dar uma massagem no local para aliviar a dor.",
      d: "Fazer a vítima caminhar para testar a gravidade da fratura.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Os extintores devem ser inspecionados periodicamente pelo Vigia?",
    answers: {
      a: "Não, essa é uma função exclusiva do Corpo de Bombeiros.",
      b: "Apenas a cada seis meses, durante a manutenção preventiva.",
      c: "Sim. Ele deve checar se estão nos locais corretos, desobstruídos, com a validade em dia e o lacre intacto (sinalização).",
      d: "Somente se o Vigia notar algum dano visível.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em um incêndio de Classe B (líquidos inflamáveis), qual extintor deve ser EVITADO?",
    answers: {
      a: "Pó Químico Seco (PQS).",
      b: "Gás Carbônico (CO2).",
      c: "Água (H2O), pois pode espalhar o líquido inflamável e o fogo, ao invés de extingui-lo.",
      d: "Espuma Mecânica.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o princípio ético que rege a proibição do Vigia em aceitar presentes ou gratificações (caixinha) de terceiros?",
    answers: {
      a: "Urbanidade e cortesia.",
      b: "Eficiência e celeridade.",
      c: "Lealdade à Instituição e Moralidade (evitar conflitos de interesse e corrupção).",
      d: "Hierarquia e subordinação.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia nota que as câmeras de segurança não cobrem uma determinada área (ponto cego). Sua ação é:",
    answers: {
      a: "Ignorar, pois as câmeras são de responsabilidade da empresa contratada.",
      b: "Tentar reposicionar as câmeras sem autorização.",
      c: "Notificar imediatamente o superior ou o setor de segurança para que a falha seja corrigida e redobrar a atenção nessa área durante a ronda.",
      d: "Passar a maior parte do seu tempo nesse ponto cego.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Se uma ordem de um superior for manifestamente ilegal, o Vigia deve:",
    answers: {
      a: "Cumpri-la imediatamente, pois ordens de superiores não se discutem.",
      b: "Cumpri-la e registrar o fato em um documento secreto.",
      c: "Recusar-se a cumpri-la, comunicando a recusa por escrito (se possível) a um superior de hierarquia superior, para evitar ser cúmplice de um ato ilícito.",
      d: "Pedir demissão para evitar problemas.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Ao receber um visitante que demonstra nervosismo e recusa-se a retirar óculos escuros ou boné na recepção, o Vigia deve:",
    answers: {
      a: "Permitir o acesso, desde que o visitante assine o livro.",
      b: "Ignorar a recusa, pois é um direito do visitante usar acessórios.",
      c: "Solicitar com firmeza a retirada dos acessórios para a identificação visual, explicando que é uma regra de segurança e, em caso de recusa, negar o acesso.",
      d: "Chamar a polícia imediatamente.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a ação ao encontrar uma área de uso proibido com sinais recentes de acesso (ex: bitucas de cigarro, porta levemente aberta)?",
    answers: {
      a: "Apenas fechar a porta e seguir a ronda.",
      b: "Entrar na área sozinho para tentar prender quem estava lá.",
      c: "Acionar a central/superior, inspecionar a área com cautela (se autorizado) e isolar o local para que se possa investigar a violação.",
      d: "Fazer uma foto da bituca de cigarro e jogar no lixo.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a característica essencial da informação a ser repassada no repasse de turno?",
    answers: {
      a: "Ser divertida e cheia de fofocas.",
      b: "Ser concisa, relevante e completa, focando em pendências, anormalidades e eventos importantes do turno que se encerra.",
      c: "Apenas relatar sobre a ausência de ocorrências.",
      d: "Um relatório de uma página inteira sobre cada detalhe.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O que NUNCA se deve fazer ao lidar com uma vítima de intoxicação (envenenamento)?",
    answers: {
      a: "Chamar o SAMU (192).",
      b: "Tentar identificar a substância ingerida.",
      c: "Provocar o vômito, a menos que seja especificamente instruído por um médico ou centro de intoxicação.",
      d: "Manter a vítima acordada e em repouso.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual extintor é ideal para combater fogo em equipamentos de cozinha (óleo e gordura, Classe K)?",
    answers: {
      a: "Extintor de Água.",
      b: "Extintor de CO2.",
      c: "Extintor Químico Úmido (Classe K).",
      d: "Extintor de Pó Químico Seco (PQS).",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Se o Vigia for submetido a assédio ou má conduta por parte de um superior, sua conduta deve ser:",
    answers: {
      a: "Ignorar e esperar que o problema se resolva sozinho.",
      b: "Avisar um colega, mas não tomar nenhuma atitude formal.",
      c: "Registrar os fatos e buscar imediatamente o apoio do setor de RH, Ouvidoria ou de uma autoridade superior, conforme o procedimento da instituição.",
      d: "Revida o assédio, usando a mesma linguagem.",
    },
    correctAnswer: "c",
  },
  {
    question: "A segurança patrimonial é uma atividade que deve ser:",
    answers: {
      a: "Executada apenas quando houver risco iminente.",
      b: "Planejada, organizada e contínua (24 horas), exigindo a coordenação das ações do Vigia com os sistemas de segurança (eletrônicos).",
      c: "Interrompida durante os feriados e fins de semana.",
      d: "Executada apenas pelo Vigia, sem depender de sistemas eletrônicos.",
    },
    correctAnswer: "b",
  },
  {
    question: "Qual a principal diferença entre Vigia e Porteiro?",
    answers: {
      a: "O Vigia trabalha à noite e o Porteiro, de dia.",
      b: "O Vigia tem salário maior que o Porteiro.",
      c: "O Vigia foca na segurança do patrimônio (rondas, prevenção de furtos), enquanto o Porteiro foca no atendimento e controle de fluxo de pessoas (função mais social/administrativa).",
      d: "O Vigia só trabalha em prédios públicos e o Porteiro, em privados.",
    },
    correctAnswer: "c",
  },
  {
    question: "Ao revistar uma bolsa, o Vigia deve:",
    answers: {
      a: "Forçar a abertura da bolsa se houver resistência.",
      b: "Realizar a inspeção visual apenas com a anuência do proprietário e na presença de uma testemunha (se possível), mantendo o respeito e a discrição.",
      c: "Revirar todos os pertences do proprietário para garantir que não haja nada escondido.",
      d: "Fazer comentários sobre os itens pessoais encontrados na bolsa.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual a finalidade de inspecionar a área externa em busca de escadas, caixotes ou objetos empilhados próximos aos muros?",
    answers: {
      a: "Verificar se há material de construção sendo descartado.",
      b: "Coletar os objetos para uso próprio.",
      c: "Prevenir o uso desses objetos por invasores para escalar e acessar as dependências da instituição (facilitação de acesso).",
      d: "Confirmar que a equipe de limpeza está fazendo seu trabalho.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O que o Vigia deve inspecionar no quadro de energia elétrica durante a ronda?",
    answers: {
      a: "A cor dos fios elétricos.",
      b: "Sinais de superaquecimento (cheiro de queimado), fusíveis queimados ou ruídos anormais, comunicando o setor técnico imediatamente.",
      c: "O manual de instruções do quadro.",
      d: "A voltagem exata que está chegando aos equipamentos.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o erro mais comum e grave na redação de um Relatório de Ocorrência por um Vigia?",
    answers: {
      a: "Usar uma caneta de cor diferente da azul ou preta.",
      b: "Não deixar margem na folha do relatório.",
      c: "Incluir opiniões pessoais, juízos de valor (ex: 'o culpado foi o funcionário X') ou informações não verificadas.",
      d: "Não utilizar abreviações.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de choque elétrico em um colega, o que é a primeira e mais crucial ação do Vigia para a sua própria segurança e a da vítima?",
    answers: {
      a: "Tentar puxar a vítima pelo braço para afastá-la da corrente elétrica.",
      b: "Chamar a vítima pelo nome para que ela se solte.",
      c: "Desligar a fonte de energia elétrica (disjuntor) antes de tocar na vítima.",
      d: "Jogar água na vítima para interromper o choque.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em um incêndio de Classe B (líquidos inflamáveis), qual extintor deve ser EVITADO?",
    answers: {
      a: "Pó Químico Seco (PQS).",
      b: "Gás Carbônico (CO2).",
      c: "Água (H2O), pois pode espalhar o líquido inflamável e o fogo, ao invés de extingui-lo.",
      d: "Espuma Mecânica.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a consequência de um Vigia desviar-se de suas funções para atender a interesses particulares?",
    answers: {
      a: "Compromete a segurança do patrimônio e pode gerar uma falta grave (desvio de função) na esfera administrativa.",
      b: "Aumenta a sua produtividade pessoal.",
      c: "Não há consequência, desde que o desvio seja rápido.",
      d: "Melhora a relação com os colegas de trabalho.",
    },
    correctAnswer: "a",
  },
  {
    question: "Qual o principal meio de prevenir o vandalismo no patrimônio?",
    answers: {
      a: "Instalar placas proibindo o vandalismo.",
      b: "A presença ostensiva (visível) do Vigia, a realização de rondas sistemáticas e a manutenção de boas condições de iluminação e limpeza.",
      c: "Contratar uma empresa de limpeza especializada.",
      d: "Cobrir todas as paredes com tintas especiais.",
    },
    correctAnswer: "b",
  },
  {
    question: "A responsabilidade do Vigia termina quando:",
    answers: {
      a: "Apenas quando ele sai do prédio.",
      b: "Quando o seu horário de trabalho acaba.",
      c: "Ocorre a transmissão formal do serviço (o repasse de turno) para o Vigia que o sucede, com registro no livro de ocorrências.",
      d: "Quando ele desliga o rádio comunicador.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento ao encontrar um portão de veículos que foi deixado aberto acidentalmente?",
    answers: {
      a: "Anotar o fato e esperar que o responsável volte para fechar.",
      b: "Deixar o portão aberto para facilitar a saída de veículos.",
      c: "Fechar e trancar o portão imediatamente e registrar o fato (quem foi o responsável, se souber, e a hora) no Livro de Ocorrências.",
      d: "Chamar a polícia para investigar o portão aberto.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia encontra lixo hospitalar ou químico em um local indevido (fora do descarte correto). A ação correta é:",
    answers: {
      a: "Mudar o lixo de lugar, usando luvas de limpeza.",
      b: "Isolar a área, não tocar no material e comunicar imediatamente o superior e o setor responsável pelo gerenciamento de resíduos.",
      c: "Queimar o lixo para eliminá-lo.",
      d: "Abrir o lixo para verificar o conteúdo.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o momento ideal para o Vigia preencher o Livro de Ocorrências?",
    answers: {
      a: "No final do turno, para economizar tempo.",
      b: "Imediatamente após a ocorrência do fato, enquanto os detalhes ainda estão frescos na memória.",
      c: "Na semana seguinte, quando tiver mais tempo livre.",
      d: "Quando o superior solicitar o relatório.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Em caso de ataque por animal peçonhento (cobra, escorpião), o Vigia deve:",
    answers: {
      a: "Tentar sugar o veneno do local da picada.",
      b: "Amarrar um torniquete no membro afetado.",
      c: "Manter a vítima calma, evitar que ela se mova, e levá-la o mais rápido possível a um hospital com soro antiofídico ou antiescorpiônico.",
      d: "Dar bebidas alcoólicas para anestesiar a dor.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a principal função do extintor de Pó Químico Seco (PQS) na classificação de fogos?",
    answers: {
      a: "É eficaz apenas em fogos de Classe A.",
      b: "É eficaz em Classes B (líquidos) e C (elétricos), pois abafa e interrompe a reação química.",
      c: "É usado para resfriar objetos superaquecidos.",
      d: "É o único extintor que pode ser usado por Vigias não treinados.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o dever do Vigia ao notar um colega de trabalho dormindo no posto durante o horário de serviço?",
    answers: {
      a: "Acordar o colega e pedir para ele fingir que estava acordado.",
      b: "Tirar uma foto do colega para ridicularizá-lo.",
      c: "Registrar a ocorrência de forma objetiva e comunicar o superior imediato para que as providências administrativas sejam tomadas.",
      d: "Deixar o colega dormir, pois o Vigia não tem poder disciplinar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "No contexto da segurança, o que é um 'procedimento operacional padrão' (POP)?",
    answers: {
      a: "Um documento confidencial que só o superior pode ler.",
      b: "Uma lista de tarefas que o Vigia deve inventar diariamente.",
      c: "Um conjunto de instruções escritas e detalhadas que descreve a maneira correta de realizar uma tarefa de vigilância.",
      d: "Um sistema de alarme eletrônico avançado.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em uma situação de emergência (ex: inundação), o Vigia deve seguir a ordem de quem?",
    answers: {
      a: "Do funcionário mais velho no local.",
      b: "Do superior que estiver presente e responsável pela coordenação da emergência ou, na falta deste, das autoridades competentes (Bombeiros/Defesa Civil).",
      c: "Apenas do seu superior imediato, mesmo que ele esteja longe.",
      d: "Do Vigia que está há mais tempo no posto.",
    },
    correctAnswer: "b",
  },
  {
    question: "Qual o erro mais grave no controle de acesso de veículos?",
    answers: {
      a: "Não anotar a cor do veículo.",
      b: "Liberar um veículo para entrar ou sair sem verificar a autorização ou sem inspecionar a parte traseira ou o porta-malas (se for procedimento padrão).",
      c: "Anotar o nome do motorista de forma incompleta.",
      d: "Demorar mais de um minuto para abrir o portão.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Ao realizar a ronda em uma sala de servidores (CPD), o Vigia nota que a temperatura está muito elevada. O que ele deve fazer?",
    answers: {
      a: "Abrir a porta para ventilar a sala rapidamente.",
      b: "Comunicar imediatamente o superior e o setor de TI/Manutenção, pois o superaquecimento pode causar a queima dos equipamentos.",
      c: "Ligar o ar-condicionado mais forte.",
      d: "Ignorar, pois a sala de servidores é sempre quente.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se o Vigia for questionado por um repórter sobre um incidente grave ocorrido, ele deve:",
    answers: {
      a: "Prestar todas as informações, pois é um servidor público e deve ser transparente.",
      b: "Inventar uma história para proteger a imagem da instituição.",
      c: "Recusar-se educadamente a prestar qualquer informação, orientando o repórter a procurar o setor de Comunicação Social ou o superior da instituição.",
      d: "Pedir dinheiro ao repórter em troca de informações sigilosas.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de ferimento leve que o Vigia possa tratar no local, qual a sequência correta de procedimentos básicos?",
    answers: {
      a: "Cobrir com curativo e depois lavar com água e sabão.",
      b: "Lavar o ferimento com água e sabão, desinfetar (antisséptico) e proteger com curativo estéril.",
      c: "Desinfetar, cobrir e depois lavar com água.",
      d: "Aplicar pó de café no ferimento para estancar o sangue.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O Vigia deve tentar combater o fogo se for uma emergência de grandes proporções?",
    answers: {
      a: "Sim, é seu dever tentar apagar qualquer fogo.",
      b: "Não. A prioridade é salvar vidas e acionar o Corpo de Bombeiros (193), pois o combate profissional é essencial.",
      c: "Apenas se tiver outros Vigias para ajudar.",
      d: "Sim, usando baldes de água para ganhar tempo.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o dever do Vigia ao notar um colega de trabalho dormindo no posto durante o horário de serviço?",
    answers: {
      a: "Acordar o colega e pedir para ele fingir que estava acordado.",
      b: "Tirar uma foto do colega para ridicularizá-lo.",
      c: "Registrar a ocorrência de forma objetiva e comunicar o superior imediato para que as providências administrativas sejam tomadas.",
      d: "Deixar o colega dormir, pois o Vigia não tem poder disciplinar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o principal agente extintor para fogos de Classe A (materiais sólidos como madeira, papel)?",
    answers: {
      a: "Gás Carbônico (CO2)",
      b: "Pó Químico Seco (PQS)",
      c: "Água, por atuar por resfriamento e abafamento.",
      d: "Espuma Mecânica.",
    },
    correctAnswer: "c",
  },
  {
    question: "O que é o 'triângulo do fogo'?",
    answers: {
      a: "A relação entre o Vigia, o patrimônio e a polícia.",
      b: "Os três elementos essenciais necessários para que haja combustão: Combustível, Comburente (Oxigênio) e Calor.",
      c: "Os três tipos de extintores mais comuns (água, CO2 e PQS).",
      d: "A área de maior risco de incêndio em uma planta industrial.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o princípio que estabelece que o Vigia deve tratar a todos os cidadãos e colegas com cortesia, sem distinção?",
    answers: {
      a: "Eficiência.",
      b: "Urbanidade e Impessoalidade.",
      c: "Segregação.",
      d: "Personalidade.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se o Vigia notar que um equipamento importante (ex: gerador) está fazendo um barulho anormal, sua conduta deve ser:",
    answers: {
      a: "Desligar o equipamento imediatamente para evitar a quebra.",
      b: "Ignorar o barulho, pois o equipamento está funcionando.",
      c: "Comunicar imediatamente o superior e o setor técnico responsável, registrando a anormalidade, pois pode indicar um risco futuro.",
      d: "Abrir o equipamento e tentar identificar a causa do barulho.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Um funcionário de um setor vizinho pede ao Vigia para fazer um serviço que não consta em suas atribuições. O Vigia deve:",
    answers: {
      a: "Aceitar a tarefa para demonstrar boa vontade.",
      b: "Realizar a tarefa, mas cobrar um favor em troca.",
      c: "Recusar-se educadamente, informando que suas tarefas são definidas pela sua chefia e que ele não pode se ausentar de seu posto ou função.",
      d: "Ligar para a chefia do funcionário vizinho para reclamar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento correto para liberar a saída de materiais de alto valor da instituição?",
    answers: {
      a: "Basta a autorização verbal de qualquer funcionário.",
      b: "Confiar na palavra do portador do material.",
      c: "Verificar se a autorização de saída possui a assinatura ou carimbo do superior responsável, confrontando o documento com os itens a serem retirados.",
      d: "Deixar o material sair e pedir para o superior assinar depois.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o principal foco de atenção do Vigia ao inspecionar as áreas de caixotes de lixo e descarte?",
    answers: {
      a: "A cor dos sacos de lixo.",
      b: "O peso excessivo dos caixotes.",
      c: "Prevenção de incêndios (descarte inadequado de materiais inflamáveis) e o descarte indevido de documentos ou materiais sigilosos.",
      d: "O cheiro forte que emana dos caixotes.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Após uma ocorrência, o Vigia é solicitado a preencher um Relatório de Ocorrência. O que deve ser priorizado na redação?",
    answers: {
      a: "Detalhes pessoais e emocionais do Vigia.",
      b: "Opiniões e julgamentos sobre o ocorrido.",
      c: "Clareza, objetividade, uso de linguagem formal e descrição fiel dos fatos (quem, o quê, quando, onde, como e porquê), sem juízo de valor.",
      d: "Termos técnicos e jargões da segurança.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de crise convulsiva de um indivíduo, qual a conduta INCORRETA do Vigia?",
    answers: {
      a: "Garantir que a pessoa esteja em um local seguro, afastado de objetos perigosos.",
      b: "Afastar os curiosos e aguardar o fim da crise.",
      c: "Tentar segurar a pessoa ou colocar objetos na sua boca para evitar que ela morda a língua.",
      d: "Cronometrar a duração da crise convulsiva.",
    },
    correctAnswer: "c",
  },
  {
    question: "Qual a função principal do alarme de incêndio?",
    answers: {
      a: "Combater o fogo automaticamente.",
      b: "Liberar fumaça tóxica para assustar os invasores.",
      c: "Alertar o maior número de pessoas o mais rápido possível sobre a existência de fogo para que a evacuação possa começar.",
      d: "Informar apenas o Vigia sobre o local do fogo.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia deve utilizar o celular pessoal durante o horário de serviço?",
    answers: {
      a: "Sim, para manter contato com a família e amigos, pois é um direito.",
      b: "Sim, para jogar e passar o tempo quando o movimento estiver fraco.",
      c: "Apenas para emergências ou uso estritamente profissional, devendo evitar o uso para assuntos particulares que desviem a atenção da vigilância.",
      d: "Apenas se estiver com o fone de ouvido para não incomodar os colegas.",
    },
    correctAnswer: "c",
  },
  {
    question: "Para um Vigia, o que significa 'zelar pelo patrimônio'?",
    answers: {
      a: "Apenas cuidar dos objetos de uso pessoal do superior.",
      b: "Garantir a integridade física de bens móveis e imóveis, prevenindo danos, furtos, roubos e vandalismo.",
      c: "Fazer a limpeza das salas de reuniões.",
      d: "Controlar a entrada de correspondências e documentos.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Um Vigia tem o direito de aplicar punições a um funcionário que desrespeitou as normas?",
    answers: {
      a: "Sim, ele tem poder disciplinar no local de trabalho.",
      b: "Somente se o funcionário for de cargo inferior ao dele.",
      c: "Não. A função do Vigia é apenas relatar e registrar o ocorrido no Livro de Ocorrências e para o superior, cabendo a outros setores a aplicação de penalidades.",
      d: "Apenas se for uma situação de flagrante desrespeito.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento ao permitir o acesso de uma equipe de serviço (ex: limpeza ou manutenção externa) após o horário normal de expediente?",
    answers: {
      a: "Abrir a porta e deixar a equipe trabalhar, pois eles são de serviço.",
      b: "Apenas registrar a hora de entrada do líder da equipe.",
      c: "Verificar a Ordem de Serviço ou autorização, registrar a entrada de cada membro da equipe e conferir a saída de todos.",
      d: "Deixar o acesso liberado, pois é uma equipe de confiança.",
    },
    correctAnswer: "c",
  },
  {
    question: "O que é um 'ponto vulnerável' em uma ronda de vigilância?",
    answers: {
      a: "Um ponto de descanso onde o Vigia pode parar por um tempo.",
      b: "Qualquer local ou objeto que apresente um risco elevado de segurança, como portões antigos, muros baixos, áreas escuras ou câmeras inoperantes.",
      c: "O local onde o Vigia guarda seus pertences pessoais.",
      d: "Uma área de grande fluxo de funcionários.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Ao registrar uma ocorrência de natureza delicada, como uma discussão entre funcionários, o Vigia deve registrar:",
    answers: {
      a: "Quem ele acha que estava certo e quem estava errado.",
      b: "Apenas os fatos observados, as falas diretas (se relevantes) e as partes envolvidas, mantendo a imparcialidade e evitando opiniões.",
      c: "O Vigia deve evitar registrar discussões para não criar problemas.",
      d: "O nome do funcionário que ele considera o mais 'problemático'.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual a melhor forma de proteger a vítima de trauma na cabeça e pescoço (coluna cervical) enquanto se aguarda o socorro especializado?",
    answers: {
      a: "Tentar fazer a vítima se levantar e caminhar lentamente.",
      b: "Aplicar gelo na cabeça e no pescoço da vítima.",
      c: "Não mover a vítima sob hipótese alguma, imobilizando a cabeça e o pescoço (se possível) para evitar lesões medulares.",
      d: "Mover a vítima para um local mais confortável e ventilado.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia identifica o cheiro de gás em uma sala. Qual a primeira ação correta e segura?",
    answers: {
      a: "Acender a luz para inspecionar a fonte do cheiro.",
      b: "Tentar encontrar a fonte do vazamento usando um isqueiro.",
      c: "Não acender ou apagar luzes, ventilar o ambiente abrindo janelas (se seguro) e comunicar imediatamente a emergência.",
      d: "Correr e tocar o alarme de incêndio.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O que a discrição profissional exige do Vigia em relação às informações internas?",
    answers: {
      a: "Divulgar informações sigilosas para a imprensa, em nome da transparência.",
      b: "Comentar com a família e amigos sobre as rotinas e falhas de segurança da instituição.",
      c: "Manter o sigilo sobre dados, rotinas, falhas de segurança ou conversas que possam prejudicar a instituição se divulgadas.",
      d: "Usar informações sigilosas para obter vantagens pessoais.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o papel do Vigia na conservação de bens e equipamentos da instituição?",
    answers: {
      a: "Apenas utilizar os equipamentos para seu próprio benefício.",
      b: "Consertar os equipamentos que apresentarem defeito.",
      c: "Notificar e registrar qualquer dano, mau uso ou desperdício de materiais, garantindo que o patrimônio seja usado adequadamente.",
      d: "Comprar novos equipamentos sem autorização.",
    },
    correctAnswer: "c",
  },
  {
    question: "O Vigia deve se submeter à fiscalização e orientação de:",
    answers: {
      a: "Qualquer funcionário da instituição, independentemente do cargo.",
      b: "Somente pessoas da área de segurança.",
      c: "Qualquer superior hierárquico, mesmo que não seja da área de segurança, desde que a ordem esteja de acordo com as normas da instituição.",
      d: "Apenas ao Vigia que está há mais tempo na função.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Ao receber um crachá de identificação de volta de um visitante, o Vigia deve:",
    answers: {
      a: "Apenas jogar o crachá em uma caixa de devolução.",
      b: "Verificar se o crachá é o mesmo que foi entregue, se está em bom estado e registrar a hora exata da saída.",
      c: "Entregar o crachá para o próximo visitante, para economizar tempo.",
      d: "Perguntar ao visitante se ele encontrou algum colega de trabalho.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o procedimento ao notar um grupo de pessoas em atitude suspeita nas proximidades do perímetro da instituição?",
    answers: {
      a: "Aproximar-se sozinho e confrontar o grupo imediatamente.",
      b: "Manter a observação discreta, evitar o confronto, e comunicar a situação à central de segurança ou, se necessário e sob orientação, às autoridades competentes.",
      c: "Fazer um gesto ameaçador para intimidar o grupo.",
      d: "Fugir do local para garantir sua segurança pessoal.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O que é essencial incluir no registro de uma tentativa de invasão (ocorrência)?",
    answers: {
      a: "O nome completo do Vigia.",
      b: "A data, hora, local exato, descrição detalhada dos fatos (o que viram/ouviram), e as ações tomadas pelo Vigia (ligou para quem).",
      c: "A opinião do Vigia sobre a motivação dos invasores.",
      d: "O resultado do último jogo de futebol.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se um Vigia encontrar uma pessoa inconsciente, mas respirando, sua primeira preocupação após chamar ajuda é:",
    answers: {
      a: "Dar um tapa leve no rosto para que a pessoa acorde.",
      b: "Dar algo para a pessoa cheirar, como álcool ou amônia.",
      c: "Garantir que as vias aéreas estejam desobstruídas e colocar a pessoa em Posição Lateral de Segurança (PLS), se não houver trauma.",
      d: "Tentar fazer a pessoa beber água imediatamente.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a melhor atitude do Vigia ao notar que um incêndio é grande demais para ser contido com o extintor disponível?",
    answers: {
      a: "Tentar apagar o fogo sozinho, arriscando a própria vida.",
      b: "Abandonar a tentativa de combate, acionar o alarme de incêndio e focar na evacuação segura das pessoas.",
      c: "Esperar para ver se o fogo se apaga sozinho.",
      d: "Ligar para a imprensa para registrar o incêndio.",
    },
    correctAnswer: "b",
  },
  {
    question: "Em qual situação o Vigia está agindo com **impessoalidade**?",
    answers: {
      a: "Ao liberar o acesso de um amigo sem a devida identificação.",
      b: "Ao tratar um parente com a mesma exigência de identificação e registro aplicada a qualquer outro visitante.",
      c: "Ao aplicar regras mais rigorosas a pessoas que ele não gosta.",
      d: "Ao ceder a pressões de funcionários de alto escalão.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "A principal diferença entre o papel do Vigia e o da Polícia Militar (PM) é:",
    answers: {
      a: "O Vigia tem poder de polícia, mas a PM não.",
      b: "O Vigia pode prender em flagrante, e a PM não.",
      c: "O Vigia realiza vigilância e proteção patrimonial (preventiva/privada), enquanto a PM realiza policiamento ostensivo e repressivo (segurança pública).",
      d: "O Vigia porta arma de fogo, e a PM não.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o papel do Vigia na manutenção da disciplina no ambiente de trabalho?",
    answers: {
      a: "Aplicar advertências e suspensões aos funcionários.",
      b: "Não intervir diretamente, mas sim observar e registrar as situações de indisciplina para que o superior ou setor de RH tome as medidas cabíveis.",
      c: "Fazer uma 'punição' informal, como um castigo verbal.",
      d: "Reunir os funcionários e dar um sermão sobre a disciplina.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o motivo principal para registrar a hora de entrada e saída de TODOS os visitantes e prestadores de serviço?",
    answers: {
      a: "Para controlar o tempo que a pessoa passou no banheiro.",
      b: "Para fins de estatística anual da instituição.",
      c: "Para saber quem está no prédio em caso de emergência (controle de evacuação) e para fins de rastreabilidade e segurança.",
      d: "Para criar um ranking de visitantes mais frequentes.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia deve inspecionar no quadro de energia elétrica durante a ronda?",
    answers: {
      a: "A cor dos fios elétricos.",
      b: "Sinais de superaquecimento (cheiro de queimado), fusíveis queimados ou ruídos anormais, comunicando o setor técnico imediatamente.",
      c: "Verificar se as contas de luz estão pagas.",
      d: "Desligar e ligar a chave geral para testar o sistema.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o erro mais comum e grave na redação de um Relatório de Ocorrência por um Vigia?",
    answers: {
      a: "Usar uma caneta de cor diferente da azul ou preta.",
      b: "Não deixar margem na folha do relatório.",
      c: "Incluir opiniões pessoais, juízos de valor (ex: 'o culpado foi o funcionário X') ou informações não verificadas.",
      d: "Não utilizar abreviações.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de choque elétrico em um colega, o que é a primeira e mais crucial ação do Vigia para a sua própria segurança e a da vítima?",
    answers: {
      a: "Tentar puxar a vítima pelo braço para afastá-la da corrente elétrica.",
      b: "Chamar a vítima pelo nome para que ela se solte.",
      c: "Desligar a fonte de energia elétrica (disjuntor) antes de tocar na vítima.",
      d: "Jogar água na vítima para interromper o choque.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em um incêndio de Classe B (líquidos inflamáveis), qual extintor deve ser EVITADO?",
    answers: {
      a: "Pó Químico Seco (PQS).",
      b: "Gás Carbônico (CO2).",
      c: "Água (H2O), pois pode espalhar o líquido inflamável e o fogo, ao invés de extingui-lo.",
      d: "Espuma Mecânica.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a consequência de um Vigia desviar-se de suas funções para atender a interesses particulares?",
    answers: {
      a: "Compromete a segurança do patrimônio e pode gerar uma falta grave (desvio de função) na esfera administrativa.",
      b: "Aumenta a sua produtividade pessoal.",
      c: "Não há consequência, desde que o desvio seja rápido.",
      d: "Melhora a relação com os colegas de trabalho.",
    },
    correctAnswer: "a",
  },
  {
    question: "Qual o principal meio de prevenir o vandalismo no patrimônio?",
    answers: {
      a: "Instalar placas proibindo o vandalismo.",
      b: "A presença ostensiva (visível) do Vigia, a realização de rondas sistemáticas e a manutenção de boas condições de iluminação e limpeza.",
      c: "Contratar uma empresa de limpeza especializada.",
      d: "Cobrir todas as paredes com tintas especiais.",
    },
    correctAnswer: "b",
  },
  {
    question: "A responsabilidade do Vigia termina quando:",
    answers: {
      a: "Apenas quando ele sai do prédio.",
      b: "Quando o seu horário de trabalho acaba.",
      c: "Ocorre a transmissão formal do serviço (o repasse de turno) para o Vigia que o sucede, com registro no livro de ocorrências.",
      d: "Quando ele desliga o rádio comunicador.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento ao encontrar um portão de veículos que foi deixado aberto acidentalmente?",
    answers: {
      a: "Anotar o fato e esperar que o responsável volte para fechar.",
      b: "Deixar o portão aberto para facilitar a saída de veículos.",
      c: "Fechar e trancar o portão imediatamente e registrar o fato (quem foi o responsável, se souber, e a hora) no Livro de Ocorrências.",
      d: "Chamar a polícia para investigar o portão aberto.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia encontra lixo hospitalar ou químico em um local indevido (fora do descarte correto). A ação correta é:",
    answers: {
      a: "Mudar o lixo de lugar, usando luvas de limpeza.",
      b: "Isolar a área, não tocar no material e comunicar imediatamente o superior e o setor responsável pelo gerenciamento de resíduos.",
      c: "Queimar o lixo para eliminá-lo.",
      d: "Abrir o lixo para verificar o conteúdo.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o momento ideal para o Vigia preencher o Livro de Ocorrências?",
    answers: {
      a: "No final do turno, para economizar tempo.",
      b: "Imediatamente após a ocorrência do fato, enquanto os detalhes ainda estão frescos na memória.",
      c: "Na semana seguinte, quando tiver mais tempo livre.",
      d: "Quando o superior solicitar o relatório.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Em caso de ataque por animal peçonhento (cobra, escorpião), o Vigia deve:",
    answers: {
      a: "Tentar sugar o veneno do local da picada.",
      b: "Amarrar um torniquete no membro afetado.",
      c: "Manter a vítima calma, evitar que ela se mova, e levá-la o mais rápido possível a um hospital com soro antiofídico ou antiescorpiônico.",
      d: "Dar bebidas alcoólicas para anestesiar a dor.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a principal função do extintor de Pó Químico Seco (PQS) na classificação de fogos?",
    answers: {
      a: "É eficaz apenas em fogos de Classe A.",
      b: "É eficaz em Classes B (líquidos) e C (elétricos), pois abafa e interrompe a reação química.",
      c: "É usado para resfriar objetos superaquecidos.",
      d: "É o único extintor que pode ser usado por Vigias não treinados.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o dever do Vigia ao notar um colega de trabalho dormindo no posto durante o horário de serviço?",
    answers: {
      a: "Acordar o colega e pedir para ele fingir que estava acordado.",
      b: "Tirar uma foto do colega para ridicularizá-lo.",
      c: "Registrar a ocorrência de forma objetiva e comunicar o superior imediato para que as providências administrativas sejam tomadas.",
      d: "Deixar o colega dormir, pois o Vigia não tem poder disciplinar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "No contexto da segurança, o que é um 'procedimento operacional padrão' (POP)?",
    answers: {
      a: "Um documento confidencial que só o superior pode ler.",
      b: "Uma lista de tarefas que o Vigia deve inventar diariamente.",
      c: "Um conjunto de instruções escritas e detalhadas que descreve a maneira correta de realizar uma tarefa de vigilância.",
      d: "Um sistema de alarme eletrônico avançado.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em uma situação de emergência (ex: inundação), o Vigia deve seguir a ordem de quem?",
    answers: {
      a: "Do funcionário mais velho no local.",
      b: "Do superior que estiver presente e responsável pela coordenação da emergência ou, na falta deste, das autoridades competentes (Bombeiros/Defesa Civil).",
      c: "Apenas do seu superior imediato, mesmo que ele esteja longe.",
      d: "Do Vigia que está há mais tempo no posto.",
    },
    correctAnswer: "b",
  },
  {
    question: "Qual o erro mais grave no controle de acesso de veículos?",
    answers: {
      a: "Não anotar a cor do veículo.",
      b: "Liberar um veículo para entrar ou sair sem verificar a autorização ou sem inspecionar a parte traseira ou o porta-malas (se for procedimento padrão).",
      c: "Anotar o nome do motorista de forma incompleta.",
      d: "Demorar mais de um minuto para abrir o portão.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Ao realizar a ronda em uma sala de servidores (CPD), o Vigia nota que a temperatura está muito elevada. O que ele deve fazer?",
    answers: {
      a: "Abrir a porta para ventilar a sala rapidamente.",
      b: "Comunicar imediatamente o superior e o setor de TI/Manutenção, pois o superaquecimento pode causar a queima dos equipamentos.",
      c: "Ligar o ar-condicionado mais forte.",
      d: "Ignorar, pois a sala de servidores é sempre quente.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se o Vigia for questionado por um repórter sobre um incidente grave ocorrido, ele deve:",
    answers: {
      a: "Prestar todas as informações, pois é um servidor público e deve ser transparente.",
      b: "Inventar uma história para proteger a imagem da instituição.",
      c: "Recusar-se educadamente a prestar qualquer informação, orientando o repórter a procurar o setor de Comunicação Social ou o superior da instituição.",
      d: "Pedir dinheiro ao repórter em troca de informações sigilosas.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de ferimento leve que o Vigia possa tratar no local, qual a sequência correta de procedimentos básicos?",
    answers: {
      a: "Cobrir com curativo e depois lavar com água e sabão.",
      b: "Lavar o ferimento com água e sabão, desinfetar (antisséptico) e proteger com curativo estéril.",
      c: "Desinfetar, cobrir e depois lavar com água.",
      d: "Aplicar pó de café no ferimento para estancar o sangue.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O Vigia deve tentar combater o fogo se for uma emergência de grandes proporções?",
    answers: {
      a: "Sim, é seu dever tentar apagar qualquer fogo.",
      b: "Não. A prioridade é salvar vidas e acionar o Corpo de Bombeiros (193), pois o combate profissional é essencial.",
      c: "Apenas se tiver outros Vigias para ajudar.",
      d: "Sim, usando baldes de água para ganhar tempo.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o dever do Vigia ao notar um colega de trabalho dormindo no posto durante o horário de serviço?",
    answers: {
      a: "Acordar o colega e pedir para ele fingir que estava acordado.",
      b: "Tirar uma foto do colega para ridicularizá-lo.",
      c: "Registrar a ocorrência de forma objetiva e comunicar o superior imediato para que as providências administrativas sejam tomadas.",
      d: "Deixar o colega dormir, pois o Vigia não tem poder disciplinar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o principal agente extintor para fogos de Classe A (materiais sólidos como madeira, papel)?",
    answers: {
      a: "Gás Carbônico (CO2)",
      b: "Pó Químico Seco (PQS)",
      c: "Água, por atuar por resfriamento e abafamento.",
      d: "Espuma Mecânica.",
    },
    correctAnswer: "c",
  },
  {
    question: "O que é o 'triângulo do fogo'?",
    answers: {
      a: "A relação entre o Vigia, o patrimônio e a polícia.",
      b: "Os três elementos essenciais necessários para que haja combustão: Combustível, Comburente (Oxigênio) e Calor.",
      c: "Os três tipos de extintores mais comuns (água, CO2 e PQS).",
      d: "A área de maior risco de incêndio em uma planta industrial.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o princípio que estabelece que o Vigia deve tratar a todos os cidadãos e colegas com cortesia, sem distinção?",
    answers: {
      a: "Eficiência.",
      b: "Urbanidade e Impessoalidade.",
      c: "Segregação.",
      d: "Personalidade.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se o Vigia notar que um equipamento importante (ex: gerador) está fazendo um barulho anormal, sua conduta deve ser:",
    answers: {
      a: "Desligar o equipamento imediatamente para evitar a quebra.",
      b: "Ignorar o barulho, pois o equipamento está funcionando.",
      c: "Comunicar imediatamente o superior e o setor técnico responsável, registrando a anormalidade, pois pode indicar um risco futuro.",
      d: "Abrir o equipamento e tentar identificar a causa do barulho.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Um funcionário de um setor vizinho pede ao Vigia para fazer um serviço que não consta em suas atribuições. O Vigia deve:",
    answers: {
      a: "Aceitar a tarefa para demonstrar boa vontade.",
      b: "Realizar a tarefa, mas cobrar um favor em troca.",
      c: "Recusar-se educadamente, informando que suas tarefas são definidas pela sua chefia e que ele não pode se ausentar de seu posto ou função.",
      d: "Ligar para a chefia do funcionário vizinho para reclamar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento correto para liberar a saída de materiais de alto valor da instituição?",
    answers: {
      a: "Basta a autorização verbal de qualquer funcionário.",
      b: "Confiar na palavra do portador do material.",
      c: "Verificar se a autorização de saída possui a assinatura ou carimbo do superior responsável, confrontando o documento com os itens a serem retirados.",
      d: "Deixar o material sair e pedir para o superior assinar depois.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o principal foco de atenção do Vigia ao inspecionar as áreas de caixotes de lixo e descarte?",
    answers: {
      a: "A cor dos sacos de lixo.",
      b: "O peso excessivo dos caixotes.",
      c: "Prevenção de incêndios (descarte inadequado de materiais inflamáveis) e o descarte indevido de documentos ou materiais sigilosos.",
      d: "O cheiro forte que emana dos caixotes.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Após uma ocorrência, o Vigia é solicitado a preencher um Relatório de Ocorrência. O que deve ser priorizado na redação?",
    answers: {
      a: "Detalhes pessoais e emocionais do Vigia.",
      b: "Opiniões e julgamentos sobre o ocorrido.",
      c: "Clareza, objetividade, uso de linguagem formal e descrição fiel dos fatos (quem, o quê, quando, onde, como e porquê), sem juízo de valor.",
      d: "Termos técnicos e jargões da segurança.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de crise convulsiva de um indivíduo, qual a conduta INCORRETA do Vigia?",
    answers: {
      a: "Garantir que a pessoa esteja em um local seguro, afastado de objetos perigosos.",
      b: "Afastar os curiosos e aguardar o fim da crise.",
      c: "Tentar segurar a pessoa ou colocar objetos na sua boca para evitar que ela morda a língua.",
      d: "Cronometrar a duração da crise convulsiva.",
    },
    correctAnswer: "c",
  },
  {
    question: "Qual a função principal do alarme de incêndio?",
    answers: {
      a: "Combater o fogo automaticamente.",
      b: "Liberar fumaça tóxica para assustar os invasores.",
      c: "Alertar o maior número de pessoas o mais rápido possível sobre a existência de fogo para que a evacuação possa começar.",
      d: "Informar apenas o Vigia sobre o local do fogo.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia deve utilizar o celular pessoal durante o horário de serviço?",
    answers: {
      a: "Sim, para manter contato com a família e amigos, pois é um direito.",
      b: "Sim, para jogar e passar o tempo quando o movimento estiver fraco.",
      c: "Apenas para emergências ou uso estritamente profissional, devendo evitar o uso para assuntos particulares que desviem a atenção da vigilância.",
      d: "Apenas se estiver com o fone de ouvido para não incomodar os colegas.",
    },
    correctAnswer: "c",
  },
  {
    question: "Para um Vigia, o que significa 'zelar pelo patrimônio'?",
    answers: {
      a: "Apenas cuidar dos objetos de uso pessoal do superior.",
      b: "Garantir a integridade física de bens móveis e imóveis, prevenindo danos, furtos, roubos e vandalismo.",
      c: "Fazer a limpeza das salas de reuniões.",
      d: "Controlar a entrada de correspondências e documentos.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Um Vigia tem o direito de aplicar punições a um funcionário que desrespeitou as normas?",
    answers: {
      a: "Sim, ele tem poder disciplinar no local de trabalho.",
      b: "Somente se o funcionário for de cargo inferior ao dele.",
      c: "Não. A função do Vigia é apenas relatar e registrar o ocorrido no Livro de Ocorrências e para o superior, cabendo a outros setores a aplicação de penalidades.",
      d: "Apenas se for uma situação de flagrante desrespeito.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento ao permitir o acesso de uma equipe de serviço (ex: limpeza ou manutenção externa) após o horário normal de expediente?",
    answers: {
      a: "Abrir a porta e deixar a equipe trabalhar, pois eles são de serviço.",
      b: "Apenas registrar a hora de entrada do líder da equipe.",
      c: "Verificar a Ordem de Serviço ou autorização, registrar a entrada de cada membro da equipe e conferir a saída de todos.",
      d: "Deixar o acesso liberado, pois é uma equipe de confiança.",
    },
    correctAnswer: "c",
  },
  {
    question: "O que é um 'ponto vulnerável' em uma ronda de vigilância?",
    answers: {
      a: "Um ponto de descanso onde o Vigia pode parar por um tempo.",
      b: "Qualquer local ou objeto que apresente um risco elevado de segurança, como portões antigos, muros baixos, áreas escuras ou câmeras inoperantes.",
      c: "O local onde o Vigia guarda seus pertences pessoais.",
      d: "Uma área de grande fluxo de funcionários.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Ao registrar uma ocorrência de natureza delicada, como uma discussão entre funcionários, o Vigia deve registrar:",
    answers: {
      a: "Quem ele acha que estava certo e quem estava errado.",
      b: "Apenas os fatos observados, as falas diretas (se relevantes) e as partes envolvidas, mantendo a imparcialidade e evitando opiniões.",
      c: "O Vigia deve evitar registrar discussões para não criar problemas.",
      d: "O nome do funcionário que ele considera o mais 'problemático'.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual a melhor forma de proteger a vítima de trauma na cabeça e pescoço (coluna cervical) enquanto se aguarda o socorro especializado?",
    answers: {
      a: "Tentar fazer a vítima se levantar e caminhar lentamente.",
      b: "Aplicar gelo na cabeça e no pescoço da vítima.",
      c: "Não mover a vítima sob hipótese alguma, imobilizando a cabeça e o pescoço (se possível) para evitar lesões medulares.",
      d: "Mover a vítima para um local mais confortável e ventilado.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia identifica o cheiro de gás em uma sala. Qual a primeira ação correta e segura?",
    answers: {
      a: "Acender a luz para inspecionar a fonte do cheiro.",
      b: "Tentar encontrar a fonte do vazamento usando um isqueiro.",
      c: "Não acender ou apagar luzes, ventilar o ambiente abrindo janelas (se seguro) e comunicar imediatamente a emergência.",
      d: "Correr e tocar o alarme de incêndio.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O que a discrição profissional exige do Vigia em relação às informações internas?",
    answers: {
      a: "Divulgar informações sigilosas para a imprensa, em nome da transparência.",
      b: "Comentar com a família e amigos sobre as rotinas e falhas de segurança da instituição.",
      c: "Manter o sigilo sobre dados, rotinas, falhas de segurança ou conversas que possam prejudicar a instituição se divulgadas.",
      d: "Usar informações sigilosas para obter vantagens pessoais.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o papel do Vigia na conservação de bens e equipamentos da instituição?",
    answers: {
      a: "Apenas utilizar os equipamentos para seu próprio benefício.",
      b: "Consertar os equipamentos que apresentarem defeito.",
      c: "Notificar e registrar qualquer dano, mau uso ou desperdício de materiais, garantindo que o patrimônio seja usado adequadamente.",
      d: "Comprar novos equipamentos sem autorização.",
    },
    correctAnswer: "c",
  },
  {
    question: "O Vigia deve se submeter à fiscalização e orientação de:",
    answers: {
      a: "Qualquer funcionário da instituição, independentemente do cargo.",
      b: "Somente pessoas da área de segurança.",
      c: "Qualquer superior hierárquico, mesmo que não seja da área de segurança, desde que a ordem esteja de acordo com as normas da instituição.",
      d: "Apenas ao Vigia que está há mais tempo na função.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Ao receber um crachá de identificação de volta de um visitante, o Vigia deve:",
    answers: {
      a: "Apenas jogar o crachá em uma caixa de devolução.",
      b: "Verificar se o crachá é o mesmo que foi entregue, se está em bom estado e registrar a hora exata da saída.",
      c: "Entregar o crachá para o próximo visitante, para economizar tempo.",
      d: "Perguntar ao visitante se ele encontrou algum colega de trabalho.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o procedimento ao notar um grupo de pessoas em atitude suspeita nas proximidades do perímetro da instituição?",
    answers: {
      a: "Aproximar-se sozinho e confrontar o grupo imediatamente.",
      b: "Manter a observação discreta, evitar o confronto, e comunicar a situação à central de segurança ou, se necessário e sob orientação, às autoridades competentes.",
      c: "Fazer um gesto ameaçador para intimidar o grupo.",
      d: "Fugir do local para garantir sua segurança pessoal.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O que é essencial incluir no registro de uma tentativa de invasão (ocorrência)?",
    answers: {
      a: "O nome completo do Vigia.",
      b: "A data, hora, local exato, descrição detalhada dos fatos (o que viram/ouviram), e as ações tomadas pelo Vigia (ligou para quem).",
      c: "A opinião do Vigia sobre a motivação dos invasores.",
      d: "O resultado do último jogo de futebol.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se um Vigia encontrar uma pessoa inconsciente, mas respirando, sua primeira preocupação após chamar ajuda é:",
    answers: {
      a: "Dar um tapa leve no rosto para que a pessoa acorde.",
      b: "Dar algo para a pessoa cheirar, como álcool ou amônia.",
      c: "Garantir que as vias aéreas estejam desobstruídas e colocar a pessoa em Posição Lateral de Segurança (PLS), se não houver trauma.",
      d: "Tentar fazer a pessoa beber água imediatamente.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a melhor atitude do Vigia ao notar que um incêndio é grande demais para ser contido com o extintor disponível?",
    answers: {
      a: "Tentar apagar o fogo sozinho, arriscando a própria vida.",
      b: "Abandonar a tentativa de combate, acionar o alarme de incêndio e focar na evacuação segura das pessoas.",
      c: "Esperar para ver se o fogo se apaga sozinho.",
      d: "Ligar para a imprensa para registrar o incêndio.",
    },
    correctAnswer: "b",
  },
  {
    question: "Em qual situação o Vigia está agindo com **impessoalidade**?",
    answers: {
      a: "Ao liberar o acesso de um amigo sem a devida identificação.",
      b: "Ao tratar um parente com a mesma exigência de identificação e registro aplicada a qualquer outro visitante.",
      c: "Ao aplicar regras mais rigorosas a pessoas que ele não gosta.",
      d: "Ao ceder a pressões de funcionários de alto escalão.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "A principal diferença entre o papel do Vigia e o da Polícia Militar (PM) é:",
    answers: {
      a: "O Vigia tem poder de polícia, mas a PM não.",
      b: "O Vigia pode prender em flagrante, e a PM não.",
      c: "O Vigia realiza vigilância e proteção patrimonial (preventiva/privada), enquanto a PM realiza policiamento ostensivo e repressivo (segurança pública).",
      d: "O Vigia porta arma de fogo, e a PM não.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o papel do Vigia na manutenção da disciplina no ambiente de trabalho?",
    answers: {
      a: "Aplicar advertências e suspensões aos funcionários.",
      b: "Não intervir diretamente, mas sim observar e registrar as situações de indisciplina para que o superior ou setor de RH tome as medidas cabíveis.",
      c: "Fazer uma 'punição' informal, como um castigo verbal.",
      d: "Reunir os funcionários e dar um sermão sobre a disciplina.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o motivo principal para registrar a hora de entrada e saída de TODOS os visitantes e prestadores de serviço?",
    answers: {
      a: "Para controlar o tempo que a pessoa passou no banheiro.",
      b: "Para fins de estatística anual da instituição.",
      c: "Para saber quem está no prédio em caso de emergência (controle de evacuação) e para fins de rastreabilidade e segurança.",
      d: "Para criar um ranking de visitantes mais frequentes.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia deve inspecionar no quadro de energia elétrica durante a ronda?",
    answers: {
      a: "A cor dos fios elétricos.",
      b: "Sinais de superaquecimento (cheiro de queimado), fusíveis queimados ou ruídos anormais, comunicando o setor técnico imediatamente.",
      c: "Verificar se as contas de luz estão pagas.",
      d: "Desligar e ligar a chave geral para testar o sistema.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o erro mais comum e grave na redação de um Relatório de Ocorrência por um Vigia?",
    answers: {
      a: "Usar uma caneta de cor diferente da azul ou preta.",
      b: "Não deixar margem na folha do relatório.",
      c: "Incluir opiniões pessoais, juízos de valor (ex: 'o culpado foi o funcionário X') ou informações não verificadas.",
      d: "Não utilizar abreviações.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de choque elétrico em um colega, o que é a primeira e mais crucial ação do Vigia para a sua própria segurança e a da vítima?",
    answers: {
      a: "Tentar puxar a vítima pelo braço para afastá-la da corrente elétrica.",
      b: "Chamar a vítima pelo nome para que ela se solte.",
      c: "Desligar a fonte de energia elétrica (disjuntor) antes de tocar na vítima.",
      d: "Jogar água na vítima para interromper o choque.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em um incêndio de Classe B (líquidos inflamáveis), qual extintor deve ser EVITADO?",
    answers: {
      a: "Pó Químico Seco (PQS).",
      b: "Gás Carbônico (CO2).",
      c: "Água (H2O), pois pode espalhar o líquido inflamável e o fogo, ao invés de extingui-lo.",
      d: "Espuma Mecânica.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a consequência de um Vigia desviar-se de suas funções para atender a interesses particulares?",
    answers: {
      a: "Compromete a segurança do patrimônio e pode gerar uma falta grave (desvio de função) na esfera administrativa.",
      b: "Aumenta a sua produtividade pessoal.",
      c: "Não há consequência, desde que o desvio seja rápido.",
      d: "Melhora a relação com os colegas de trabalho.",
    },
    correctAnswer: "a",
  },
  {
    question: "Qual o principal meio de prevenir o vandalismo no patrimônio?",
    answers: {
      a: "Instalar placas proibindo o vandalismo.",
      b: "A presença ostensiva (visível) do Vigia, a realização de rondas sistemáticas e a manutenção de boas condições de iluminação e limpeza.",
      c: "Contratar uma empresa de limpeza especializada.",
      d: "Cobrir todas as paredes com tintas especiais.",
    },
    correctAnswer: "b",
  },
  {
    question: "A responsabilidade do Vigia termina quando:",
    answers: {
      a: "Apenas quando ele sai do prédio.",
      b: "Quando o seu horário de trabalho acaba.",
      c: "Ocorre a transmissão formal do serviço (o repasse de turno) para o Vigia que o sucede, com registro no livro de ocorrências.",
      d: "Quando ele desliga o rádio comunicador.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento ao encontrar um portão de veículos que foi deixado aberto acidentalmente?",
    answers: {
      a: "Anotar o fato e esperar que o responsável volte para fechar.",
      b: "Deixar o portão aberto para facilitar a saída de veículos.",
      c: "Fechar e trancar o portão imediatamente e registrar o fato (quem foi o responsável, se souber, e a hora) no Livro de Ocorrências.",
      d: "Chamar a polícia para investigar o portão aberto.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia encontra lixo hospitalar ou químico em um local indevido (fora do descarte correto). A ação correta é:",
    answers: {
      a: "Mudar o lixo de lugar, usando luvas de limpeza.",
      b: "Isolar a área, não tocar no material e comunicar imediatamente o superior e o setor responsável pelo gerenciamento de resíduos.",
      c: "Queimar o lixo para eliminá-lo.",
      d: "Abrir o lixo para verificar o conteúdo.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o momento ideal para o Vigia preencher o Livro de Ocorrências?",
    answers: {
      a: "No final do turno, para economizar tempo.",
      b: "Imediatamente após a ocorrência do fato, enquanto os detalhes ainda estão frescos na memória.",
      c: "Na semana seguinte, quando tiver mais tempo livre.",
      d: "Quando o superior solicitar o relatório.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Em caso de ataque por animal peçonhento (cobra, escorpião), o Vigia deve:",
    answers: {
      a: "Tentar sugar o veneno do local da picada.",
      b: "Amarrar um torniquete no membro afetado.",
      c: "Manter a vítima calma, evitar que ela se mova, e levá-la o mais rápido possível a um hospital com soro antiofídico ou antiescorpiônico.",
      d: "Dar bebidas alcoólicas para anestesiar a dor.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a principal função do extintor de Pó Químico Seco (PQS) na classificação de fogos?",
    answers: {
      a: "É eficaz apenas em fogos de Classe A.",
      b: "É eficaz em Classes B (líquidos) e C (elétricos), pois abafa e interrompe a reação química.",
      c: "É usado para resfriar objetos superaquecidos.",
      d: "É o único extintor que pode ser usado por Vigias não treinados.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o dever do Vigia ao notar um colega de trabalho dormindo no posto durante o horário de serviço?",
    answers: {
      a: "Acordar o colega e pedir para ele fingir que estava acordado.",
      b: "Tirar uma foto do colega para ridicularizá-lo.",
      c: "Registrar a ocorrência de forma objetiva e comunicar o superior imediato para que as providências administrativas sejam tomadas.",
      d: "Deixar o colega dormir, pois o Vigia não tem poder disciplinar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "No contexto da segurança, o que é um 'procedimento operacional padrão' (POP)?",
    answers: {
      a: "Um documento confidencial que só o superior pode ler.",
      b: "Uma lista de tarefas que o Vigia deve inventar diariamente.",
      c: "Um conjunto de instruções escritas e detalhadas que descreve a maneira correta de realizar uma tarefa de vigilância.",
      d: "Um sistema de alarme eletrônico avançado.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em uma situação de emergência (ex: inundação), o Vigia deve seguir a ordem de quem?",
    answers: {
      a: "Do funcionário mais velho no local.",
      b: "Do superior que estiver presente e responsável pela coordenação da emergência ou, na falta deste, das autoridades competentes (Bombeiros/Defesa Civil).",
      c: "Apenas do seu superior imediato, mesmo que ele esteja longe.",
      d: "Do Vigia que está há mais tempo no posto.",
    },
    correctAnswer: "b",
  },
  {
    question: "Qual o erro mais grave no controle de acesso de veículos?",
    answers: {
      a: "Não anotar a cor do veículo.",
      b: "Liberar um veículo para entrar ou sair sem verificar a autorização ou sem inspecionar a parte traseira ou o porta-malas (se for procedimento padrão).",
      c: "Anotar o nome do motorista de forma incompleta.",
      d: "Demorar mais de um minuto para abrir o portão.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Ao realizar a ronda em uma sala de servidores (CPD), o Vigia nota que a temperatura está muito elevada. O que ele deve fazer?",
    answers: {
      a: "Abrir a porta para ventilar a sala rapidamente.",
      b: "Comunicar imediatamente o superior e o setor de TI/Manutenção, pois o superaquecimento pode causar a queima dos equipamentos.",
      c: "Ligar o ar-condicionado mais forte.",
      d: "Ignorar, pois a sala de servidores é sempre quente.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se o Vigia for questionado por um repórter sobre um incidente grave ocorrido, ele deve:",
    answers: {
      a: "Prestar todas as informações, pois é um servidor público e deve ser transparente.",
      b: "Inventar uma história para proteger a imagem da instituição.",
      c: "Recusar-se educadamente a prestar qualquer informação, orientando o repórter a procurar o setor de Comunicação Social ou o superior da instituição.",
      d: "Pedir dinheiro ao repórter em troca de informações sigilosas.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de ferimento leve que o Vigia possa tratar no local, qual a sequência correta de procedimentos básicos?",
    answers: {
      a: "Cobrir com curativo e depois lavar com água e sabão.",
      b: "Lavar o ferimento com água e sabão, desinfetar (antisséptico) e proteger com curativo estéril.",
      c: "Desinfetar, cobrir e depois lavar com água.",
      d: "Aplicar pó de café no ferimento para estancar o sangue.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O Vigia deve tentar combater o fogo se for uma emergência de grandes proporções?",
    answers: {
      a: "Sim, é seu dever tentar apagar qualquer fogo.",
      b: "Não. A prioridade é salvar vidas e acionar o Corpo de Bombeiros (193), pois o combate profissional é essencial.",
      c: "Apenas se tiver outros Vigias para ajudar.",
      d: "Sim, usando baldes de água para ganhar tempo.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o dever do Vigia ao notar um colega de trabalho dormindo no posto durante o horário de serviço?",
    answers: {
      a: "Acordar o colega e pedir para ele fingir que estava acordado.",
      b: "Tirar uma foto do colega para ridicularizá-lo.",
      c: "Registrar a ocorrência de forma objetiva e comunicar o superior imediato para que as providências administrativas sejam tomadas.",
      d: "Deixar o colega dormir, pois o Vigia não tem poder disciplinar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o principal agente extintor para fogos de Classe A (materiais sólidos como madeira, papel)?",
    answers: {
      a: "Gás Carbônico (CO2)",
      b: "Pó Químico Seco (PQS)",
      c: "Água, por atuar por resfriamento e abafamento.",
      d: "Espuma Mecânica.",
    },
    correctAnswer: "c",
  },
  {
    question: "O que é o 'triângulo do fogo'?",
    answers: {
      a: "A relação entre o Vigia, o patrimônio e a polícia.",
      b: "Os três elementos essenciais necessários para que haja combustão: Combustível, Comburente (Oxigênio) e Calor.",
      c: "Os três tipos de extintores mais comuns (água, CO2 e PQS).",
      d: "A área de maior risco de incêndio em uma planta industrial.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o princípio que estabelece que o Vigia deve tratar a todos os cidadãos e colegas com cortesia, sem distinção?",
    answers: {
      a: "Eficiência.",
      b: "Urbanidade e Impessoalidade.",
      c: "Segregação.",
      d: "Personalidade.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se o Vigia notar que um equipamento importante (ex: gerador) está fazendo um barulho anormal, sua conduta deve ser:",
    answers: {
      a: "Desligar o equipamento imediatamente para evitar a quebra.",
      b: "Ignorar o barulho, pois o equipamento está funcionando.",
      c: "Comunicar imediatamente o superior e o setor técnico responsável, registrando a anormalidade, pois pode indicar um risco futuro.",
      d: "Abrir o equipamento e tentar identificar a causa do barulho.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Um funcionário de um setor vizinho pede ao Vigia para fazer um serviço que não consta em suas atribuições. O Vigia deve:",
    answers: {
      a: "Aceitar a tarefa para demonstrar boa vontade.",
      b: "Realizar a tarefa, mas cobrar um favor em troca.",
      c: "Recusar-se educadamente, informando que suas tarefas são definidas pela sua chefia e que ele não pode se ausentar de seu posto ou função.",
      d: "Ligar para a chefia do funcionário vizinho para reclamar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento correto para liberar a saída de materiais de alto valor da instituição?",
    answers: {
      a: "Basta a autorização verbal de qualquer funcionário.",
      b: "Confiar na palavra do portador do material.",
      c: "Verificar se a autorização de saída possui a assinatura ou carimbo do superior responsável, confrontando o documento com os itens a serem retirados.",
      d: "Deixar o material sair e pedir para o superior assinar depois.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o principal foco de atenção do Vigia ao inspecionar as áreas de caixotes de lixo e descarte?",
    answers: {
      a: "A cor dos sacos de lixo.",
      b: "O peso excessivo dos caixotes.",
      c: "Prevenção de incêndios (descarte inadequado de materiais inflamáveis) e o descarte indevido de documentos ou materiais sigilosos.",
      d: "O cheiro forte que emana dos caixotes.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Após uma ocorrência, o Vigia é solicitado a preencher um Relatório de Ocorrência. O que deve ser priorizado na redação?",
    answers: {
      a: "Detalhes pessoais e emocionais do Vigia.",
      b: "Opiniões e julgamentos sobre o ocorrido.",
      c: "Clareza, objetividade, uso de linguagem formal e descrição fiel dos fatos (quem, o quê, quando, onde, como e porquê), sem juízo de valor.",
      d: "Termos técnicos e jargões da segurança.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de crise convulsiva de um indivíduo, qual a conduta INCORRETA do Vigia?",
    answers: {
      a: "Garantir que a pessoa esteja em um local seguro, afastado de objetos perigosos.",
      b: "Afastar os curiosos e aguardar o fim da crise.",
      c: "Tentar segurar a pessoa ou colocar objetos na sua boca para evitar que ela morda a língua.",
      d: "Cronometrar a duração da crise convulsiva.",
    },
    correctAnswer: "c",
  },
  {
    question: "Qual a função principal do alarme de incêndio?",
    answers: {
      a: "Combater o fogo automaticamente.",
      b: "Liberar fumaça tóxica para assustar os invasores.",
      c: "Alertar o maior número de pessoas o mais rápido possível sobre a existência de fogo para que a evacuação possa começar.",
      d: "Informar apenas o Vigia sobre o local do fogo.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia deve utilizar o celular pessoal durante o horário de serviço?",
    answers: {
      a: "Sim, para manter contato com a família e amigos, pois é um direito.",
      b: "Sim, para jogar e passar o tempo quando o movimento estiver fraco.",
      c: "Apenas para emergências ou uso estritamente profissional, devendo evitar o uso para assuntos particulares que desviem a atenção da vigilância.",
      d: "Apenas se estiver com o fone de ouvido para não incomodar os colegas.",
    },
    correctAnswer: "c",
  },
  {
    question: "Para um Vigia, o que significa 'zelar pelo patrimônio'?",
    answers: {
      a: "Apenas cuidar dos objetos de uso pessoal do superior.",
      b: "Garantir a integridade física de bens móveis e imóveis, prevenindo danos, furtos, roubos e vandalismo.",
      c: "Fazer a limpeza das salas de reuniões.",
      d: "Controlar a entrada de correspondências e documentos.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Um Vigia tem o direito de aplicar punições a um funcionário que desrespeitou as normas?",
    answers: {
      a: "Sim, ele tem poder disciplinar no local de trabalho.",
      b: "Somente se o funcionário for de cargo inferior ao dele.",
      c: "Não. A função do Vigia é apenas relatar e registrar o ocorrido no Livro de Ocorrências e para o superior, cabendo a outros setores a aplicação de penalidades.",
      d: "Apenas se for uma situação de flagrante desrespeito.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento ao permitir o acesso de uma equipe de serviço (ex: limpeza ou manutenção externa) após o horário normal de expediente?",
    answers: {
      a: "Abrir a porta e deixar a equipe trabalhar, pois eles são de serviço.",
      b: "Apenas registrar a hora de entrada do líder da equipe.",
      c: "Verificar a Ordem de Serviço ou autorização, registrar a entrada de cada membro da equipe e conferir a saída de todos.",
      d: "Deixar o acesso liberado, pois é uma equipe de confiança.",
    },
    correctAnswer: "c",
  },
  {
    question: "O que é um 'ponto vulnerável' em uma ronda de vigilância?",
    answers: {
      a: "Um ponto de descanso onde o Vigia pode parar por um tempo.",
      b: "Qualquer local ou objeto que apresente um risco elevado de segurança, como portões antigos, muros baixos, áreas escuras ou câmeras inoperantes.",
      c: "O local onde o Vigia guarda seus pertences pessoais.",
      d: "Uma área de grande fluxo de funcionários.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Ao registrar uma ocorrência de natureza delicada, como uma discussão entre funcionários, o Vigia deve registrar:",
    answers: {
      a: "Quem ele acha que estava certo e quem estava errado.",
      b: "Apenas os fatos observados, as falas diretas (se relevantes) e as partes envolvidas, mantendo a imparcialidade e evitando opiniões.",
      c: "O Vigia deve evitar registrar discussões para não criar problemas.",
      d: "O nome do funcionário que ele considera o mais 'problemático'.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual a melhor forma de proteger a vítima de trauma na cabeça e pescoço (coluna cervical) enquanto se aguarda o socorro especializado?",
    answers: {
      a: "Tentar fazer a vítima se levantar e caminhar lentamente.",
      b: "Aplicar gelo na cabeça e no pescoço da vítima.",
      c: "Não mover a vítima sob hipótese alguma, imobilizando a cabeça e o pescoço (se possível) para evitar lesões medulares.",
      d: "Mover a vítima para um local mais confortável e ventilado.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia identifica o cheiro de gás em uma sala. Qual a primeira ação correta e segura?",
    answers: {
      a: "Acender a luz para inspecionar a fonte do cheiro.",
      b: "Tentar encontrar a fonte do vazamento usando um isqueiro.",
      c: "Não acender ou apagar luzes, ventilar o ambiente abrindo janelas (se seguro) e comunicar imediatamente a emergência.",
      d: "Correr e tocar o alarme de incêndio.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O que a discrição profissional exige do Vigia em relação às informações internas?",
    answers: {
      a: "Divulgar informações sigilosas para a imprensa, em nome da transparência.",
      b: "Comentar com a família e amigos sobre as rotinas e falhas de segurança da instituição.",
      c: "Manter o sigilo sobre dados, rotinas, falhas de segurança ou conversas que possam prejudicar a instituição se divulgadas.",
      d: "Usar informações sigilosas para obter vantagens pessoais.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o papel do Vigia na conservação de bens e equipamentos da instituição?",
    answers: {
      a: "Apenas utilizar os equipamentos para seu próprio benefício.",
      b: "Consertar os equipamentos que apresentarem defeito.",
      c: "Notificar e registrar qualquer dano, mau uso ou desperdício de materiais, garantindo que o patrimônio seja usado adequadamente.",
      d: "Comprar novos equipamentos sem autorização.",
    },
    correctAnswer: "c",
  },
  {
    question: "O Vigia deve se submeter à fiscalização e orientação de:",
    answers: {
      a: "Qualquer funcionário da instituição, independentemente do cargo.",
      b: "Somente pessoas da área de segurança.",
      c: "Qualquer superior hierárquico, mesmo que não seja da área de segurança, desde que a ordem esteja de acordo com as normas da instituição.",
      d: "Apenas ao Vigia que está há mais tempo na função.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Ao receber um crachá de identificação de volta de um visitante, o Vigia deve:",
    answers: {
      a: "Apenas jogar o crachá em uma caixa de devolução.",
      b: "Verificar se o crachá é o mesmo que foi entregue, se está em bom estado e registrar a hora exata da saída.",
      c: "Entregar o crachá para o próximo visitante, para economizar tempo.",
      d: "Perguntar ao visitante se ele encontrou algum colega de trabalho.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o procedimento ao notar um grupo de pessoas em atitude suspeita nas proximidades do perímetro da instituição?",
    answers: {
      a: "Aproximar-se sozinho e confrontar o grupo imediatamente.",
      b: "Manter a observação discreta, evitar o confronto, e comunicar a situação à central de segurança ou, se necessário e sob orientação, às autoridades competentes.",
      c: "Fazer um gesto ameaçador para intimidar o grupo.",
      d: "Fugir do local para garantir sua segurança pessoal.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O que é essencial incluir no registro de uma tentativa de invasão (ocorrência)?",
    answers: {
      a: "O nome completo do Vigia.",
      b: "A data, hora, local exato, descrição detalhada dos fatos (o que viram/ouviram), e as ações tomadas pelo Vigia (ligou para quem).",
      c: "A opinião do Vigia sobre a motivação dos invasores.",
      d: "O resultado do último jogo de futebol.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se um Vigia encontrar uma pessoa inconsciente, mas respirando, sua primeira preocupação após chamar ajuda é:",
    answers: {
      a: "Dar um tapa leve no rosto para que a pessoa acorde.",
      b: "Dar algo para a pessoa cheirar, como álcool ou amônia.",
      c: "Garantir que as vias aéreas estejam desobstruídas e colocar a pessoa em Posição Lateral de Segurança (PLS), se não houver trauma.",
      d: "Tentar fazer a pessoa beber água imediatamente.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a melhor atitude do Vigia ao notar que um incêndio é grande demais para ser contido com o extintor disponível?",
    answers: {
      a: "Tentar apagar o fogo sozinho, arriscando a própria vida.",
      b: "Abandonar a tentativa de combate, acionar o alarme de incêndio e focar na evacuação segura das pessoas.",
      c: "Esperar para ver se o fogo se apaga sozinho.",
      d: "Ligar para a imprensa para registrar o incêndio.",
    },
    correctAnswer: "b",
  },
  {
    question: "Em qual situação o Vigia está agindo com **impessoalidade**?",
    answers: {
      a: "Ao liberar o acesso de um amigo sem a devida identificação.",
      b: "Ao tratar um parente com a mesma exigência de identificação e registro aplicada a qualquer outro visitante.",
      c: "Ao aplicar regras mais rigorosas a pessoas que ele não gosta.",
      d: "Ao ceder a pressões de funcionários de alto escalão.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "A principal diferença entre o papel do Vigia e o da Polícia Militar (PM) é:",
    answers: {
      a: "O Vigia tem poder de polícia, mas a PM não.",
      b: "O Vigia pode prender em flagrante, e a PM não.",
      c: "O Vigia realiza vigilância e proteção patrimonial (preventiva/privada), enquanto a PM realiza policiamento ostensivo e repressivo (segurança pública).",
      d: "O Vigia porta arma de fogo, e a PM não.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o papel do Vigia na manutenção da disciplina no ambiente de trabalho?",
    answers: {
      a: "Aplicar advertências e suspensões aos funcionários.",
      b: "Não intervir diretamente, mas sim observar e registrar as situações de indisciplina para que o superior ou setor de RH tome as medidas cabíveis.",
      c: "Fazer uma 'punição' informal, como um castigo verbal.",
      d: "Reunir os funcionários e dar um sermão sobre a disciplina.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o motivo principal para registrar a hora de entrada e saída de TODOS os visitantes e prestadores de serviço?",
    answers: {
      a: "Para controlar o tempo que a pessoa passou no banheiro.",
      b: "Para fins de estatística anual da instituição.",
      c: "Para saber quem está no prédio em caso de emergência (controle de evacuação) e para fins de rastreabilidade e segurança.",
      d: "Para criar um ranking de visitantes mais frequentes.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia deve inspecionar no quadro de energia elétrica durante a ronda?",
    answers: {
      a: "A cor dos fios elétricos.",
      b: "Sinais de superaquecimento (cheiro de queimado), fusíveis queimados ou ruídos anormais, comunicando o setor técnico imediatamente.",
      c: "Verificar se as contas de luz estão pagas.",
      d: "Desligar e ligar a chave geral para testar o sistema.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o erro mais comum e grave na redação de um Relatório de Ocorrência por um Vigia?",
    answers: {
      a: "Usar uma caneta de cor diferente da azul ou preta.",
      b: "Não deixar margem na folha do relatório.",
      c: "Incluir opiniões pessoais, juízos de valor (ex: 'o culpado foi o funcionário X') ou informações não verificadas.",
      d: "Não utilizar abreviações.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de choque elétrico em um colega, o que é a primeira e mais crucial ação do Vigia para a sua própria segurança e a da vítima?",
    answers: {
      a: "Tentar puxar a vítima pelo braço para afastá-la da corrente elétrica.",
      b: "Chamar a vítima pelo nome para que ela se solte.",
      c: "Desligar a fonte de energia elétrica (disjuntor) antes de tocar na vítima.",
      d: "Jogar água na vítima para interromper o choque.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em um incêndio de Classe B (líquidos inflamáveis), qual extintor deve ser EVITADO?",
    answers: {
      a: "Pó Químico Seco (PQS).",
      b: "Gás Carbônico (CO2).",
      c: "Água (H2O), pois pode espalhar o líquido inflamável e o fogo, ao invés de extingui-lo.",
      d: "Espuma Mecânica.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a consequência de um Vigia desviar-se de suas funções para atender a interesses particulares?",
    answers: {
      a: "Compromete a segurança do patrimônio e pode gerar uma falta grave (desvio de função) na esfera administrativa.",
      b: "Aumenta a sua produtividade pessoal.",
      c: "Não há consequência, desde que o desvio seja rápido.",
      d: "Melhora a relação com os colegas de trabalho.",
    },
    correctAnswer: "a",
  },
  {
    question: "Qual o principal meio de prevenir o vandalismo no patrimônio?",
    answers: {
      a: "Instalar placas proibindo o vandalismo.",
      b: "A presença ostensiva (visível) do Vigia, a realização de rondas sistemáticas e a manutenção de boas condições de iluminação e limpeza.",
      c: "Contratar uma empresa de limpeza especializada.",
      d: "Cobrir todas as paredes com tintas especiais.",
    },
    correctAnswer: "b",
  },
  {
    question: "A responsabilidade do Vigia termina quando:",
    answers: {
      a: "Apenas quando ele sai do prédio.",
      b: "Quando o seu horário de trabalho acaba.",
      c: "Ocorre a transmissão formal do serviço (o repasse de turno) para o Vigia que o sucede, com registro no livro de ocorrências.",
      d: "Quando ele desliga o rádio comunicador.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento ao encontrar um portão de veículos que foi deixado aberto acidentalmente?",
    answers: {
      a: "Anotar o fato e esperar que o responsável volte para fechar.",
      b: "Deixar o portão aberto para facilitar a saída de veículos.",
      c: "Fechar e trancar o portão imediatamente e registrar o fato (quem foi o responsável, se souber, e a hora) no Livro de Ocorrências.",
      d: "Chamar a polícia para investigar o portão aberto.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia encontra lixo hospitalar ou químico em um local indevido (fora do descarte correto). A ação correta é:",
    answers: {
      a: "Mudar o lixo de lugar, usando luvas de limpeza.",
      b: "Isolar a área, não tocar no material e comunicar imediatamente o superior e o setor responsável pelo gerenciamento de resíduos.",
      c: "Queimar o lixo para eliminá-lo.",
      d: "Abrir o lixo para verificar o conteúdo.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o momento ideal para o Vigia preencher o Livro de Ocorrências?",
    answers: {
      a: "No final do turno, para economizar tempo.",
      b: "Imediatamente após a ocorrência do fato, enquanto os detalhes ainda estão frescos na memória.",
      c: "Na semana seguinte, quando tiver mais tempo livre.",
      d: "Quando o superior solicitar o relatório.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Em caso de ataque por animal peçonhento (cobra, escorpião), o Vigia deve:",
    answers: {
      a: "Tentar sugar o veneno do local da picada.",
      b: "Amarrar um torniquete no membro afetado.",
      c: "Manter a vítima calma, evitar que ela se mova, e levá-la o mais rápido possível a um hospital com soro antiofídico ou antiescorpiônico.",
      d: "Dar bebidas alcoólicas para anestesiar a dor.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a principal função do extintor de Pó Químico Seco (PQS) na classificação de fogos?",
    answers: {
      a: "É eficaz apenas em fogos de Classe A.",
      b: "É eficaz em Classes B (líquidos) e C (elétricos), pois abafa e interrompe a reação química.",
      c: "É usado para resfriar objetos superaquecidos.",
      d: "É o único extintor que pode ser usado por Vigias não treinados.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o dever do Vigia ao notar um colega de trabalho dormindo no posto durante o horário de serviço?",
    answers: {
      a: "Acordar o colega e pedir para ele fingir que estava acordado.",
      b: "Tirar uma foto do colega para ridicularizá-lo.",
      c: "Registrar a ocorrência de forma objetiva e comunicar o superior imediato para que as providências administrativas sejam tomadas.",
      d: "Deixar o colega dormir, pois o Vigia não tem poder disciplinar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "No contexto da segurança, o que é um 'procedimento operacional padrão' (POP)?",
    answers: {
      a: "Um documento confidencial que só o superior pode ler.",
      b: "Uma lista de tarefas que o Vigia deve inventar diariamente.",
      c: "Um conjunto de instruções escritas e detalhadas que descreve a maneira correta de realizar uma tarefa de vigilância.",
      d: "Um sistema de alarme eletrônico avançado.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em uma situação de emergência (ex: inundação), o Vigia deve seguir a ordem de quem?",
    answers: {
      a: "Do funcionário mais velho no local.",
      b: "Do superior que estiver presente e responsável pela coordenação da emergência ou, na falta deste, das autoridades competentes (Bombeiros/Defesa Civil).",
      c: "Apenas do seu superior imediato, mesmo que ele esteja longe.",
      d: "Do Vigia que está há mais tempo no posto.",
    },
    correctAnswer: "b",
  },
  {
    question: "Qual o erro mais grave no controle de acesso de veículos?",
    answers: {
      a: "Não anotar a cor do veículo.",
      b: "Liberar um veículo para entrar ou sair sem verificar a autorização ou sem inspecionar a parte traseira ou o porta-malas (se for procedimento padrão).",
      c: "Anotar o nome do motorista de forma incompleta.",
      d: "Demorar mais de um minuto para abrir o portão.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Ao realizar a ronda em uma sala de servidores (CPD), o Vigia nota que a temperatura está muito elevada. O que ele deve fazer?",
    answers: {
      a: "Abrir a porta para ventilar a sala rapidamente.",
      b: "Comunicar imediatamente o superior e o setor de TI/Manutenção, pois o superaquecimento pode causar a queima dos equipamentos.",
      c: "Ligar o ar-condicionado mais forte.",
      d: "Ignorar, pois a sala de servidores é sempre quente.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se o Vigia for questionado por um repórter sobre um incidente grave ocorrido, ele deve:",
    answers: {
      a: "Prestar todas as informações, pois é um servidor público e deve ser transparente.",
      b: "Inventar uma história para proteger a imagem da instituição.",
      c: "Recusar-se educadamente a prestar qualquer informação, orientando o repórter a procurar o setor de Comunicação Social ou o superior da instituição.",
      d: "Pedir dinheiro ao repórter em troca de informações sigilosas.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de ferimento leve que o Vigia possa tratar no local, qual a sequência correta de procedimentos básicos?",
    answers: {
      a: "Cobrir com curativo e depois lavar com água e sabão.",
      b: "Lavar o ferimento com água e sabão, desinfetar (antisséptico) e proteger com curativo estéril.",
      c: "Desinfetar, cobrir e depois lavar com água.",
      d: "Aplicar pó de café no ferimento para estancar o sangue.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O Vigia deve tentar combater o fogo se for uma emergência de grandes proporções?",
    answers: {
      a: "Sim, é seu dever tentar apagar qualquer fogo.",
      b: "Não. A prioridade é salvar vidas e acionar o Corpo de Bombeiros (193), pois o combate profissional é essencial.",
      c: "Apenas se tiver outros Vigias para ajudar.",
      d: "Sim, usando baldes de água para ganhar tempo.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o dever do Vigia ao notar um colega de trabalho dormindo no posto durante o horário de serviço?",
    answers: {
      a: "Acordar o colega e pedir para ele fingir que estava acordado.",
      b: "Tirar uma foto do colega para ridicularizá-lo.",
      c: "Registrar a ocorrência de forma objetiva e comunicar o superior imediato para que as providências administrativas sejam tomadas.",
      d: "Deixar o colega dormir, pois o Vigia não tem poder disciplinar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o principal agente extintor para fogos de Classe A (materiais sólidos como madeira, papel)?",
    answers: {
      a: "Gás Carbônico (CO2)",
      b: "Pó Químico Seco (PQS)",
      c: "Água, por atuar por resfriamento e abafamento.",
      d: "Espuma Mecânica.",
    },
    correctAnswer: "c",
  },
  {
    question: "O que é o 'triângulo do fogo'?",
    answers: {
      a: "A relação entre o Vigia, o patrimônio e a polícia.",
      b: "Os três elementos essenciais necessários para que haja combustão: Combustível, Comburente (Oxigênio) e Calor.",
      c: "Os três tipos de extintores mais comuns (água, CO2 e PQS).",
      d: "A área de maior risco de incêndio em uma planta industrial.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o princípio que estabelece que o Vigia deve tratar a todos os cidadãos e colegas com cortesia, sem distinção?",
    answers: {
      a: "Eficiência.",
      b: "Urbanidade e Impessoalidade.",
      c: "Segregação.",
      d: "Personalidade.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se o Vigia notar que um equipamento importante (ex: gerador) está fazendo um barulho anormal, sua conduta deve ser:",
    answers: {
      a: "Desligar o equipamento imediatamente para evitar a quebra.",
      b: "Ignorar o barulho, pois o equipamento está funcionando.",
      c: "Comunicar imediatamente o superior e o setor técnico responsável, registrando a anormalidade, pois pode indicar um risco futuro.",
      d: "Abrir o equipamento e tentar identificar a causa do barulho.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Um funcionário de um setor vizinho pede ao Vigia para fazer um serviço que não consta em suas atribuições. O Vigia deve:",
    answers: {
      a: "Aceitar a tarefa para demonstrar boa vontade.",
      b: "Realizar a tarefa, mas cobrar um favor em troca.",
      c: "Recusar-se educadamente, informando que suas tarefas são definidas pela sua chefia e que ele não pode se ausentar de seu posto ou função.",
      d: "Ligar para a chefia do funcionário vizinho para reclamar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento correto para liberar a saída de materiais de alto valor da instituição?",
    answers: {
      a: "Basta a autorização verbal de qualquer funcionário.",
      b: "Confiar na palavra do portador do material.",
      c: "Verificar se a autorização de saída possui a assinatura ou carimbo do superior responsável, confrontando o documento com os itens a serem retirados.",
      d: "Deixar o material sair e pedir para o superior assinar depois.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o principal foco de atenção do Vigia ao inspecionar as áreas de caixotes de lixo e descarte?",
    answers: {
      a: "A cor dos sacos de lixo.",
      b: "O peso excessivo dos caixotes.",
      c: "Prevenção de incêndios (descarte inadequado de materiais inflamáveis) e o descarte indevido de documentos ou materiais sigilosos.",
      d: "O cheiro forte que emana dos caixotes.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Após uma ocorrência, o Vigia é solicitado a preencher um Relatório de Ocorrência. O que deve ser priorizado na redação?",
    answers: {
      a: "Detalhes pessoais e emocionais do Vigia.",
      b: "Opiniões e julgamentos sobre o ocorrido.",
      c: "Clareza, objetividade, uso de linguagem formal e descrição fiel dos fatos (quem, o quê, quando, onde, como e porquê), sem juízo de valor.",
      d: "Termos técnicos e jargões da segurança.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de crise convulsiva de um indivíduo, qual a conduta INCORRETA do Vigia?",
    answers: {
      a: "Garantir que a pessoa esteja em um local seguro, afastado de objetos perigosos.",
      b: "Afastar os curiosos e aguardar o fim da crise.",
      c: "Tentar segurar a pessoa ou colocar objetos na sua boca para evitar que ela morda a língua.",
      d: "Cronometrar a duração da crise convulsiva.",
    },
    correctAnswer: "c",
  },
  {
    question: "Qual a função principal do alarme de incêndio?",
    answers: {
      a: "Combater o fogo automaticamente.",
      b: "Liberar fumaça tóxica para assustar os invasores.",
      c: "Alertar o maior número de pessoas o mais rápido possível sobre a existência de fogo para que a evacuação possa começar.",
      d: "Informar apenas o Vigia sobre o local do fogo.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia deve utilizar o celular pessoal durante o horário de serviço?",
    answers: {
      a: "Sim, para manter contato com a família e amigos, pois é um direito.",
      b: "Sim, para jogar e passar o tempo quando o movimento estiver fraco.",
      c: "Apenas para emergências ou uso estritamente profissional, devendo evitar o uso para assuntos particulares que desviem a atenção da vigilância.",
      d: "Apenas se estiver com o fone de ouvido para não incomodar os colegas.",
    },
    correctAnswer: "c",
  },
  {
    question: "Para um Vigia, o que significa 'zelar pelo patrimônio'?",
    answers: {
      a: "Apenas cuidar dos objetos de uso pessoal do superior.",
      b: "Garantir a integridade física de bens móveis e imóveis, prevenindo danos, furtos, roubos e vandalismo.",
      c: "Fazer a limpeza das salas de reuniões.",
      d: "Controlar a entrada de correspondências e documentos.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Um Vigia tem o direito de aplicar punições a um funcionário que desrespeitou as normas?",
    answers: {
      a: "Sim, ele tem poder disciplinar no local de trabalho.",
      b: "Somente se o funcionário for de cargo inferior ao dele.",
      c: "Não. A função do Vigia é apenas relatar e registrar o ocorrido no Livro de Ocorrências e para o superior, cabendo a outros setores a aplicação de penalidades.",
      d: "Apenas se for uma situação de flagrante desrespeito.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento ao permitir o acesso de uma equipe de serviço (ex: limpeza ou manutenção externa) após o horário normal de expediente?",
    answers: {
      a: "Abrir a porta e deixar a equipe trabalhar, pois eles são de serviço.",
      b: "Apenas registrar a hora de entrada do líder da equipe.",
      c: "Verificar a Ordem de Serviço ou autorização, registrar a entrada de cada membro da equipe e conferir a saída de todos.",
      d: "Deixar o acesso liberado, pois é uma equipe de confiança.",
    },
    correctAnswer: "c",
  },
  {
    question: "O que é um 'ponto vulnerável' em uma ronda de vigilância?",
    answers: {
      a: "Um ponto de descanso onde o Vigia pode parar por um tempo.",
      b: "Qualquer local ou objeto que apresente um risco elevado de segurança, como portões antigos, muros baixos, áreas escuras ou câmeras inoperantes.",
      c: "O local onde o Vigia guarda seus pertences pessoais.",
      d: "Uma área de grande fluxo de funcionários.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Ao registrar uma ocorrência de natureza delicada, como uma discussão entre funcionários, o Vigia deve registrar:",
    answers: {
      a: "Quem ele acha que estava certo e quem estava errado.",
      b: "Apenas os fatos observados, as falas diretas (se relevantes) e as partes envolvidas, mantendo a imparcialidade e evitando opiniões.",
      c: "O Vigia deve evitar registrar discussões para não criar problemas.",
      d: "O nome do funcionário que ele considera o mais 'problemático'.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual a melhor forma de proteger a vítima de trauma na cabeça e pescoço (coluna cervical) enquanto se aguarda o socorro especializado?",
    answers: {
      a: "Tentar fazer a vítima se levantar e caminhar lentamente.",
      b: "Aplicar gelo na cabeça e no pescoço da vítima.",
      c: "Não mover a vítima sob hipótese alguma, imobilizando a cabeça e o pescoço (se possível) para evitar lesões medulares.",
      d: "Mover a vítima para um local mais confortável e ventilado.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia identifica o cheiro de gás em uma sala. Qual a primeira ação correta e segura?",
    answers: {
      a: "Acender a luz para inspecionar a fonte do cheiro.",
      b: "Tentar encontrar a fonte do vazamento usando um isqueiro.",
      c: "Não acender ou apagar luzes, ventilar o ambiente abrindo janelas (se seguro) e comunicar imediatamente a emergência.",
      d: "Correr e tocar o alarme de incêndio.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O que a discrição profissional exige do Vigia em relação às informações internas?",
    answers: {
      a: "Divulgar informações sigilosas para a imprensa, em nome da transparência.",
      b: "Comentar com a família e amigos sobre as rotinas e falhas de segurança da instituição.",
      c: "Manter o sigilo sobre dados, rotinas, falhas de segurança ou conversas que possam prejudicar a instituição se divulgadas.",
      d: "Usar informações sigilosas para obter vantagens pessoais.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o papel do Vigia na conservação de bens e equipamentos da instituição?",
    answers: {
      a: "Apenas utilizar os equipamentos para seu próprio benefício.",
      b: "Consertar os equipamentos que apresentarem defeito.",
      c: "Notificar e registrar qualquer dano, mau uso ou desperdício de materiais, garantindo que o patrimônio seja usado adequadamente.",
      d: "Comprar novos equipamentos sem autorização.",
    },
    correctAnswer: "c",
  },
  {
    question: "O Vigia deve se submeter à fiscalização e orientação de:",
    answers: {
      a: "Qualquer funcionário da instituição, independentemente do cargo.",
      b: "Somente pessoas da área de segurança.",
      c: "Qualquer superior hierárquico, mesmo que não seja da área de segurança, desde que a ordem esteja de acordo com as normas da instituição.",
      d: "Apenas ao Vigia que está há mais tempo na função.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Ao receber um crachá de identificação de volta de um visitante, o Vigia deve:",
    answers: {
      a: "Apenas jogar o crachá em uma caixa de devolução.",
      b: "Verificar se o crachá é o mesmo que foi entregue, se está em bom estado e registrar a hora exata da saída.",
      c: "Entregar o crachá para o próximo visitante, para economizar tempo.",
      d: "Perguntar ao visitante se ele encontrou algum colega de trabalho.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o procedimento ao notar um grupo de pessoas em atitude suspeita nas proximidades do perímetro da instituição?",
    answers: {
      a: "Aproximar-se sozinho e confrontar o grupo imediatamente.",
      b: "Manter a observação discreta, evitar o confronto, e comunicar a situação à central de segurança ou, se necessário e sob orientação, às autoridades competentes.",
      c: "Fazer um gesto ameaçador para intimidar o grupo.",
      d: "Fugir do local para garantir sua segurança pessoal.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O que é essencial incluir no registro de uma tentativa de invasão (ocorrência)?",
    answers: {
      a: "O nome completo do Vigia.",
      b: "A data, hora, local exato, descrição detalhada dos fatos (o que viram/ouviram), e as ações tomadas pelo Vigia (ligou para quem).",
      c: "A opinião do Vigia sobre a motivação dos invasores.",
      d: "O resultado do último jogo de futebol.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se um Vigia encontrar uma pessoa inconsciente, mas respirando, sua primeira preocupação após chamar ajuda é:",
    answers: {
      a: "Dar um tapa leve no rosto para que a pessoa acorde.",
      b: "Dar algo para a pessoa cheirar, como álcool ou amônia.",
      c: "Garantir que as vias aéreas estejam desobstruídas e colocar a pessoa em Posição Lateral de Segurança (PLS), se não houver trauma.",
      d: "Tentar fazer a pessoa beber água imediatamente.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a melhor atitude do Vigia ao notar que um incêndio é grande demais para ser contido com o extintor disponível?",
    answers: {
      a: "Tentar apagar o fogo sozinho, arriscando a própria vida.",
      b: "Abandonar a tentativa de combate, acionar o alarme de incêndio e focar na evacuação segura das pessoas.",
      c: "Esperar para ver se o fogo se apaga sozinho.",
      d: "Ligar para a imprensa para registrar o incêndio.",
    },
    correctAnswer: "b",
  },
  {
    question: "Em qual situação o Vigia está agindo com **impessoalidade**?",
    answers: {
      a: "Ao liberar o acesso de um amigo sem a devida identificação.",
      b: "Ao tratar um parente com a mesma exigência de identificação e registro aplicada a qualquer outro visitante.",
      c: "Ao aplicar regras mais rigorosas a pessoas que ele não gosta.",
      d: "Ao ceder a pressões de funcionários de alto escalão.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "A principal diferença entre o papel do Vigia e o da Polícia Militar (PM) é:",
    answers: {
      a: "O Vigia tem poder de polícia, mas a PM não.",
      b: "O Vigia pode prender em flagrante, e a PM não.",
      c: "O Vigia realiza vigilância e proteção patrimonial (preventiva/privada), enquanto a PM realiza policiamento ostensivo e repressivo (segurança pública).",
      d: "O Vigia porta arma de fogo, e a PM não.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o papel do Vigia na manutenção da disciplina no ambiente de trabalho?",
    answers: {
      a: "Aplicar advertências e suspensões aos funcionários.",
      b: "Não intervir diretamente, mas sim observar e registrar as situações de indisciplina para que o superior ou setor de RH tome as medidas cabíveis.",
      c: "Fazer uma 'punição' informal, como um castigo verbal.",
      d: "Reunir os funcionários e dar um sermão sobre a disciplina.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o motivo principal para registrar a hora de entrada e saída de TODOS os visitantes e prestadores de serviço?",
    answers: {
      a: "Para controlar o tempo que a pessoa passou no banheiro.",
      b: "Para fins de estatística anual da instituição.",
      c: "Para saber quem está no prédio em caso de emergência (controle de evacuação) e para fins de rastreabilidade e segurança.",
      d: "Para criar um ranking de visitantes mais frequentes.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia deve inspecionar no quadro de energia elétrica durante a ronda?",
    answers: {
      a: "A cor dos fios elétricos.",
      b: "Sinais de superaquecimento (cheiro de queimado), fusíveis queimados ou ruídos anormais, comunicando o setor técnico imediatamente.",
      c: "Verificar se as contas de luz estão pagas.",
      d: "Desligar e ligar a chave geral para testar o sistema.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o erro mais comum e grave na redação de um Relatório de Ocorrência por um Vigia?",
    answers: {
      a: "Usar uma caneta de cor diferente da azul ou preta.",
      b: "Não deixar margem na folha do relatório.",
      c: "Incluir opiniões pessoais, juízos de valor (ex: 'o culpado foi o funcionário X') ou informações não verificadas.",
      d: "Não utilizar abreviações.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de choque elétrico em um colega, o que é a primeira e mais crucial ação do Vigia para a sua própria segurança e a da vítima?",
    answers: {
      a: "Tentar puxar a vítima pelo braço para afastá-la da corrente elétrica.",
      b: "Chamar a vítima pelo nome para que ela se solte.",
      c: "Desligar a fonte de energia elétrica (disjuntor) antes de tocar na vítima.",
      d: "Jogar água na vítima para interromper o choque.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em um incêndio de Classe B (líquidos inflamáveis), qual extintor deve ser EVITADO?",
    answers: {
      a: "Pó Químico Seco (PQS).",
      b: "Gás Carbônico (CO2).",
      c: "Água (H2O), pois pode espalhar o líquido inflamável e o fogo, ao invés de extingui-lo.",
      d: "Espuma Mecânica.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a consequência de um Vigia desviar-se de suas funções para atender a interesses particulares?",
    answers: {
      a: "Compromete a segurança do patrimônio e pode gerar uma falta grave (desvio de função) na esfera administrativa.",
      b: "Aumenta a sua produtividade pessoal.",
      c: "Não há consequência, desde que o desvio seja rápido.",
      d: "Melhora a relação com os colegas de trabalho.",
    },
    correctAnswer: "a",
  },
  {
    question: "Qual o principal meio de prevenir o vandalismo no patrimônio?",
    answers: {
      a: "Instalar placas proibindo o vandalismo.",
      b: "A presença ostensiva (visível) do Vigia, a realização de rondas sistemáticas e a manutenção de boas condições de iluminação e limpeza.",
      c: "Contratar uma empresa de limpeza especializada.",
      d: "Cobrir todas as paredes com tintas especiais.",
    },
    correctAnswer: "b",
  },
  {
    question: "A responsabilidade do Vigia termina quando:",
    answers: {
      a: "Apenas quando ele sai do prédio.",
      b: "Quando o seu horário de trabalho acaba.",
      c: "Ocorre a transmissão formal do serviço (o repasse de turno) para o Vigia que o sucede, com registro no livro de ocorrências.",
      d: "Quando ele desliga o rádio comunicador.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento ao encontrar um portão de veículos que foi deixado aberto acidentalmente?",
    answers: {
      a: "Anotar o fato e esperar que o responsável volte para fechar.",
      b: "Deixar o portão aberto para facilitar a saída de veículos.",
      c: "Fechar e trancar o portão imediatamente e registrar o fato (quem foi o responsável, se souber, e a hora) no Livro de Ocorrências.",
      d: "Chamar a polícia para investigar o portão aberto.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia encontra lixo hospitalar ou químico em um local indevido (fora do descarte correto). A ação correta é:",
    answers: {
      a: "Mudar o lixo de lugar, usando luvas de limpeza.",
      b: "Isolar a área, não tocar no material e comunicar imediatamente o superior e o setor responsável pelo gerenciamento de resíduos.",
      c: "Queimar o lixo para eliminá-lo.",
      d: "Abrir o lixo para verificar o conteúdo.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o momento ideal para o Vigia preencher o Livro de Ocorrências?",
    answers: {
      a: "No final do turno, para economizar tempo.",
      b: "Imediatamente após a ocorrência do fato, enquanto os detalhes ainda estão frescos na memória.",
      c: "Na semana seguinte, quando tiver mais tempo livre.",
      d: "Quando o superior solicitar o relatório.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Em caso de ataque por animal peçonhento (cobra, escorpião), o Vigia deve:",
    answers: {
      a: "Tentar sugar o veneno do local da picada.",
      b: "Amarrar um torniquete no membro afetado.",
      c: "Manter a vítima calma, evitar que ela se mova, e levá-la o mais rápido possível a um hospital com soro antiofídico ou antiescorpiônico.",
      d: "Dar bebidas alcoólicas para anestesiar a dor.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a principal função do extintor de Pó Químico Seco (PQS) na classificação de fogos?",
    answers: {
      a: "É eficaz apenas em fogos de Classe A.",
      b: "É eficaz em Classes B (líquidos) e C (elétricos), pois abafa e interrompe a reação química.",
      c: "É usado para resfriar objetos superaquecidos.",
      d: "É o único extintor que pode ser usado por Vigias não treinados.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o dever do Vigia ao notar um colega de trabalho dormindo no posto durante o horário de serviço?",
    answers: {
      a: "Acordar o colega e pedir para ele fingir que estava acordado.",
      b: "Tirar uma foto do colega para ridicularizá-lo.",
      c: "Registrar a ocorrência de forma objetiva e comunicar o superior imediato para que as providências administrativas sejam tomadas.",
      d: "Deixar o colega dormir, pois o Vigia não tem poder disciplinar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "No contexto da segurança, o que é um 'procedimento operacional padrão' (POP)?",
    answers: {
      a: "Um documento confidencial que só o superior pode ler.",
      b: "Uma lista de tarefas que o Vigia deve inventar diariamente.",
      c: "Um conjunto de instruções escritas e detalhadas que descreve a maneira correta de realizar uma tarefa de vigilância.",
      d: "Um sistema de alarme eletrônico avançado.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em uma situação de emergência (ex: inundação), o Vigia deve seguir a ordem de quem?",
    answers: {
      a: "Do funcionário mais velho no local.",
      b: "Do superior que estiver presente e responsável pela coordenação da emergência ou, na falta deste, das autoridades competentes (Bombeiros/Defesa Civil).",
      c: "Apenas do seu superior imediato, mesmo que ele esteja longe.",
      d: "Do Vigia que está há mais tempo no posto.",
    },
    correctAnswer: "b",
  },
  {
    question: "Qual o erro mais grave no controle de acesso de veículos?",
    answers: {
      a: "Não anotar a cor do veículo.",
      b: "Liberar um veículo para entrar ou sair sem verificar a autorização ou sem inspecionar a parte traseira ou o porta-malas (se for procedimento padrão).",
      c: "Anotar o nome do motorista de forma incompleta.",
      d: "Demorar mais de um minuto para abrir o portão.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Ao realizar a ronda em uma sala de servidores (CPD), o Vigia nota que a temperatura está muito elevada. O que ele deve fazer?",
    answers: {
      a: "Abrir a porta para ventilar a sala rapidamente.",
      b: "Comunicar imediatamente o superior e o setor de TI/Manutenção, pois o superaquecimento pode causar a queima dos equipamentos.",
      c: "Ligar o ar-condicionado mais forte.",
      d: "Ignorar, pois a sala de servidores é sempre quente.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se o Vigia for questionado por um repórter sobre um incidente grave ocorrido, ele deve:",
    answers: {
      a: "Prestar todas as informações, pois é um servidor público e deve ser transparente.",
      b: "Inventar uma história para proteger a imagem da instituição.",
      c: "Recusar-se educadamente a prestar qualquer informação, orientando o repórter a procurar o setor de Comunicação Social ou o superior da instituição.",
      d: "Pedir dinheiro ao repórter em troca de informações sigilosas.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de ferimento leve que o Vigia possa tratar no local, qual a sequência correta de procedimentos básicos?",
    answers: {
      a: "Cobrir com curativo e depois lavar com água e sabão.",
      b: "Lavar o ferimento com água e sabão, desinfetar (antisséptico) e proteger com curativo estéril.",
      c: "Desinfetar, cobrir e depois lavar com água.",
      d: "Aplicar pó de café no ferimento para estancar o sangue.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O Vigia deve tentar combater o fogo se for uma emergência de grandes proporções?",
    answers: {
      a: "Sim, é seu dever tentar apagar qualquer fogo.",
      b: "Não. A prioridade é salvar vidas e acionar o Corpo de Bombeiros (193), pois o combate profissional é essencial.",
      c: "Apenas se tiver outros Vigias para ajudar.",
      d: "Sim, usando baldes de água para ganhar tempo.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o dever do Vigia ao notar um colega de trabalho dormindo no posto durante o horário de serviço?",
    answers: {
      a: "Acordar o colega e pedir para ele fingir que estava acordado.",
      b: "Tirar uma foto do colega para ridicularizá-lo.",
      c: "Registrar a ocorrência de forma objetiva e comunicar o superior imediato para que as providências administrativas sejam tomadas.",
      d: "Deixar o colega dormir, pois o Vigia não tem poder disciplinar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o principal agente extintor para fogos de Classe A (materiais sólidos como madeira, papel)?",
    answers: {
      a: "Gás Carbônico (CO2)",
      b: "Pó Químico Seco (PQS)",
      c: "Água, por atuar por resfriamento e abafamento.",
      d: "Espuma Mecânica.",
    },
    correctAnswer: "c",
  },
  {
    question: "O que é o 'triângulo do fogo'?",
    answers: {
      a: "A relação entre o Vigia, o patrimônio e a polícia.",
      b: "Os três elementos essenciais necessários para que haja combustão: Combustível, Comburente (Oxigênio) e Calor.",
      c: "Os três tipos de extintores mais comuns (água, CO2 e PQS).",
      d: "A área de maior risco de incêndio em uma planta industrial.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o princípio que estabelece que o Vigia deve tratar a todos os cidadãos e colegas com cortesia, sem distinção?",
    answers: {
      a: "Eficiência.",
      b: "Urbanidade e Impessoalidade.",
      c: "Segregação.",
      d: "Personalidade.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se o Vigia notar que um equipamento importante (ex: gerador) está fazendo um barulho anormal, sua conduta deve ser:",
    answers: {
      a: "Desligar o equipamento imediatamente para evitar a quebra.",
      b: "Ignorar o barulho, pois o equipamento está funcionando.",
      c: "Comunicar imediatamente o superior e o setor técnico responsável, registrando a anormalidade, pois pode indicar um risco futuro.",
      d: "Abrir o equipamento e tentar identificar a causa do barulho.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Um funcionário de um setor vizinho pede ao Vigia para fazer um serviço que não consta em suas atribuições. O Vigia deve:",
    answers: {
      a: "Aceitar a tarefa para demonstrar boa vontade.",
      b: "Realizar a tarefa, mas cobrar um favor em troca.",
      c: "Recusar-se educadamente, informando que suas tarefas são definidas pela sua chefia e que ele não pode se ausentar de seu posto ou função.",
      d: "Ligar para a chefia do funcionário vizinho para reclamar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento correto para liberar a saída de materiais de alto valor da instituição?",
    answers: {
      a: "Basta a autorização verbal de qualquer funcionário.",
      b: "Confiar na palavra do portador do material.",
      c: "Verificar se a autorização de saída possui a assinatura ou carimbo do superior responsável, confrontando o documento com os itens a serem retirados.",
      d: "Deixar o material sair e pedir para o superior assinar depois.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o principal foco de atenção do Vigia ao inspecionar as áreas de caixotes de lixo e descarte?",
    answers: {
      a: "A cor dos sacos de lixo.",
      b: "O peso excessivo dos caixotes.",
      c: "Prevenção de incêndios (descarte inadequado de materiais inflamáveis) e o descarte indevido de documentos ou materiais sigilosos.",
      d: "O cheiro forte que emana dos caixotes.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Após uma ocorrência, o Vigia é solicitado a preencher um Relatório de Ocorrência. O que deve ser priorizado na redação?",
    answers: {
      a: "Detalhes pessoais e emocionais do Vigia.",
      b: "Opiniões e julgamentos sobre o ocorrido.",
      c: "Clareza, objetividade, uso de linguagem formal e descrição fiel dos fatos (quem, o quê, quando, onde, como e porquê), sem juízo de valor.",
      d: "Termos técnicos e jargões da segurança.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de crise convulsiva de um indivíduo, qual a conduta INCORRETA do Vigia?",
    answers: {
      a: "Garantir que a pessoa esteja em um local seguro, afastado de objetos perigosos.",
      b: "Afastar os curiosos e aguardar o fim da crise.",
      c: "Tentar segurar a pessoa ou colocar objetos na sua boca para evitar que ela morda a língua.",
      d: "Cronometrar a duração da crise convulsiva.",
    },
    correctAnswer: "c",
  },
  {
    question: "Qual a função principal do alarme de incêndio?",
    answers: {
      a: "Combater o fogo automaticamente.",
      b: "Liberar fumaça tóxica para assustar os invasores.",
      c: "Alertar o maior número de pessoas o mais rápido possível sobre a existência de fogo para que a evacuação possa começar.",
      d: "Informar apenas o Vigia sobre o local do fogo.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia deve utilizar o celular pessoal durante o horário de serviço?",
    answers: {
      a: "Sim, para manter contato com a família e amigos, pois é um direito.",
      b: "Sim, para jogar e passar o tempo quando o movimento estiver fraco.",
      c: "Apenas para emergências ou uso estritamente profissional, devendo evitar o uso para assuntos particulares que desviem a atenção da vigilância.",
      d: "Apenas se estiver com o fone de ouvido para não incomodar os colegas.",
    },
    correctAnswer: "c",
  },
  {
    question: "Para um Vigia, o que significa 'zelar pelo patrimônio'?",
    answers: {
      a: "Apenas cuidar dos objetos de uso pessoal do superior.",
      b: "Garantir a integridade física de bens móveis e imóveis, prevenindo danos, furtos, roubos e vandalismo.",
      c: "Fazer a limpeza das salas de reuniões.",
      d: "Controlar a entrada de correspondências e documentos.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Um Vigia tem o direito de aplicar punições a um funcionário que desrespeitou as normas?",
    answers: {
      a: "Sim, ele tem poder disciplinar no local de trabalho.",
      b: "Somente se o funcionário for de cargo inferior ao dele.",
      c: "Não. A função do Vigia é apenas relatar e registrar o ocorrido no Livro de Ocorrências e para o superior, cabendo a outros setores a aplicação de penalidades.",
      d: "Apenas se for uma situação de flagrante desrespeito.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento ao permitir o acesso de uma equipe de serviço (ex: limpeza ou manutenção externa) após o horário normal de expediente?",
    answers: {
      a: "Abrir a porta e deixar a equipe trabalhar, pois eles são de serviço.",
      b: "Apenas registrar a hora de entrada do líder da equipe.",
      c: "Verificar a Ordem de Serviço ou autorização, registrar a entrada de cada membro da equipe e conferir a saída de todos.",
      d: "Deixar o acesso liberado, pois é uma equipe de confiança.",
    },
    correctAnswer: "c",
  },
  {
    question: "O que é um 'ponto vulnerável' em uma ronda de vigilância?",
    answers: {
      a: "Um ponto de descanso onde o Vigia pode parar por um tempo.",
      b: "Qualquer local ou objeto que apresente um risco elevado de segurança, como portões antigos, muros baixos, áreas escuras ou câmeras inoperantes.",
      c: "O local onde o Vigia guarda seus pertences pessoais.",
      d: "Uma área de grande fluxo de funcionários.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Ao registrar uma ocorrência de natureza delicada, como uma discussão entre funcionários, o Vigia deve registrar:",
    answers: {
      a: "Quem ele acha que estava certo e quem estava errado.",
      b: "Apenas os fatos observados, as falas diretas (se relevantes) e as partes envolvidas, mantendo a imparcialidade e evitando opiniões.",
      c: "O Vigia deve evitar registrar discussões para não criar problemas.",
      d: "O nome do funcionário que ele considera o mais 'problemático'.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual a melhor forma de proteger a vítima de trauma na cabeça e pescoço (coluna cervical) enquanto se aguarda o socorro especializado?",
    answers: {
      a: "Tentar fazer a vítima se levantar e caminhar lentamente.",
      b: "Aplicar gelo na cabeça e no pescoço da vítima.",
      c: "Não mover a vítima sob hipótese alguma, imobilizando a cabeça e o pescoço (se possível) para evitar lesões medulares.",
      d: "Mover a vítima para um local mais confortável e ventilado.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia identifica o cheiro de gás em uma sala. Qual a primeira ação correta e segura?",
    answers: {
      a: "Acender a luz para inspecionar a fonte do cheiro.",
      b: "Tentar encontrar a fonte do vazamento usando um isqueiro.",
      c: "Não acender ou apagar luzes, ventilar o ambiente abrindo janelas (se seguro) e comunicar imediatamente a emergência.",
      d: "Correr e tocar o alarme de incêndio.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O que a discrição profissional exige do Vigia em relação às informações internas?",
    answers: {
      a: "Divulgar informações sigilosas para a imprensa, em nome da transparência.",
      b: "Comentar com a família e amigos sobre as rotinas e falhas de segurança da instituição.",
      c: "Manter o sigilo sobre dados, rotinas, falhas de segurança ou conversas que possam prejudicar a instituição se divulgadas.",
      d: "Usar informações sigilosas para obter vantagens pessoais.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o papel do Vigia na conservação de bens e equipamentos da instituição?",
    answers: {
      a: "Apenas utilizar os equipamentos para seu próprio benefício.",
      b: "Consertar os equipamentos que apresentarem defeito.",
      c: "Notificar e registrar qualquer dano, mau uso ou desperdício de materiais, garantindo que o patrimônio seja usado adequadamente.",
      d: "Comprar novos equipamentos sem autorização.",
    },
    correctAnswer: "c",
  },
  {
    question: "O Vigia deve se submeter à fiscalização e orientação de:",
    answers: {
      a: "Qualquer funcionário da instituição, independentemente do cargo.",
      b: "Somente pessoas da área de segurança.",
      c: "Qualquer superior hierárquico, mesmo que não seja da área de segurança, desde que a ordem esteja de acordo com as normas da instituição.",
      d: "Apenas ao Vigia que está há mais tempo na função.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Ao receber um crachá de identificação de volta de um visitante, o Vigia deve:",
    answers: {
      a: "Apenas jogar o crachá em uma caixa de devolução.",
      b: "Verificar se o crachá é o mesmo que foi entregue, se está em bom estado e registrar a hora exata da saída.",
      c: "Entregar o crachá para o próximo visitante, para economizar tempo.",
      d: "Perguntar ao visitante se ele encontrou algum colega de trabalho.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o procedimento ao notar um grupo de pessoas em atitude suspeita nas proximidades do perímetro da instituição?",
    answers: {
      a: "Aproximar-se sozinho e confrontar o grupo imediatamente.",
      b: "Manter a observação discreta, evitar o confronto, e comunicar a situação à central de segurança ou, se necessário e sob orientação, às autoridades competentes.",
      c: "Fazer um gesto ameaçador para intimidar o grupo.",
      d: "Fugir do local para garantir sua segurança pessoal.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O que é essencial incluir no registro de uma tentativa de invasão (ocorrência)?",
    answers: {
      a: "O nome completo do Vigia.",
      b: "A data, hora, local exato, descrição detalhada dos fatos (o que viram/ouviram), e as ações tomadas pelo Vigia (ligou para quem).",
      c: "A opinião do Vigia sobre a motivação dos invasores.",
      d: "O resultado do último jogo de futebol.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se um Vigia encontrar uma pessoa inconsciente, mas respirando, sua primeira preocupação após chamar ajuda é:",
    answers: {
      a: "Dar um tapa leve no rosto para que a pessoa acorde.",
      b: "Dar algo para a pessoa cheirar, como álcool ou amônia.",
      c: "Garantir que as vias aéreas estejam desobstruídas e colocar a pessoa em Posição Lateral de Segurança (PLS), se não houver trauma.",
      d: "Tentar fazer a pessoa beber água imediatamente.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a melhor atitude do Vigia ao notar que um incêndio é grande demais para ser contido com o extintor disponível?",
    answers: {
      a: "Tentar apagar o fogo sozinho, arriscando a própria vida.",
      b: "Abandonar a tentativa de combate, acionar o alarme de incêndio e focar na evacuação segura das pessoas.",
      c: "Esperar para ver se o fogo se apaga sozinho.",
      d: "Ligar para a imprensa para registrar o incêndio.",
    },
    correctAnswer: "b",
  },
  {
    question: "Em qual situação o Vigia está agindo com **impessoalidade**?",
    answers: {
      a: "Ao liberar o acesso de um amigo sem a devida identificação.",
      b: "Ao tratar um parente com a mesma exigência de identificação e registro aplicada a qualquer outro visitante.",
      c: "Ao aplicar regras mais rigorosas a pessoas que ele não gosta.",
      d: "Ao ceder a pressões de funcionários de alto escalão.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "A principal diferença entre o papel do Vigia e o da Polícia Militar (PM) é:",
    answers: {
      a: "O Vigia tem poder de polícia, mas a PM não.",
      b: "O Vigia pode prender em flagrante, e a PM não.",
      c: "O Vigia realiza vigilância e proteção patrimonial (preventiva/privada), enquanto a PM realiza policiamento ostensivo e repressivo (segurança pública).",
      d: "O Vigia porta arma de fogo, e a PM não.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o papel do Vigia na manutenção da disciplina no ambiente de trabalho?",
    answers: {
      a: "Aplicar advertências e suspensões aos funcionários.",
      b: "Não intervir diretamente, mas sim observar e registrar as situações de indisciplina para que o superior ou setor de RH tome as medidas cabíveis.",
      c: "Fazer uma 'punição' informal, como um castigo verbal.",
      d: "Reunir os funcionários e dar um sermão sobre a disciplina.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o motivo principal para registrar a hora de entrada e saída de TODOS os visitantes e prestadores de serviço?",
    answers: {
      a: "Para controlar o tempo que a pessoa passou no banheiro.",
      b: "Para fins de estatística anual da instituição.",
      c: "Para saber quem está no prédio em caso de emergência (controle de evacuação) e para fins de rastreabilidade e segurança.",
      d: "Para criar um ranking de visitantes mais frequentes.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia deve inspecionar no quadro de energia elétrica durante a ronda?",
    answers: {
      a: "A cor dos fios elétricos.",
      b: "Sinais de superaquecimento (cheiro de queimado), fusíveis queimados ou ruídos anormais, comunicando o setor técnico imediatamente.",
      c: "Verificar se as contas de luz estão pagas.",
      d: "Desligar e ligar a chave geral para testar o sistema.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o erro mais comum e grave na redação de um Relatório de Ocorrência por um Vigia?",
    answers: {
      a: "Usar uma caneta de cor diferente da azul ou preta.",
      b: "Não deixar margem na folha do relatório.",
      c: "Incluir opiniões pessoais, juízos de valor (ex: 'o culpado foi o funcionário X') ou informações não verificadas.",
      d: "Não utilizar abreviações.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de choque elétrico em um colega, o que é a primeira e mais crucial ação do Vigia para a sua própria segurança e a da vítima?",
    answers: {
      a: "Tentar puxar a vítima pelo braço para afastá-la da corrente elétrica.",
      b: "Chamar a vítima pelo nome para que ela se solte.",
      c: "Desligar a fonte de energia elétrica (disjuntor) antes de tocar na vítima.",
      d: "Jogar água na vítima para interromper o choque.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em um incêndio de Classe B (líquidos inflamáveis), qual extintor deve ser EVITADO?",
    answers: {
      a: "Pó Químico Seco (PQS).",
      b: "Gás Carbônico (CO2).",
      c: "Água (H2O), pois pode espalhar o líquido inflamável e o fogo, ao invés de extingui-lo.",
      d: "Espuma Mecânica.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a consequência de um Vigia desviar-se de suas funções para atender a interesses particulares?",
    answers: {
      a: "Compromete a segurança do patrimônio e pode gerar uma falta grave (desvio de função) na esfera administrativa.",
      b: "Aumenta a sua produtividade pessoal.",
      c: "Não há consequência, desde que o desvio seja rápido.",
      d: "Melhora a relação com os colegas de trabalho.",
    },
    correctAnswer: "a",
  },
  {
    question: "Qual o principal meio de prevenir o vandalismo no patrimônio?",
    answers: {
      a: "Instalar placas proibindo o vandalismo.",
      b: "A presença ostensiva (visível) do Vigia, a realização de rondas sistemáticas e a manutenção de boas condições de iluminação e limpeza.",
      c: "Contratar uma empresa de limpeza especializada.",
      d: "Cobrir todas as paredes com tintas especiais.",
    },
    correctAnswer: "b",
  },
  {
    question: "A responsabilidade do Vigia termina quando:",
    answers: {
      a: "Apenas quando ele sai do prédio.",
      b: "Quando o seu horário de trabalho acaba.",
      c: "Ocorre a transmissão formal do serviço (o repasse de turno) para o Vigia que o sucede, com registro no livro de ocorrências.",
      d: "Quando ele desliga o rádio comunicador.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual o procedimento ao encontrar um portão de veículos que foi deixado aberto acidentalmente?",
    answers: {
      a: "Anotar o fato e esperar que o responsável volte para fechar.",
      b: "Deixar o portão aberto para facilitar a saída de veículos.",
      c: "Fechar e trancar o portão imediatamente e registrar o fato (quem foi o responsável, se souber, e a hora) no Livro de Ocorrências.",
      d: "Chamar a polícia para investigar o portão aberto.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "O Vigia encontra lixo hospitalar ou químico em um local indevido (fora do descarte correto). A ação correta é:",
    answers: {
      a: "Mudar o lixo de lugar, usando luvas de limpeza.",
      b: "Isolar a área, não tocar no material e comunicar imediatamente o superior e o setor responsável pelo gerenciamento de resíduos.",
      c: "Queimar o lixo para eliminá-lo.",
      d: "Abrir o lixo para verificar o conteúdo.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o momento ideal para o Vigia preencher o Livro de Ocorrências?",
    answers: {
      a: "No final do turno, para economizar tempo.",
      b: "Imediatamente após a ocorrência do fato, enquanto os detalhes ainda estão frescos na memória.",
      c: "Na semana seguinte, quando tiver mais tempo livre.",
      d: "Quando o superior solicitar o relatório.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Em caso de ataque por animal peçonhento (cobra, escorpião), o Vigia deve:",
    answers: {
      a: "Tentar sugar o veneno do local da picada.",
      b: "Amarrar um torniquete no membro afetado.",
      c: "Manter a vítima calma, evitar que ela se mova, e levá-la o mais rápido possível a um hospital com soro antiofídico ou antiescorpiônico.",
      d: "Dar bebidas alcoólicas para anestesiar a dor.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Qual a principal função do extintor de Pó Químico Seco (PQS) na classificação de fogos?",
    answers: {
      a: "É eficaz apenas em fogos de Classe A.",
      b: "É eficaz em Classes B (líquidos) e C (elétricos), pois abafa e interrompe a reação química.",
      c: "É usado para resfriar objetos superaquecidos.",
      d: "É o único extintor que pode ser usado por Vigias não treinados.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o dever do Vigia ao notar um colega de trabalho dormindo no posto durante o horário de serviço?",
    answers: {
      a: "Acordar o colega e pedir para ele fingir que estava acordado.",
      b: "Tirar uma foto do colega para ridicularizá-lo.",
      c: "Registrar a ocorrência de forma objetiva e comunicar o superior imediato para que as providências administrativas sejam tomadas.",
      d: "Deixar o colega dormir, pois o Vigia não tem poder disciplinar.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "No contexto da segurança, o que é um 'procedimento operacional padrão' (POP)?",
    answers: {
      a: "Um documento confidencial que só o superior pode ler.",
      b: "Uma lista de tarefas que o Vigia deve inventar diariamente.",
      c: "Um conjunto de instruções escritas e detalhadas que descreve a maneira correta de realizar uma tarefa de vigilância.",
      d: "Um sistema de alarme eletrônico avançado.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em uma situação de emergência (ex: inundação), o Vigia deve seguir a ordem de quem?",
    answers: {
      a: "Do funcionário mais velho no local.",
      b: "Do superior que estiver presente e responsável pela coordenação da emergência ou, na falta deste, das autoridades competentes (Bombeiros/Defesa Civil).",
      c: "Apenas do seu superior imediato, mesmo que ele esteja longe.",
      d: "Do Vigia que está há mais tempo no posto.",
    },
    correctAnswer: "b",
  },
  {
    question: "Qual o erro mais grave no controle de acesso de veículos?",
    answers: {
      a: "Não anotar a cor do veículo.",
      b: "Liberar um veículo para entrar ou sair sem verificar a autorização ou sem inspecionar a parte traseira ou o porta-malas (se for procedimento padrão).",
      c: "Anotar o nome do motorista de forma incompleta.",
      d: "Demorar mais de um minuto para abrir o portão.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Ao realizar a ronda em uma sala de servidores (CPD), o Vigia nota que a temperatura está muito elevada. O que ele deve fazer?",
    answers: {
      a: "Abrir a porta para ventilar a sala rapidamente.",
      b: "Comunicar imediatamente o superior e o setor de TI/Manutenção, pois o superaquecimento pode causar a queima dos equipamentos.",
      c: "Ligar o ar-condicionado mais forte.",
      d: "Ignorar, pois a sala de servidores é sempre quente.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Se o Vigia for questionado por um repórter sobre um incidente grave ocorrido, ele deve:",
    answers: {
      a: "Prestar todas as informações, pois é um servidor público e deve ser transparente.",
      b: "Inventar uma história para proteger a imagem da instituição.",
      c: "Recusar-se educadamente a prestar qualquer informação, orientando o repórter a procurar o setor de Comunicação Social ou o superior da instituição.",
      d: "Pedir dinheiro ao repórter em troca de informações sigilosas.",
    },
    correctAnswer: "c",
  },
  {
    question:
      "Em caso de ferimento leve que o Vigia possa tratar no local, qual a sequência correta de procedimentos básicos?",
    answers: {
      a: "Cobrir com curativo e depois lavar com água e sabão.",
      b: "Lavar o ferimento com água e sabão, desinfetar (antisséptico) e proteger com curativo estéril.",
      c: "Desinfetar, cobrir e depois lavar com água.",
      d: "Aplicar pó de café no ferimento para estancar o sangue.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "O Vigia deve tentar combater o fogo se for uma emergência de grandes proporções?",
    answers: {
      a: "Sim, é seu dever tentar apagar qualquer fogo.",
      b: "Não. A prioridade é salvar vidas e acionar o Corpo de Bombeiros (193), pois o combate profissional é essencial.",
      c: "Apenas se tiver outros Vigias para ajudar.",
      d: "Sim, usando baldes de água para ganhar tempo.",
    },
    correctAnswer: "b",
  },
  {
    question:
      "Qual o dever do Vigia ao notar um colega de trabalho dormindo no posto durante o horário de serviço?",
    answers: {
      a: "Acordar o colega e pedir para ele fingir que estava acordado.",
      b: "Tirar uma foto do colega para ridicularizá-lo.",
      c: "Registrar a ocorrência de forma objetiva e comunicar o superior imediato para que as providências administrativas sejam tomadas.",
      d: "Deixar o colega dormir, pois o Vigia não tem poder disciplinar.",
    },
    correctAnswer: "c",
  },
];

function buildQuiz() {
  const output = [];
  quizQuestions.forEach((currentQuestion, questionNumber) => {
    const answers = [];
    for (letter in currentQuestion.answers) {
      answers.push(
        `<label>
                    <input type="radio" name="question${questionNumber}" value="${letter}">
                    ${letter.toUpperCase()}: ${currentQuestion.answers[letter]}
                </label>`
      );
    }
    output.push(
      `<div class="question-block" id="q-block-${questionNumber}">
                <div class="question-text">${questionNumber + 1}. ${
        currentQuestion.question
      }</div>
                <div class="answers">${answers.join("")}</div>
                <div class="feedback-text" id="feedback-${questionNumber}"></div>
            </div>`
    );
  });
  document.getElementById("quiz").innerHTML = output.join("");
  enableInstantFeedback(); // Chama a função para ativar o feedback instantâneo
}

function showResults() {
  const answerContainers = document.querySelectorAll(".answers");
  let numCorrect = 0;

  quizQuestions.forEach((currentQuestion, questionNumber) => {
    const answerContainer = answerContainers[questionNumber];
    const selector = `input[name=question${questionNumber}]:checked`;
    const userAnswer = (answerContainer.querySelector(selector) || {}).value;

    // Se o usuário não respondeu, o userAnswer será undefined, mas a contagem de acertos não é afetada.
    if (userAnswer === currentQuestion.correctAnswer) {
      numCorrect++;
    }
  });

  const resultsDiv = document.getElementById("results");
  const percentage = (numCorrect / quizQuestions.length) * 100;
  resultsDiv.innerHTML = `Você acertou ${numCorrect} de ${
    quizQuestions.length
  } questões (${percentage.toFixed(2)}%).`;
  showFinalAnswers();
  document.getElementById("submit").disabled = true; // Desabilita o botão após a finalização
}

// Função ajustada para implementar o feedback instantâneo E O BLOQUEIO
function enableInstantFeedback() {
  const answerContainers = document.querySelectorAll(".answers");
  quizQuestions.forEach((currentQuestion, questionNumber) => {
    const answerContainer = answerContainers[questionNumber];
    answerContainer.addEventListener("change", (event) => {
      const selectedRadio = event.target;
      const userAnswer = selectedRadio.value;
      const feedbackDiv = document.getElementById(`feedback-${questionNumber}`);
      const questionBlock = selectedRadio.closest(".question-block");

      // 1. Limpa o destaque de todas as opções da questão (para o caso de um clique muito rápido)
      questionBlock.querySelectorAll("label").forEach((label) => {
        label.classList.remove("correct-answer-label", "wrong-answer-label");
      });

      // 2. Aplica o destaque e o feedback
      if (userAnswer === currentQuestion.correctAnswer) {
        selectedRadio.parentElement.classList.add("correct-answer-label");
        feedbackDiv.innerHTML = "Correto! Resposta bloqueada.";
        feedbackDiv.style.color = "#155724";
      } else {
        selectedRadio.parentElement.classList.add("wrong-answer-label");
        feedbackDiv.innerHTML = `Errado. A resposta correta é a **${currentQuestion.correctAnswer.toUpperCase()}**. Resposta bloqueada.`;
        feedbackDiv.style.color = "#721c24";
      }

      // 3. BLOQUEIA todas as opções de resposta para esta questão
      questionBlock.querySelectorAll('input[type="radio"]').forEach((radio) => {
        radio.disabled = true;
      });
    });
  });
}

// Função para mostrar a resposta correta e a resposta do usuário no final do quiz
function showFinalAnswers() {
  const answerContainers = document.querySelectorAll(".answers");
  quizQuestions.forEach((currentQuestion, questionNumber) => {
    const answerContainer = answerContainers[questionNumber];
    const radios = answerContainer.querySelectorAll(
      `input[name=question${questionNumber}]`
    );
    const feedbackDiv = document.getElementById(`feedback-${questionNumber}`);
    const questionBlock = document.getElementById(`q-block-${questionNumber}`);

    // Garante que todos os radios estão desabilitados no final (já foram, mas reforça)
    radios.forEach((radio) => {
      radio.disabled = true;

      const label = radio.parentElement;

      // Remove as classes de feedback instantâneo e aplica o destaque final
      label.classList.remove("correct-answer-label", "wrong-answer-label");

      if (radio.value === currentQuestion.correctAnswer) {
        // Destaca a correta
        label.classList.add("correct-answer");
      } else if (radio.checked) {
        // Destaca a errada que foi marcada
        label.classList.add("wrong-answer");
      }
    });

    // Atualiza o feedback final
    const userAnswer = (
      answerContainer.querySelector(
        `input[name=question${questionNumber}]:checked`
      ) || {}
    ).value;
    if (userAnswer !== currentQuestion.correctAnswer) {
      feedbackDiv.innerHTML = `**Sua Resposta: ${
        userAnswer ? userAnswer.toUpperCase() : "Não Respondida"
      }** | **Resposta Correta:** ${currentQuestion.correctAnswer.toUpperCase()} - ${
        currentQuestion.answers[currentQuestion.correctAnswer]
      }`;
      questionBlock.classList.add("wrong-answer");
    } else {
      questionBlock.classList.add("correct-answer");
      feedbackDiv.innerHTML = `Correto!`;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  buildQuiz();
  const submitButton = document.getElementById("submit");
  submitButton.addEventListener("click", showResults);
});
