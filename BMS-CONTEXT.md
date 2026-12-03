# BMS — Documento de Contexto do Projeto

> Este arquivo é o ponto de partida obrigatório para qualquer IA que for trabalhar neste projeto.
> Leia este documento antes de qualquer alteração, correção ou construção de seção.
> Não invente informações que não estejam aqui. Se faltar algo, sinalize ao usuário.

---

## 1. Identidade da marca

| Campo | Valor |
|---|---|
| Nome da empresa | BMS — Betioli Solutions Marketing |
| Instagram | @bms_trafego |
| WhatsApp | +5516981005730 |
| Localização | Jaboticabal, SP, Brasil |
| Domínio de produção | https://agenciabms.vercel.app |
| Repositório | https://github.com/Betioli/BMS |

### Posicionamento
> "Gestor de tráfego especializado em negócios locais"

### Frase principal (usar na Hero)
> "Meu trabalho é muito simples, fazer com que seus clientes te achem."

### Tom de voz
- Coloquial com peso estratégico
- Direto, sem enrolação
- Fala a língua do dono de negócio local

---

## 2. Paleta de cores

| Número | Hex | Uso |
|---|---|---|
| 1 | `#FD0002` | CTAs, destaques primários, botões |
| 2 | `#B30715` | Hover, detalhes do destaque |
| 3 | `#4C0B14` | Seções de contraste |
| 4 | `#101319` | Fundo principal |
| 5 | `#1E242D` | Cards e superfícies |
| 6 | `#474F61` | Bordas e textos secundários |
| 7 | `#7A8CA9` | Textos de apoio e ícones |

**Regra:** o site é dark por padrão. Nunca usar fundo claro sem decisão explícita.

---

## 3. Tipografia

| Fonte | Uso |
|---|---|
| **Chillax** | `<p>`, `<a>` — corpo e links |
| **Familjen Grotesk** | `<h2>` — títulos de seção |
| **Bespoke Stencil** | Textos-chave de destaque (h3, p ou a de impacto nas seções) |

Origem das fontes:
- **Familjen Grotesk:** Google Fonts (`next/font/google`).
- **Chillax e Bespoke Stencil:** Fontshare (não estão no Google Fonts). Baixar os arquivos `.woff2` e carregar com `next/font/local` a partir de `/public/fonts`; alternativa: CSS da API da Fontshare.

Não substituir por fontes padrão do sistema. Conferir os pesos disponíveis de cada fonte antes de usar.

---

## 4. Stack técnica

| Item | Decisão |
|---|---|
| Framework | Next.js (React) |
| Estilização | Tailwind CSS |
| Tipagem | TypeScript |
| Animação principal | Framer Motion (`framer-motion`) |
| Animação de scroll | GSAP + ScrollTrigger |
| Ícones | `lucide-react` |
| Componentes base | shadcn/ui |
| Hospedagem | Vercel |
| Repositório | GitHub (`Betioli/BMS`) |

**Regras de implementação:**
- Sempre consultar `components.json` antes de criar novos componentes
- Sempre consultar `globals.css` antes de adicionar estilos globais
- Usar Tailwind no lugar de CSS paralelo sempre que possível
- Validar imports e caminhos antes de rodar
- Testar `prefers-reduced-motion`
- Garantir navegação por teclado
- Garantir responsividade (mobile-first)

---

## 5. Estrutura de seções

A landing page é uma única página com âncoras. Ordem das seções:

| Ordem | Seção | Âncora |
|---|---|---|
| 1 | Hero | `#hero` |
| 2 | Portfólio | `#portfolio` |
| 3 | Linha do Tempo | `#jornada` |
| 4 | Serviços | `#servicos` |
| 5 | Sobre a BMS | `#sobre` |
| 6 | FAQ | `#faq` |
| 7 | Footer | — |

---

## 6. Seção: Hero

### Referência visual
- Template base: https://sceneai.art/landing-pages?asset=69ef0b46f15dc209f8f5c102
- Vídeo de fundo: https://cdn.sceneai.art/Hero%20Section%20Video/247f75dd-335a-4aaa-ba65-47df2f7b24b9.mp4

### Componentes definidos
- **Nav:** `NotchNavbar` (pill flutuante, glassmorphism)
  - Links: apenas âncoras para as seções
  - Remover: Log in, Sign up, ThemeToggle
  - Logo: texto "BMS" no lugar do `LogoIcon`
  - Cores: `bg-black/40`, `backdrop-blur-xl`, `border-white/10`
