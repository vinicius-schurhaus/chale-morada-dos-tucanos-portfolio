# Projeto

Landing page em português brasileiro do Chalé Morada dos Tucanos, hospedagem para casais em Santo Amaro da Imperatriz (SC).

- Use Astro com HTML estático e semântico, JavaScript mínimo e atenção à acessibilidade, ao desempenho e ao SEO.
- Siga a [documentação do projeto](docs/README.md) e as [decisões vigentes](docs/decisions/decisoes-da-landing-page.md). Para dúvidas sobre o Astro, use o MCP Astro Docs.
- Em mudanças de interface, confira o navegador em telas grandes e pequenas. Preserve as âncoras, a rolagem nativa e a leitura em telas baixas ou com movimento reduzido.

## Desenvolvimento

Use a versão de Node.js indicada no [package.json](package.json). Instale com `npm ci` e inicie com `npm run dev -- --background`. Use `npm run astro -- dev logs` para consultar os logs. O [guia de preview](docs/setup/preview-na-rede-local.md) cobre o build na rede local.

Ao iniciar um servidor de teste, registre a porta e o PID. Ao terminar, pare apenas o servidor que iniciou com `npm run astro -- dev stop` ou `npm run astro -- preview stop`. No mesmo ambiente, confirme com o `status` correspondente e, no Linux, com `ss -ltnp 'sport = :4321'`, usando a porta registrada. Se a porta continuar ocupada, confira o PID antes de encerrar o processo.

Após cada alteração, rode os quatro comandos em ordem. Se fizer correções, repita a sequência. Mantenha as chaves de `scripts` do `package.json` em ordem alfabética.

```sh
npm run format
npm run lint
npm run astro -- check
npm run build
```
