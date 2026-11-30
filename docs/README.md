# Guia da landing page

Veja também as [decisões do projeto](decisions/decisoes-da-landing-page.md), o [preview na rede local](setup/preview-na-rede-local.md) e os [comandos de desenvolvimento](../AGENTS.md#desenvolvimento).

## Onde alterar

| O que mudar | Onde fica |
| --- | --- |
| Textos de O chalé, Celebrações, Sabores, Localização e Reservas | [index.astro](../src/pages/index.astro). A página também define a ordem das seções e as chamadas para `#reservas`. |
| Endereço, mapa, WhatsApp e Instagram | `contact` em [index.astro](../src/pages/index.astro). Edite `whatsappMessage` para mudar a mensagem inicial. |
| Título e descrição da página | `title` e `description` em [index.astro](../src/pages/index.astro). O `<head>`, os metadados de compartilhamento e a referência ao favicon ficam em [Layout.astro](../src/layouts/Layout.astro). |
| Paleta, fontes, botões e largura do conteúdo | CSS global de [Layout.astro](../src/layouts/Layout.astro). |
| Títulos de seção, links de texto e estilos comuns dos painéis | [landing.css](../src/styles/landing.css). Os ajustes exclusivos da página ficam no `<style>` de [index.astro](../src/pages/index.astro). |
| Arquivos de imagem | Os JPEGs ficam em [src/assets/photos](../src/assets/photos/). A [logo](../src/assets/logo-morada.svg) é compartilhada pelo cabeçalho e pelo rodapé. O [favicon](../public/favicon.svg) é um arquivo separado. |
| Dependências e comandos npm | [package.json](../package.json). |
| Regras de lint, formatação e tipos | [eslint.config.mjs](../eslint.config.mjs), [.prettierrc.json](../.prettierrc.json) e [tsconfig.json](../tsconfig.json). |

## Componentes

| Componente | O que faz |
| --- | --- |
| [Hero](../src/components/Hero.astro) | Reúne a foto do amanhecer, o título e a seta para `#chale`. A foto tem recortes de 16:9 e 4:5. O recorte 4:5 também atende janelas de orientação vertical. |
| [SiteHeader](../src/components/SiteHeader.astro) | Define os links do menu e o botão de reservas. Os tokens de altura e posição do menu também orientam a abertura. |
| [FeatureSection](../src/components/FeatureSection.astro) | Compartilha a grade de Celebrações e Sabores. `photoSide` define o lado da foto no desktop. `titleSecondLine` separa a segunda linha do título. A página fornece os textos, a foto e o link. |
| [ExperienceCarousel](../src/components/ExperienceCarousel.astro) | Guarda fotos, textos e enquadramentos no array `moments`. Define a moldura dos slides e a rolagem horizontal com `scroll-snap`. |
| [GuestReviews](../src/components/GuestReviews.astro) | Guarda os depoimentos em `guestReviews`, com texto, autor e plataforma. Renderiza os cartões na ordem em que aparecem na rolagem. |
| [BrandLogo](../src/components/BrandLogo.astro) | Exibe a marca em branco sobre os fundos escuros. A largura fica no cabeçalho ou no rodapé, conforme o uso. |
| [ResponsivePhoto](../src/components/ResponsivePhoto.astro) | Gera as variantes WebP no build. Cada seção define proporções, larguras e `sizes` conforme o espaço que a foto ocupa em cada layout. |

O layout compacto se aplica até `64rem`, ou até `86rem` com `pointer: coarse`. Mantenha a mesma consulta de mídia nos estilos, em `ResponsivePhoto` e em `story-scroll.ts` quando alterar esse limite.

## Scripts do navegador

[index.astro](../src/pages/index.astro) inicia o carrossel antes da rolagem narrativa para que os controles já escutem as etapas da Experiência.

| Script | O que faz |
| --- | --- |
| [story-scroll.ts](../src/scripts/story-scroll.ts) | Coordena as entradas e os painéis. Em um link direto por âncora, libera os painéis anteriores e mostra o destino. Remove o fragmento ao sair da seção, preservando o caminho e os parâmetros da URL. |
| [story-panels.ts](../src/scripts/story-panels.ts) | Mede se o painel cabe na tela, avança as etapas na descida com `scroll()` do Motion e devolve os painéis ao fluxo. A distância extra de rolagem vem de `--story-distance` no CSS. |
| [entry-reveals.ts](../src/scripts/entry-reveals.ts) | Usa `inView()` para detectar a entrada dos blocos e `animate()` de `motion/mini` para animá-los uma vez. No layout compacto, a linha de entrada fica a cerca de 72% da altura visível. O foco revela o bloco de imediato. |
| [experience-carousel.ts](../src/scripts/experience-carousel.ts) | Conecta botões e setas do teclado, atualiza o contador e escuta `morada:story-step` para avançar os slides. O gesto horizontal usa a rolagem nativa. |
| [scroll-reset.ts](../src/scripts/scroll-reset.ts) | Aguarda `morada:scroll-reset`, emitido pelo layout ao voltar ao topo num recarregamento. A rolagem narrativa começa após esse evento e o carrossel retorna ao primeiro slide. |

Para editar uma sequência, procure `data-story` na seção, `data-story-panel` no painel e `data-story-part` nos blocos que entram em etapas, na ordem do HTML. Use `data-reveal` para a entrada de um bloco. Na Experiência, `data-story-carousel` associa as etapas aos slides.

Em tablets, `data-story="skip-tablet"` mantém Celebrações e Sabores no fluxo, e `data-story-release-on-tablet` libera Experiência e Depoimentos ao completar a sequência.
