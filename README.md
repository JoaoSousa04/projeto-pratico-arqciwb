# Arquivo Galáctico

Catálogo acadêmico de Star Wars com dados de Personagens, Planetas e Veículos da SWAPI.

## Como abrir

1. Baixe o repositório e, se necessário, extraia os arquivos para uma pasta.
2. Abra `index.html` pelo Explorador de Arquivos. No Chrome, a página abre por `file://`.
3. Escolha uma coleção pelo menu ou pelos cartões da página inicial.

O primeiro carregamento de cada coleção usa a internet para consultar a SWAPI. O Bootstrap, as fontes e os retratos selecionados também são carregados da internet. A navegação entre as páginas usa caminhos relativos.

## Como demonstrar

1. Na home, alterne entre os destaques Tatooine, Luke Skywalker e Sand Crawler.
2. Abra uma coleção. Busque por nome, teste um termo sem resultados, limpe a busca e ordene de A a Z.
3. Use os números da paginação ou **Ir à página**. Abra uma ficha com **Ver detalhes**, expanda uma relação com a SWAPI e feche com **Esc**.
4. Na aba **Rede** das ferramentas do desenvolvedor, filtre por `swapi.dev` e desative o cache HTTP. Recarregue uma coleção já visitada. Os registros devem aparecer sem chamadas à SWAPI porque foram gravados no `localStorage`.
5. Reduza a largura da janela para mostrar a grade adaptável e teste a navegação com `Tab` e `Enter`.

## Organização

- `js/swapi.js` percorre os links `next` e confere o total da coleção.
- `js/cache.js` valida e grava o JSON no `localStorage`, com uma chave versionada por recurso.
- `js/catalog.js` concentra a renderização, a busca, a ordenação, a paginação e o modal.
- Os scripts `characters.js`, `planets.js` e `vehicles.js` definem os campos de cada coleção.
- `js/swapi-references.js` indexa os nomes de personagens, planetas, veículos, espécies e naves e os títulos de filmes pelo identificador da SWAPI. Assim, as fichas exibem os nomes das relações mesmo quando o catálogo vem do cache.
- `js/databank.js` reúne títulos, resumos editoriais em português e URLs verificadas de fichas e imagens oficiais, indexados pelo identificador da SWAPI.
- `css/site.css` reúne o cabeçalho e o rodapé. `css/catalog.css` estiliza os catálogos.

Os vínculos do modal exibem o nome ou título do registro relacionado e levam à SWAPI. A pesquisa editorial cruzou as três coleções com o sitemap do Databank e conferiu também nomes alternativos. O projeto inclui 164 resumos e 148 imagens. Quando uma fonte oficial oferece contexto sem uma imagem própria, a ficha mostra o resumo e mantém a indicação de imagem indisponível no cartão. Menções em outros verbetes e artigos oficiais têm um rótulo próprio no link da ficha.

[SWAPI](https://swapi.dev/documentation) · [Star Wars Databank](https://www.starwars.com/databank) · [Logotipo de Star Wars](https://commons.wikimedia.org/wiki/File:Star_Wars_Logo.svg).

## Autor

João Sousa — GitHub [@JoaoSousa04](https://github.com/JoaoSousa04).
