/* =========================================================
   CONFIGURAÇÃO DO MOODBOARD — este é o único arquivo que
   você precisa editar para trocar textos e imagens.
   ========================================================= */

const MOODBOARD = {
  titulo: "Moodboard editorial",
  subtitulo: "Leitores, marcas, frases e edições que inspiram a nossa comunicação",

  /* Cada imagem:
       src     → caminho do arquivo (ex.: "imagens/praia.jpg") ou um link https://
       titulo  → legenda que aparece ao passar o mouse / na visualização ampliada
       tags    → categorias para os filtros do topo (opcional) */
  imagens: [
    { src: "imagens/frase-entregar-se-a-leitura.jpg",       titulo: "Entregar-se à leitura é celebrar o imaginário", tags: ["frases"] },
    { src: "imagens/marcadores-ilustrados.jpg",             titulo: "Marcadores ilustrados",                        tags: ["edições", "arte"] },
    { src: "imagens/tweet-grande-gatsby.jpg",               titulo: "“Quero chorar de tão linda”",                  tags: ["leitores"] },
    { src: "imagens/duolingo-sonho.jpg",                    titulo: "Duolingo: busque um sonho melhor",             tags: ["marcas"] },
    { src: "imagens/post-metamorfose-kafka.jpg",            titulo: "Relendo A Metamorfose",                        tags: ["leitores", "edições"] },
    { src: "imagens/frase-venda-o-problema.jpg",            titulo: "Venda o problema, não o produto",              tags: ["frases", "marketing"] },
    { src: "imagens/exame-clube-do-livro.jpg",              titulo: "A nova era do clube do livro",                 tags: ["mercado"] },
    { src: "imagens/caderno-penguin.jpg",                   titulo: "Caderno de lombadas",                          tags: ["edições"] },
    { src: "imagens/comentario-melhor-editora.jpg",         titulo: "“Melhor editora, mesmo sem ter lido”",         tags: ["leitores"] },
    { src: "imagens/buyer-persona.jpg",                     titulo: "Criando uma buyer persona",                    tags: ["marketing"] },
    { src: "imagens/picasso-dora-maar.jpg",                 titulo: "Picasso, Dora Maar",                           tags: ["arte"] },
    { src: "imagens/uno-mais-dois.jpg",                     titulo: "UNO e o +2 em cima de +2",                     tags: ["marcas"] },
    { src: "imagens/biblioteca-nao-lida.jpg",               titulo: "Nada é mais importante que uma biblioteca não lida", tags: ["frases"] },
    { src: "imagens/cora-ronai-kafka.jpg",                  titulo: "Cora Rónai relendo Kafka",                     tags: ["mercado", "edições"] },
    { src: "imagens/frase-love-language.jpg",               titulo: "Ler o livro recomendado é uma linguagem do amor", tags: ["frases"] },
    { src: "imagens/comentario-alienista.jpg",              titulo: "“Quem sabe eu finalmente leio Machado”",       tags: ["leitores"] },
    { src: "imagens/unboxing-aleph.jpg",                    titulo: "Unboxing de lançamentos",                      tags: ["conteúdo", "edições"] },
    { src: "imagens/netflix-arco-iris.jpg",                 titulo: "Netflix responde com arco-íris",               tags: ["marcas"] },
    { src: "imagens/terra-booktok.jpg",                     titulo: "BookTok resgatando clássicos",                 tags: ["mercado"] },
    { src: "imagens/ao-persistirem-os-sintomas.jpg",        titulo: "Ao persistirem os sintomas…",                  tags: ["edições", "frases"] },
    { src: "imagens/tweet-clube-do-livro.jpg",              titulo: "“Tinha que ter o clube do livro”",             tags: ["leitores"] },
    { src: "imagens/midias-mais-eficazes.jpg",              titulo: "Quais mídias são mais eficazes",               tags: ["marketing"] },
    { src: "imagens/livros-para-reler.jpg",                 titulo: "Livros que eu queria esquecer pra ler de novo", tags: ["conteúdo"] },
    { src: "imagens/story-bras-cubas.jpg",                  titulo: "Memórias Póstumas na estante",                 tags: ["leitores", "edições"] },
    { src: "imagens/duolingo-licao.jpg",                    titulo: "Duolingo: dá pra perceber",                    tags: ["marcas"] },
    { src: "imagens/borges-autobiografia.jpg",              titulo: "Uma biblioteca é uma autobiografia",           tags: ["frases"] },
    { src: "imagens/avaliacao-amazon.jpg",                  titulo: "A edição mais caprichada",                     tags: ["leitores"] },
    { src: "imagens/netflix-biblioteca-britanica.jpg",      titulo: "Netflix e Biblioteca Britânica",               tags: ["mercado"] },
    { src: "imagens/tweet-tiktok-toctoc.jpg",               titulo: "TikTok, não toctoc",                           tags: ["marcas"] },
    { src: "imagens/pessoa-assine-leve-brinde.jpg",         titulo: "Assine o anual, leve um brinde",               tags: ["marketing"] },
    { src: "imagens/tweet-livro-sem-anuncios.jpg",          titulo: "Um livro sem anúncios",                        tags: ["frases"] },
    { src: "imagens/drauzio-tchekhov.jpg",                  titulo: "Drauzio e Tchekhov",                           tags: ["conteúdo", "arte"] },
    { src: "imagens/resposta-leitor-em-primeiro-lugar.jpg", titulo: "O leitor em primeiro lugar",                   tags: ["leitores"] },
    { src: "imagens/plano-mecenas.jpg",                     titulo: "Plano Mecenas anual",                          tags: ["marketing", "mercado"] },
    { src: "imagens/comentario-confianca.jpg",              titulo: "“Quando a confiança é tudo”",                  tags: ["leitores"] },
    { src: "imagens/folha-felipe-neto.jpg",                 titulo: "Felipe Neto pré-candidato",                    tags: ["conteúdo"] },
    { src: "imagens/comentario-1984.jpg",                   titulo: "Ninguém leu 1984?",                            tags: ["conteúdo"] },
    { src: "imagens/tweet-sonho-de-consumo.jpg",            titulo: "Livro bonito, livro bem feito",                tags: ["leitores"] },
    { src: "imagens/biblioteca-do-guedes.jpg",              titulo: "Livro é produto da elite?",                    tags: ["mercado"] },
    { src: "imagens/dm-selecao-literaria.jpg",              titulo: "Conversa com criadores de conteúdo",           tags: ["leitores", "conteúdo"] },
    { src: "imagens/comentario-videos-em-sala.jpg",         titulo: "Vídeos usados em sala de aula",                tags: ["leitores"] },
    { src: "imagens/mensagem-cheios-de-vida.jpg",           titulo: "Livros cheios de vida",                        tags: ["leitores"] },
    { src: "imagens/reuniao-base-tag.jpg",                  titulo: "Reunião de time: base + tag",                  tags: ["bastidores"] },
    { src: "imagens/frase-seth-godin.jpg",                 titulo: "Relações, histórias e magia",                  tags: ["frases", "marketing"] },
    { src: "imagens/comentario-amo-essa-editora.jpg",       titulo: "“Amo essa editora”",                           tags: ["leitores"] },
    { src: "imagens/tweet-editora-fa.jpg",                  titulo: "“Mt fã”",                                      tags: ["leitores"] },
  ],
};
