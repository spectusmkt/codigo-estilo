# Código de Estilo · página da VSL

Página de vendas do curso **Código de Estilo** (Fabi Lazari), no padrão do método Funil 20X:

- **Tráfego** (`/`): página fechada. Só headline, sub-headline e VSL. O resto abre no segundo exato em que a Fabi fala o preço.
- **Bio** (`/bio/`): a mesma página, aberta desde o início, com o segundo arquivo da VSL na VTurb.

HTML, CSS e JS puros, sem build. Funciona em GitHub Pages, Netlify, Vercel ou qualquer hospedagem estática.

## Para colocar no ar

1. Editar `assets/config.js`:
   - `checkoutUrl`: link do checkout da Hotmart (R$297, 12x de R$30,72).
   - `vturbConta`, `playerTrafego`, `playerBio`: IDs do código de incorporação da VTurb (a VSL sobe **duas vezes**, um arquivo para cada página).
   - `segundoDoPreco`: o segundo em que o preço é falado no vídeo editado.
2. Trocar os espaços reservados (tracejados) por fotos e vídeos: procure `data-falta` no `index.html` e coloque um `<img>` ou `<video>` dentro do `div`.
3. Preencher o rodapé: links de termos, privacidade e contato, e o CNPJ.

## Revisar a página

- `index.html?aberta` mostra a página inteira sem esperar o vídeo.
- `index.html?origem=bio` é a versão da bio.
- As UTMs da URL são repassadas para o link do checkout.

## Copy

A copy segue o doc "Página da VSL — Código de Estilo (Fabi Lazari)". Headlines para o teste A/B da VTurb estão no mesmo doc.
