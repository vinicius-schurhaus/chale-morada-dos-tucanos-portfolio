# Preview na rede local

Na raiz do projeto, execute o comando abaixo para gerar o build e servir `dist/` na rede local. O atalho `host` chama o script `preview` com `--host`.

```sh
npm run host -- --background
```

Em um celular conectado à mesma rede, abra um dos endereços de `urls.network` informados pelo Astro. Para servir um build já pronto, use `npm run astro -- preview --host --background`.

Use `npm run astro -- preview status` para consultar o servidor e `npm run astro -- preview logs` para ver os logs. Após mudar a página, rode `npm run build` e recarregue o navegador. Ao terminar, encerre o servidor conforme as [instruções de desenvolvimento](../../AGENTS.md#desenvolvimento).
