# Megga Motos

Prévia local de uma loja de motos novas e seminovas de Ribeirópolis, SE. Feita com React, TypeScript e Vite. O HTML inclui `noindex`. O projeto não usa backend, cookies, métricas nem armazenamento do formulário. O botão final abre a conversa no WhatsApp com o pedido preenchido. O visitante revisa a mensagem e decide se quer enviá-la.

## Executar

Use Node 22.14 ou mais recente. Na pasta do projeto, rode `npm ci` na primeira instalação e `npm run dev` para abrir o servidor de desenvolvimento. Rode `npm test` para conferir a busca, os filtros, os arquivos e os links do WhatsApp. Use `npm run build` e `npm run preview` para conferir a versão de produção em `dist/`.

## Atualizar a vitrine

1. Copie o logo e as fotos autorizadas para `public/`. Prefira WebP ou AVIF. Use imagens horizontais com a moto centralizada para a capa.
2. Em [src/data/loja.ts](src/data/loja.ts), informe o caminho do logo em `loja.logo`, como `'/logo.webp'`, e preencha `loja.horario`. O logo atual é a foto pública do perfil da loja (150 × 150 px).
3. Adicione as unidades confirmadas em `loja.motos`. Cada registro precisa de um `id` único, `nome`, `ano`, `km`, `preco` em reais, `condicao` e `fotos`. Use números sem formatação e deixe os dados desconhecidos como `null`. A condição aceita `'Nova'`, `'Seminova'` ou `null`. A categoria é opcional. Para uma foto em `public/motos/`, use um caminho como `'/motos/capa.webp'` no array. Use um array vazio quando não houver fotos. Para a abertura e os cartões, `capa` aceita uma imagem WebP transparente. Sem esse campo, a página exibe a primeira foto da galeria.
4. A primeira moto abre o carrossel. As capas transparentes da prévia já têm o recorte aplicado para evitar falhas de renderização no Safari. As fotos originais continuam na galeria. Os filtros são calculados a partir dos valores preenchidos.

Com o estoque vazio, o site exibe apenas modelos de referência. Ao cadastrar uma unidade, todas as referências saem da vitrine automaticamente. A disponibilidade de cada modelo, versão e cor ainda precisa ser confirmada. O parcelamento divulgado é o limite informado pela loja. Entrada, juros, aprovação e outras condições dependem da proposta.

## Instagram da loja

A apresentação com a identidade do perfil está em [megga-motos-instagram.html](apresentacao/megga-motos-instagram.html). É uma cópia estática desta versão. A primeira proposta permanece em `apresentacao/megga-motos.html`. Para ver alterações posteriores, use o servidor Vite.

O logo e as quatro capas de Reels são do [perfil oficial](https://www.instagram.com/megga_motos_/). Os arquivos ficam em `public/instagram/`. A galeria usa `loja.reels` e abre as publicações originais. Elas não confirmam o estoque atual.

## Origem do material da prévia

Os dados de contato e as condições gerais foram fornecidos pelo solicitante, com base no [Instagram da Megga Motos](https://www.instagram.com/megga_motos_/). A vitrine de consulta se limita a seis referências da própria loja.

- [Bros, Pop, Sahara e Titan](https://www.instagram.com/megga_motos_/reel/DhBILOZhaqL/) aparecem na capa ou na legenda da publicação. A [Sahara](https://www.instagram.com/megga_motos_/reel/Dg-3dTMBp34/) também aparece em outro vídeo.
- [Biz](https://www.instagram.com/stories/highlights/18017816009698878/) e [CB Twister 300](https://www.instagram.com/stories/highlights/18075449294412730/) aparecem nos destaques do perfil.

As fotos de catálogo ilustram os modelos e podem mostrar versões diferentes das motos da loja. Elas não confirmam versão, ano, preço ou disponibilidade.

As imagens de produto foram obtidas nestas páginas de referência.

- **CG Titan** — [Moto-Way](https://hondamotoway.com.br/motos-novas/street/city/cg-160-titan/) e [Moto Remaza](https://motoremaza.com.br/motos/cg-160-titan)
- **Sahara** — [Moto-Way](https://hondamotoway.com.br/motos-novas/trail/sahara-300/) e [Moto Remaza](https://motoremaza.com.br/motos/SAHARA-300)
- **Pop** — [Moto-Way](https://hondamotoway.com.br/motos-novas/street/city/pop-110i-es/) e [Moto Remaza](https://motoremaza.com.br/motos/pop-110i-es)
- **Bros** — [Moto Remaza](https://motoremaza.com.br/motos/nxr-160-bros)
- **Biz** — [Moto Remaza](https://motoremaza.com.br/motos/biz-125)
- **CB Twister 300** — [Moto Remaza](https://motoremaza.com.br/motos/cb-300f-twister)

Antes de publicar, substitua as imagens de referência por fotos autorizadas, confira os dados com a loja e revise a diretiva de indexação em `index.html`. O recurso `noindex` não restringe o acesso por link.