- **Botão CTA principal:** `ScrambleLinkButton`
  - Texto: "Falar com a BMS"
  - Visual: fundo sólido `#FD0002`, texto branco, hover `#B30715`
  - `hoverColor` do componente: `#FFFFFF` (com `#FD0002` o texto some no fundo vermelho)
  - Remover os tamanhos de fonte em `vw` do componente (usar `text-sm md:text-base`)
  - Sem gradiente animado e sem shimmer: efeito sutil, só o scramble no hover
  - `showArrow`: true
  - Vai abrir WhatsApp com mensagem pré-preenchida
- **Vídeo de fundo:** full-screen, `opacity-100`, overlay `bg-black/10`
- **Headline:**
  - Fonte: Familjen Grotesk (bold)
  - Texto: "Meu trabalho é muito simples, fazer com que seus clientes te achem."
  - Destaque: "te achem." em Bespoke Stencil, cor `#FD0002`
- **Pill de posicionamento (acima da headline):** "Gestor de tráfego especializado em negócios locais"
- **Prova social:** removida (ainda não há números reais)
- **Subheadline:**
  - Fonte: Chillax
  - Texto: "Google Meu Negócio, site e anúncios no Google e no Instagram para o seu negócio aparecer na hora em que o cliente procura."
- **Marquee inferior:**
  - Label: "FERRAMENTAS QUE USAMOS"
  - Logos (texto com ícone): Meta Ads, Google Ads, Google Analytics, WhatsApp Business, GTM, VS Code, Google Antigravity, Make, Google Search Console, GitHub, Vercel
  - Estilo: `white/90`, drop shadow sutil

### CTA do WhatsApp
```
https://wa.me/5516981005730?text=Olá%2C%20vim%20pelo%20site%20e%20quero%20saber%20mais%20sobre%20os%20serviços%20da%20BMS.
```

### Paleta aplicada à Hero
- Substituir qualquer laranja/roxo do template original pela paleta BMS
- Botão primário sem gradiente animado e sem shimmer (decisão do usuário: efeito sutil, só no hover)

---

## 7. Seção: Portfólio

### Componente
- `GlowCard` com `glowColor="red"`
- Grid: 3 colunas no desktop, 2 no tablet, 1 no mobile

### Sites do portfólio
| Cliente | URL | Segmento |
|---|---|---|
| Clínica Inove | https://clinicainove.github.io | Clínica estética |
| Bom Jesus Gás | https://bomjesusgas.github.io | Distribuidora de gás |
| Vidraçaria Kibox | https://vidracariakibox.github.io | Vidraçaria |
| Vidraçaria Alyara | https://alyaravidracaria.github.io | Vidraçaria |
| Vidraçaria Montabox | https://vidracariamontabox.vercel.app | Vidraçaria premium |

### Screenshots
- Capturar via Playwright CLI (skill instalada no VS Code)
- Usar imagens reais dos sites acima
- Fallback: placeholder cinza com nome do cliente

### Efeito de hover
- Ainda não definido (pendente)
- Não adicionar overlay sem decisão do usuário

---

## 8. Seção: Linha do Tempo

### Componente base
- `timeline-component-05` (shadcn-studio)
- Estrutura vertical, funciona em desktop e mobile

### Conteúdo (adaptar do changelog para jornada do cliente)
| Etapa | Título | Conteúdo |
|---|---|---|
| 1 | Google Meu Negócio | Primeiro passo: aparecer no mapa quando alguém busca perto |
| 2 | Site profissional | Presença digital própria, sem depender de redes sociais |
| 3 | Tráfego pago | Google Ads ou Instagram Ads — dois caminhos, você escolhe |

**Em paralelo a todas as etapas:** criação de conteúdo simples nas redes sociais.

**Bifurcação visual** (etapa 3): dois caminhos — Google Ads / Instagram Ads.
> Bifurcação ainda sem componente definido. Implementar como SVG ou layout de duas colunas.

### O que remover do template original
- `CopyCode` (importação e uso dentro de `v1-2-0.tsx`)
- Textos de changelog (substituir por conteúdo da BMS)
- Imagens do shadcnstudio CDN (substituir ou remover)

### Animação
- GSAP + ScrollTrigger para entrada dos itens
- Respeitar `prefers-reduced-motion`

---

## 9. Seção: Serviços

### Componente
- `HoverSlider` (21st.dev)
- Lista de títulos à esquerda, imagem à direita (desktop)
- Mobile: lista empilhada com imagem menor ou escondida

