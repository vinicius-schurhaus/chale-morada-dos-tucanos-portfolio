# Decisões da landing page

## Estrutura e conteúdo

- A página é estática para entregar o conteúdo completo em HTML. O JavaScript cuida das interações e o conteúdo segue legível sem ele.
- Os estilos ficam junto do componente ou da página. O layout guarda fontes, variáveis de tema e regras de uso geral. `landing.css` reúne regras compartilhadas entre as seções.
- O conteúdo é voltado a casais, com destaque para privacidade, celebrações e opcionais sob consulta. As chamadas para celebrar e consultar opcionais levam a Reservas. Datas, valores e detalhes são combinados pelo WhatsApp. Os dados oficiais ficam na página.

## Identidade e fotos

- O verde principal é `#33443c`, com preto, branco e neutros de apoio. Use TAN Mon Cheri em caixa alta nos títulos e Open Sans no corpo, na navegação, nos botões e nas legendas. As fontes são servidas pelo próprio site.
- Preserve o desenho e o lettering ao trocar a logo. Prefira um SVG fiel e use a imagem original se ela reproduzir melhor a marca. O menu flutua sobre a abertura no desktop. No celular, a foto abre a página e a marca aparece no rodapé.
- Use fotos reais do chalé e do entorno. Mantenha um JPEG de origem por foto e gere as variantes com `astro:assets`. A abertura recebe um recorte móvel próprio e prioridade de carregamento. As demais fotos carregam sob demanda. O carrossel segue a ordem da estadia, da manhã à noite, com molduras Polaroid.
- Use Lucide para ícones de interface e os SVGs das marcas para WhatsApp e Instagram.

## Movimento e navegação

- Use Motion para acompanhar a rolagem e detectar a entrada dos blocos. Use `motion/mini` para as transições de entrada e CSS para a fixação dos painéis. A rolagem vertical e os links por âncora continuam nativos.
- Fixe os painéis apenas quando couberem na altura disponível (`100svh`) e a preferência de movimento permitir. As etapas avançam na primeira descida. Telas baixas e movimento reduzido mantêm o conteúdo no fluxo normal.
- Recarregar volta à abertura e reinicia a sequência. Abrir um link direto por âncora leva à seção com o conteúdo visível.

[Guia de arquivos, componentes e scripts](../README.md)
