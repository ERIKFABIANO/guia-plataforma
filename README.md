# Guia da Loja — Cicatribio

Site interativo (React + Vite) explicando, em linguagem bem simples, como usar Shopify, Yampi, Bling (nota fiscal) e BixGrow (afiliados) no dia a dia.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## Gerar os arquivos finais (pra hospedar em qualquer lugar)

```bash
npm run build
```

Isso cria a pasta `dist/` com um site estático pronto (HTML/CSS/JS), que pode ser publicado em qualquer hospedagem (Vercel, Netlify, GitHub Pages, ou até dentro de uma página da própria Shopify).

## Estrutura

- `src/pages/` — uma página por assunto (Início, Pedidos, Nota fiscal, Cupons, Afiliados, Cópia de tema, Editor de tema, Metacampos, Menu do site, Acessos, Glossário)
- `src/components/UI.jsx` — os "blocos" visuais reutilizáveis (callout, passo a passo, figura com zoom, etc.)
- `src/data/glossario.js` — as palavras explicadas no popover de glossário
- `public/img/` — os prints de tela usados no guia

## Pendência conhecida

A seção "Nota fiscal" ainda não tem prints reais da tela do Bling (não havia login de acesso disponível no momento). Assim que alguém tiver acesso, trocar as imagens genéricas por prints reais do fluxo de emissão de NF-e de vocês.