### Slides e conteúdo
| ID | Título | Descrição | Imagem |
|---|---|---|---|
| slide-1 | Google Meu Negócio | Seu negócio aparece quando alguém busca o que você vende perto daqui. Sem anúncio, sem custo por clique. | https://cdn.21st.dev/assets/mirror/8c/8c0f960426250d158fbd13dcb4c244268f0847b8b3f2ae7788a62b9bcf6b7b02.jpg |
| slide-2 | Criação de Site | Uma página que trabalha por você enquanto você dorme. Domínio, hospedagem e integração inclusos no primeiro ano. | https://cdn.21st.dev/assets/mirror/93/9309cec6a1caedbe56f26432bc56830785f7f06089f66190cfebcbe65e92789b.jpg |
| slide-3 | Tráfego Pago | Campanhas no Google ou Instagram gerenciadas do início ao fim. Você define a verba, eu entrego o resultado. | https://cdn.21st.dev/assets/mirror/e5/e53e3c7473052546682df15ee99f20ccf6b5413039fc6cafa1b23717237091d0.jpg |
| slide-4 | Rastreamento (GTM + GA4) | Você sabe quantas pessoas entraram no seu site essa semana? Se não, seu site está funcionando no escuro. | https://cdn.21st.dev/assets/mirror/48/4875e9daf51a4045c9f1e1f3e58885d32b7f28e04a5c1471c86c135f0b1c8cd2.jpg |

### Paleta da seção Serviços
- Fundo: cinza-azulado escuro (não usar `#faf9f5` do template)
- Sugestão: `#1E242D` como base, `#474F61` para bordas
- Texto principal: `#7A8CA9`

### CTA embaixo dos cards
> "Qual desses faz sentido para o seu negócio? Me chama no WhatsApp."
> Botão: `ScrambleLinkButton` apontando para o WhatsApp

---

## 10. Seção: Sobre a BMS

### Conceito
- Sátira bem-humorada de equipe
- Usar o componente `DuotoneTeamRoster`
- Paleta: customizar usando os valores da BMS (`glow` é a cor mais clara do campo)
  - `ground`: `#101319`
  - `deep`: `#4C0B14`
  - `hot`: `#B30715`
  - `glow`: `#FD0002`
  - `ink`: `#FFFFFF`
  - `shadow`: `#101319`
  - `highlight`: `#7A8CA9`
- Configuração do componente:
  - `clickFollowsLink`: `false`
  - `driftSeconds`: `14`

### Membros fictícios (sátira)
| Nome | Cargo | Craft | Bio | Foto |
|---|---|---|---|---|
| William Betioli | Estrategista de tráfego | Estratégia | O responsável por tudo. Ou quase. | `/about/william.jpg` (a produzir, com disfarce) |
| Café da Manhã | Diretor de Energia | Combustível | Presente em todas as reuniões. Nunca falta. | `/about/cafe.jpg` (placeholder/monograma por enquanto) |
| Secretária Executiva | Aprovação de ideias | Felino | Aprova ou reprova qualquer ideia com um olhar. | `/about/secretaria.jpg` (trocar pelo nome do gato quando enviado) |

### Vaga aberta
| Título | Craft | Nota | Marca | Link |
|---|---|---|---|---|
| Seu negócio | Vaga aberta | O próximo cliente da equipe | Você? | WhatsApp (`Falar no WhatsApp`) |

> Fotos reais: placeholder (monograma do componente) por enquanto. Substituir quando o usuário enviar.

### Animação
- Não usar `fadeInUp` simples
- O drift vertical do componente já é a animação principal
- Respeitar `prefers-reduced-motion`

---

## 11. Seção: FAQ

### Componente
- `Accordion` (shadcn/ui)
- Cabeçalho: `LampContainer` (Aceternity UI) com efeito de luz

### Perguntas e respostas
| Pergunta | Resposta |
|---|---|
| O que é tráfego pago e como funciona? | É quando você paga para aparecer na frente de quem já está procurando o que você vende. No Google, no Instagram ou no Facebook — você define o público, eu cuido do resto. |
| Dá resultado mesmo para negócio pequeno? | Especialmente para negócio pequeno. Com verba menor você já aparece para quem está pronto para comprar, sem depender de indicação. |
| O que vocês entregam no final? | Campanhas ativas, relatório de desempenho e acesso completo à sua conta. Nada fica preso comigo. |
| Qual a diferença entre Google Ads e Instagram Ads? | Google pega quem já está procurando. Instagram alcança quem ainda não te conhece mas vai querer. Os dois se complementam, e eu ajudo você a escolher por onde começar. |
| Precisa de contrato? | Sim, para proteger os dois lados. É simples, sem burocracia. |
| Quanto tempo leva para aparecer resultado? | Google Ads: primeiros dados em 7 dias, otimização real em 30. Instagram: depende do criativo, mas o alcance começa no primeiro dia. |
| O que é verba de anúncio e quem paga? | É o dinheiro que vai direto para o Google ou Meta para exibir os anúncios. Você paga separado, direto na plataforma. A minha taxa é só pela gestão. |

