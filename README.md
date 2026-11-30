# Chalé Morada dos Tucanos

[**Visitar o site**](https://chalemoradadostucanos.com.br/)

## Sobre o projeto

Landing page criada para o Chalé Morada dos Tucanos, hospedagem para casais em Santo Amaro da Imperatriz (SC). A página mostra um dia no chalé com fotos reais, do café no deck à lareira, e facilita a consulta de datas pelo WhatsApp.

## Escolhas técnicas

- **Astro para SEO e desempenho.** A página precisa ser encontrada nas buscas e carregar rápido no celular. O Astro gera o conteúdo e os metadados em HTML estático e prepara imagens WebP em vários tamanhos para o navegador escolher a versão adequada à tela.
- **Motion para coordenar as animações.** A entrada dos blocos e o avanço do carrossel acompanham o progresso da rolagem. O Motion foi escolhido para coordenar essas etapas, com `motion/mini` para as transições de entrada. A página preserva a rolagem nativa e respeita a preferência por movimento reduzido.
