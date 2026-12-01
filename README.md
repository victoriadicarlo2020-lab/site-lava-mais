# Site Lava Mais Service

Landing page da **Lava Mais Service – Estética em Estofados** (Ribeirão Preto e região).
É um site estático: um único `index.html`, sem servidor e sem banco de dados.

## Estrutura

| Arquivo | O que é |
|---|---|
| `index.html` | O site inteiro (textos, seções, scripts do simulador de orçamento) |
| `css/style.css` | CSS gerado pelo Tailwind — **não edite à mão** (veja "Mexeu no visual?") |
| `imagens/cristiano.webp` / `imagens/cristiano.jpg` | Foto do especialista (WebP para o site, JPG para navegadores antigos e prévia no WhatsApp) |
| `tailwind.config.js` / `src/tailwind.css` | Configuração usada para gerar o `css/style.css` |

---

## Guia rápido

### Trocar a foto do especialista

1. Prepare a foto **na vertical**, com uns **920 px de largura** (ex.: 920 × 1007). Rosto na parte de cima da imagem.
2. Exporte duas versões com o mesmo nome:
   - `cristiano.webp` (qualidade ~80) — é a que o site usa;
   - `cristiano.jpg` (qualidade ~80) — reserva e imagem da prévia de link no WhatsApp/Instagram.
   Dica: dá pra converter de graça em [squoosh.app](https://squoosh.app). O ideal é cada arquivo ficar abaixo de 120 KB.
3. Substitua os dois arquivos dentro da pasta `imagens/` (no GitHub: abra a pasta → **Add file → Upload files**).
4. Se a proporção da foto nova for diferente, ajuste `width` e `height` da tag `<img>` dentro de `<picture>` no `index.html`.

> Quer usar outro nome de arquivo? Troque o nome em 3 lugares do `index.html`: no `<source srcset="...">`, no `<img src="...">` e na tag `og:image` lá no topo.

### Trocar o número do WhatsApp

O número aparece em vários botões do site. Para trocar todos de uma vez:

1. Abra o `index.html` no editor (no GitHub: ícone de lápis; ou no VS Code).
2. Use **Localizar e substituir** (`Ctrl+H` no VS Code / `Ctrl+F` no navegador para conferir):
   - procure: `5516997413197`
   - substitua por: o número novo **só com dígitos**, com `55` + DDD + número (ex.: `5516999998888`).
3. Confira que o total de substituições bateu (hoje são **16**) e salve.

As mensagens automáticas de cada botão ficam logo depois de `?text=` no link — se quiser mudar o texto, altere ali (espaço vira `%20`).

### Mexeu no visual? (gerar o CSS de novo)

O site usa classes do [Tailwind CSS](https://tailwindcss.com) já compiladas em `css/style.css`.
Trocar textos, links, foto ou número **não precisa** de nada. Mas se você **adicionar ou trocar classes** no HTML (ex.: `bg-red-500`, `text-xl`), gere o CSS de novo — precisa do [Node.js](https://nodejs.org) instalado:

```bash
npx tailwindcss@3.4.16 -c tailwind.config.js -i src/tailwind.css -o css/style.css --minify
```

Depois é só enviar o `css/style.css` atualizado junto com o `index.html`.

### Ícones

Os ícones são SVG da biblioteca [Lucide](https://lucide.dev), colados direto no HTML. Para trocar um, copie o SVG do ícone novo no site do Lucide e substitua o `<svg class="lucide ...">` correspondente, mantendo as classes de tamanho/cor (ex.: `w-5 h-5 text-zap`).

### Endereço do site

As tags de compartilhamento (`og:url`, `og:image`) e o `canonical` no topo do `index.html` usam
`https://lavamais.realliving.website/` (endereço oficial, hospedado na Hostinger). Se o domínio mudar, troque esse endereço nesses 3 lugares.