### Estilo visual
- Fundo dark, textura leve
- Contraste alto
- Sem excesso de brilho
- Referências de cor: https://br.pinterest.com/pin/721350065365408965/ e https://br.pinterest.com/pin/721350065365408960/

### Schema FAQPage (adicionar no `<head>`)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "O que é tráfego pago e como funciona?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "É quando você paga para aparecer na frente de quem já está procurando o que você vende. No Google, no Instagram ou no Facebook — você define o público, eu cuido do resto."
      }
    }
  ]
}
```
> Incluir todas as 7 perguntas no schema final.

---

## 12. Seção: Footer

> **Estado atual: não definido.**
> Não construir o Footer sem decisão do usuário.
> Elementos possíveis quando for definido: identidade da marca, redes sociais, WhatsApp, localização (Jaboticabal, SP), ano atual.

---

## 13. SEO e Schema

### Meta tags sugeridas
```html
<title>BMS — Gestor de Tráfego em Jaboticabal, SP</title>
<meta name="description" content="Gestor de tráfego pago especializado em negócios locais. Google Ads, Instagram Ads e criação de sites em Jaboticabal e região." />
<meta name="keywords" content="gestor de tráfego Jaboticabal, Google Ads Jaboticabal, agência de marketing digital Jaboticabal, tráfego pago Jaboticabal SP, criar site Jaboticabal" />
```

### Schema LocalBusiness
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "BMS — Betioli Solutions Marketing",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Jaboticabal",
    "addressRegion": "SP",
    "addressCountry": "BR"
  },
  "telephone": "+5516981005730",
  "url": "https://agenciabms.vercel.app",
  "sameAs": ["https://instagram.com/bms_trafego"],
  "serviceArea": "Jaboticabal e região"
}
```

### Palavras-chave primárias
- gestor de tráfego Jaboticabal
- Google Ads Jaboticabal
- agência de marketing digital Jaboticabal
- tráfego pago Jaboticabal SP
- criar site Jaboticabal

### Palavras-chave secundárias
- anúncios para negócio local
- Google Meu Negócio Jaboticabal
- gestão de tráfego para pequenas empresas
- site profissional para negócio local
- aparecer no Google Jaboticabal

---

## 14. Itens pendentes (não construir sem decisão)

| Item | Status |
|---|---|
| Footer | Sem modelo definido |
| Overlay de hover no portfólio | Sem referência visual |
| Bifurcação da Linha do Tempo | Sem componente |
| Fotos reais (William + gato) | A enviar pelo usuário |
| Logo / logotipo BMS | Não existe — usar texto "BMS" |
| Proposta comercial e preços | A definir |

---

## 15. Regras gerais para qualquer IA que ler este arquivo

1. **Não inventar conteúdo.** Se uma informação não está neste documento, perguntar ao usuário.
2. **Não adicionar seções não listadas.** A estrutura está definida na seção 5.
3. **Não alterar a paleta.** Os hexadecimais da seção 2 são definitivos.
4. **Não alterar a tipografia.** As três fontes da seção 3 são definitivas.
5. **Não usar fundo claro** em nenhuma seção sem instrução explícita.
6. **Não construir o Footer.** Está pendente de decisão.
7. **Não adicionar Log in / Sign up** na nav.
8. **Não usar o logo SVG.** Usar texto "BMS" até que um logo seja fornecido.
9. **Respeitar `prefers-reduced-motion`** em todas as animações.
10. **Testar responsividade** em mobile antes de considerar a seção concluída.
11. **Consultar `components.json`** antes de criar qualquer componente novo.
12. **Atualizar o URL do schema** se o domínio de produção mudar.

---

## 16. Skills instaladas no ambiente

- `web-design-guidelines`: usar só na revisão final (acessibilidade, UX e boas práticas).
- `awesome-design-catalog`: não usar. A direção visual já está definida neste documento.
- `design-taste-frontend`: não usar. Ela trata o site como serviço e proíbe fundo escuro, vídeo e efeitos no hero e contatos reais, o que conflita com as decisões do projeto.
