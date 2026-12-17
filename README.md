# Pedras Beira Rio II — Website institucional e catálogo digital

Website em React + Vite + TypeScript + Tailwind CSS, com GSAP/ScrollTrigger, Lenis e Three.js.

## Estrutura

```
src/
  config/site.ts        ← DADOS DA EMPRESA (WhatsApp, endereço, horários, logo, hero, categorias)
  data/stones.ts        ← CATÁLOGO DE PEDRAS (adicionar / remover / editar)
  data/projects.ts      ← PORTFÓLIO
  components/
    Hero.tsx            Abertura cinematográfica
    Sculpture.tsx       Escultura 3D de chapas vinculada à rolagem (+ alternativas leves)
    sculptureScene.ts   Cena Three.js (carregada sob demanda)
    Essence.tsx         Nossa essência
    Collection.tsx      Catálogo horizontal fixado, filtros, setas, teclado e toque
    Projects.tsx        Galeria editorial + visualizador
    Architects.tsx      Seção e formulário para profissionais
    Contact.tsx         Formulário de atendimento em 4 etapas
    Footer.tsx, Header.tsx, WhatsAppFloat.tsx
  pages/
    Home.tsx, StonePage.tsx (página imersiva de cada pedra), PrivacyPage.tsx
public/images/          Imagens WebP (pedras, aplicações, editoriais)
```

## Instalação

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # gera /dist para produção
npm run preview    # testa o build localmente
```

`npm run build:preview` gera uma versão com caminhos relativos e rotas por hash (`#/pedra/...`), útil para enviar uma prévia em qualquer hospedagem estática.

## Antes de publicar — o que preencher

Nada foi inventado: os campos abaixo estão vazios e ficam ocultos até serem preenchidos.

1. **`src/config/site.ts`**
   - `whatsapp`: número com DDI e DDD, só dígitos (ex.: `5521999998888`). Enquanto vazio, os botões abrem o WhatsApp para o visitante escolher o contato.
   - `address`, `hours`, `email`, `phoneDisplay`.
   - `legal` (razão social, CNPJ, e-mail de privacidade) para a política de privacidade.
   - `logo`: coloque o arquivo em `public/images/logo.svg` e informe `'images/logo.svg'`.
   - `hero.image` ou `hero.video`: fotografia/vídeo real de ambiente (2400 px, WebP/AVIF; vídeo MP4 curto e sem áudio).
   - `credits.url`: link da Zenvo, se desejar.
2. **Catálogo (`src/data/stones.ts`)** — as 8 pedras atuais são **exemplos demonstrativos** e as imagens são **texturas ilustrativas geradas por computador**. Substitua pelas pedras realmente comercializadas e por fotos das chapas:
   - `public/images/stones/{slug}.webp` (≈1300 px), `{slug}-xl.webp` (≈2600 px, zoom) e `{slug}-sm.webp` (≈520 px).
   - Mude `demo: true` para `false` quando o material for confirmado.
   - Os filtros mostram apenas categorias habilitadas em `site.categories` **e** com pedras cadastradas.
3. **Portfólio (`src/data/projects.ts`)** — as imagens atuais são **referências conceituais de aplicação** e aparecem identificadas assim. Ao receber fotos reais de obras, coloque em `public/images/projects/` e marque `illustrative: false`.
4. **Política de privacidade** — modelo baseado na LGPD; revise com o responsável jurídico.

### Otimizar imagens novas

```bash
# WebP (requer cwebp) — repita para cada tamanho
cwebp -q 82 -resize 1300 0 chapa.jpg -o public/images/stones/nome-da-pedra.webp
cwebp -q 84 -resize 2600 0 chapa.jpg -o public/images/stones/nome-da-pedra-xl.webp
cwebp -q 78 -resize 520 0 chapa.jpg -o public/images/stones/nome-da-pedra-sm.webp
```

## Formulários

Os dois formulários (profissionais e atendimento exclusivo) validam os campos e:

- se `VITE_LEAD_ENDPOINT` estiver definido, enviam um POST em JSON para esse endereço (Formspree, n8n, Make, Zapier ou webhook próprio);
- sempre oferecem o envio do resumo preenchido pelo WhatsApp configurado.

Copie `.env.example` para `.env` e preencha `VITE_SITE_URL` e, se quiser, `VITE_LEAD_ENDPOINT`.

## Publicação na Vercel

1. Suba o projeto para um repositório no GitHub.
2. Na Vercel: **Add New → Project → Import** o repositório. O framework Vite é detectado; `vercel.json` já define build, saída (`dist`), reescrita de rotas e cache.
3. Em **Settings → Environment Variables**, adicione `VITE_SITE_URL` (domínio final) e, opcionalmente, `VITE_LEAD_ENDPOINT`.
4. **Deploy**. Depois, em **Settings → Domains**, conecte o domínio da empresa.

Via CLI: `npm i -g vercel && vercel --prod`.

## SEO e desempenho

- Título, descrição, canonical e Open Graph por página; JSON-LD de negócio local montado só com os dados preenchidos.
- `sitemap.xml` e `robots.txt` gerados no build a partir do catálogo (usam `VITE_SITE_URL`).
- Fontes auto-hospedadas (subconjunto latino), imagens WebP com lazy loading, Three.js em pacote separado carregado apenas quando a escultura é exibida.
- A cena 3D só renderiza quando está visível e usa resolução reduzida no celular.

## Acessibilidade e movimento

- Navegação por teclado (setas no catálogo e no visualizador de projetos, Esc para fechar), foco visível, link "pular para o conteúdo", rótulos ARIA.
- Com **movimento reduzido** ativado no sistema, a rolagem suave, a fixação de seções e a cena 3D são desativadas e o conteúdo aparece em versão estática.
- Em aparelhos sem WebGL ou com pouca memória/processamento, a escultura usa uma alternativa em CSS 3D, bem mais leve.
- Para testar a cena 3D em qualquer máquina, adicione `?force3d` ao endereço.
