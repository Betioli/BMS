```markdown
# Estrutura do Site — BMS

> Documento de referência em Markdown para orientar a construção das seções do site.
> Este documento contém apenas a estrutura, as referências visuais e os componentes sugeridos.

---

## Índice

1. [Hero](#1-hero)
2. [Portfólio](#2-portfólio)
3. [Linha do Tempo](#3-linha-do-tempo)
4. [Serviços](#4-serviços)
5. [Sobre a BMS](#5-sobre-a-bms)
6. [FAQ](#6-faq)
7. [Footer](#7-footer)

---

# 1. Hero

## 1.1. Componentes e efeitos

### Marquee

```tsx
import { cn } from "@/lib/utils"
import { Marquee } from "@/registry/magicui/marquee"

const reviews = [
  {
    name: "Jack",
    username: "@jack",
    body: "I've never seen anything like this before. It's amazing. I love it.",
    img: "https://avatar.vercel.sh/jack",
  },
  {
    name: "Jill",
    username: "@jill",
    body: "I don't know what to say. I'm speechless. This is amazing.",
    img: "https://avatar.vercel.sh/jill",
  },
  {
    name: "John",
    username: "@john",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/john",
  },
  {
    name: "Jane",
    username: "@jane",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/jane",
  },
  {
    name: "Jenny",
    username: "@jenny",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/jenny",
  },
  {
    name: "James",
    username: "@james",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/james",
  },
]

const firstRow = reviews.slice(0, reviews.length / 2)
const secondRow = reviews.slice(reviews.length / 2)

const ReviewCard = ({
  img,
  name,
  username,
  body,
}: {
  img: string
  name: string
  username: string
  body: string
}) => {
  return (
    <figure
      className={cn(
        "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <img
          className="rounded-full"
          width="32"
          height="32"
          alt=""
          src={img}
        />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium dark:text-white/40">
            {username}
          </p>
        </div>
      </div>

      <blockquote className="mt-2 text-sm">
        {body}
      </blockquote>
    </figure>
  )
}

export function MarqueeDemo() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
      <Marquee pauseOnHover className="[--duration:20s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>

      <Marquee reverse pauseOnHover className="[--duration:20s]">
        {secondRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>

      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r" />
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l" />
    </div>
  )
}
```

---

## 1.2. Navegação em formato pill

```tsx
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  ArrowUpRight,
  Home,
  User,
  Calendar,
  Zap,
  CreditCard,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"
import LogoIcon from "@/assets/logo/logo-icon"
import { AnimatePresence, motion } from "framer-motion"
import { useTheme } from "next-themes"

const NavLink = ({
  href,
  icon: Icon,
  label,
}: {
  href: string
  icon: React.ComponentType<{ className?: string }>
  label: string
}) => (
  <Link
    href={href}
    className="group flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
  >
    <Icon className="h-4 w-4 opacity-70 group-hover:opacity-100" />
    <span>{label}</span>
  </Link>
)

const MobileThemeToggle = () => {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return <div className="h-9 w-9" />
  }

  const isDark = theme === "dark" || resolvedTheme === "dark"

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex h-9 w-9 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-foreground/5 hover:text-foreground"
      aria-label="Toggle theme"
    >
      {isDark ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  )
}

export function NotchNavbar({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement> & { logo?: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const items = {
    left: [
      { label: "Home", href: "#home", icon: Home },
      { label: "About", href: "#about", icon: User },
      { label: "Events", href: "#events", icon: Calendar },
    ],
    right: [
      { label: "Sponsors", href: "#sponsors", icon: Zap },
      { label: "Pricing", href: "#pricing", icon: CreditCard },
    ],
  }

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 flex h-16 px-0",
          className
        )}
        {...props}
      >
        <div className="relative z-20 h-10 min-w-0 flex-1 bg-zinc-50 dark:bg-black">
          <svg
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <line
              x1="0"
              y1="39.5"
              x2="100%"
              y2="39.5"
              stroke="currentColor"
              strokeOpacity={0.05}
              strokeWidth={0.5}
              className="text-foreground"
            />
            <line
              x1="0"
              y1="36.5"
              x2="100%"
              y2="36.5"
              stroke="currentColor"
              strokeOpacity={0.05}
              strokeWidth={0.5}
              className="text-foreground"
            />
          </svg>
        </div>

        <div className="relative z-10 -ml-px flex h-16 shrink-0">
          <div className="relative h-full w-[50px] shrink-0">
            <div
              className="absolute inset-0 bg-zinc-50 dark:bg-black"
              style={{
                clipPath:
                  "path('M0 0 H50 V64 C25 64 25 40 0 40 Z')",
              }}
            />

            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 50 64"
            >
              <path
                d="M0 39.5 C25 39.5 25 63.5 50 63.5"
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.05}
                strokeWidth={0.5}
                className="text-foreground"
              />
              <path
                d="M0 36.5 C25 36.5 25 60.5 50 60.5"
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.05}
                strokeWidth={0.5}
                className="text-foreground"
              />
            </svg>
          </div>

          <div className="relative -ml-px h-full min-w-0 flex-1">
            <div className="absolute inset-0 bg-zinc-50 dark:bg-black">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
              >
                <line
                  x1="0"
                  y1="63.5"
                  x2="100%"
                  y2="63.5"
                  stroke="currentColor"
                  strokeOpacity={0.05}
                  strokeWidth={0.5}
                  className="text-foreground"
                />
                <line
                  x1="0"
                  y1="60.5"
                  x2="100%"
                  y2="60.5"
                  stroke="currentColor"
                  strokeOpacity={0.05}
                  strokeWidth={0.5}
                  className="text-foreground"
                />
              </svg>
            </div>

            <div className="relative flex h-full w-full items-end justify-between px-4 pb-2 md:px-8">
              <nav className="mb-1 hidden shrink-0 gap-8 md:flex">
                {items.left.map((item) => (
                  <NavLink key={item.label} {...item} />
                ))}
              </nav>

              <button
                className="mb-1 p-1 text-foreground/70 transition-colors hover:text-foreground md:hidden"
                onClick={() =>
                  setIsMobileMenuOpen(!isMobileMenuOpen)
                }
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>

              <div className="mx-2 mt-1 flex shrink-0 justify-center md:mx-4">
                {props.logo || (
                  <Link
                    href="/"
                    className="group relative flex items-center justify-center"
                  >
                    <LogoIcon className="relative z-10 h-7 w-7 rotate-180 text-foreground transition-transform hover:scale-105" />
                  </Link>
                )}
              </div>

              <nav className="hidden shrink-0 items-center gap-6 md:flex">
                {items.right.map((item) => (
                  <NavLink key={item.label} {...item} />
                ))}

                <div className="flex shrink-0 items-center gap-4 border-l border-foreground/10 pl-4">
                  <ThemeToggle />

                  <Link
                    href="/login"
                    className="whitespace-nowrap text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
                  >
                    Log in
                  </Link>

                  <Link
                    href="/signup"
                    className="rounded-2xl bg-foreground px-3 py-1.5 text-sm font-medium text-background shadow-sm shadow-foreground/10 transition-colors hover:bg-foreground/90"
                  >
                    Sign up
                  </Link>
                </div>
              </nav>

              <div className="mb-1 flex items-center gap-2 md:hidden">
                <MobileThemeToggle />
              </div>
            </div>
          </div>

          <div className="relative -ml-px h-full w-[50px] shrink-0">
            <div
              className="absolute inset-0 bg-zinc-50 dark:bg-black"
              style={{
                clipPath:
                  "path('M0 0 H50 V40 C25 40 25 64 0 64 Z')",
              }}
            />

            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 50 64"
            >
              <path
                d="M0 63.5 C25 63.5 25 39.5 50 39.5"
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.05}
                strokeWidth={0.5}
                className="text-foreground"
              />
              <path
                d="M0 60.5 C25 60.5 25 36.5 50 36.5"
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.05}
                strokeWidth={0.5}
                className="text-foreground"
              />
            </svg>
          </div>
        </div>

        <div className="relative z-20 -ml-px h-10 min-w-0 flex-1 bg-zinc-50 dark:bg-black">
          <svg
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <line
              x1="0"
              y1="39.5"
              x2="100%"
              y2="39.5"
              stroke="currentColor"
              strokeOpacity={0.05}
              strokeWidth={0.5}
              className="text-foreground"
            />
            <line
              x1="0"
              y1="36.5"
              x2="100%"
              y2="36.5"
              stroke="currentColor"
              strokeOpacity={0.05}
              strokeWidth={0.5}
              className="text-foreground"
            />
          </svg>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 border-b border-foreground/5 bg-zinc-50 p-4 shadow-lg md:hidden dark:bg-black"
          >
            <nav className="flex flex-col gap-2">
              {[...items.left, ...items.right].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-foreground/5"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="h-5 w-5 opacity-70" />
                  <span className="font-medium text-foreground/90">
                    {item.label}
                  </span>
                </Link>
              ))}

              <div className="my-2 h-px bg-foreground/10" />

              <Link
                href="/login"
                className="flex items-center gap-3 rounded-lg p-3 font-medium text-foreground/90 transition-colors hover:bg-foreground/5"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Log in
              </Link>

              <Link
                href="/signup"
                className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-foreground p-3 font-medium text-background"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sign up
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
```

---

## 1.3. Botão com efeito scramble e gradiente

```tsx
// Built using Hyperiux Vault: https://vault.hyperiux.com
"use client"

import React, {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ComponentType,
  type CSSProperties,
  type MouseEventHandler,
  type PointerEvent,
} from "react"
import { ArrowRight } from "lucide-react"

const DEFAULT_BTN_TEXT = "Hover me"
const DEFAULT_HREF = "#"
const DEFAULT_HOVER_COLOR = "#ff6b00"
const DEFAULT_SCRAMBLE_DURATION = 500
const DEFAULT_STEP_MS = 30
const DEFAULT_REVEAL_STAGGER = 1
const COMPACT_LAYOUT_BREAKPOINT = 1025
const GLYPHS = "abcdefghijklmnopqrstuvwxyz0123456789"

interface GetScrambledTextOptions {
  finalText: string
  iteration: number
  maxIterations: number
  revealStagger: number
}

function getScrambledText({
  finalText,
  iteration,
  maxIterations,
  revealStagger,
}: GetScrambledTextOptions): string {
  let output = ""

  for (let index = 0; index < finalText.length; index += 1) {
    const char = finalText[index]

    if (char === " ") {
      output += char
      continue
    }

    const revealThreshold =
      (((index + 1) / finalText.length) * maxIterations) /
      revealStagger

    if (iteration >= revealThreshold) {
      output += char
      continue
    }

    output += GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
  }

  return output
}

export interface ScrambleLinkButtonOwnProps {
  btnText?: string
  href?: string
  className?: string
  textClassName?: string
  linkProps?: Partial<ComponentPropsWithoutRef<"a">>
  hoverColor?: string
  showLine?: boolean
  lineClassName?: string
  showArrow?: boolean
  icon?: ComponentType<{ className?: string }>
  iconClassName?: string
  scrambleDuration?: number
  stepMs?: number
  revealStagger?: number
  onClick?: MouseEventHandler<HTMLAnchorElement>
}

export type ScrambleLinkButtonProps =
  ScrambleLinkButtonOwnProps &
    Omit<
      ComponentPropsWithoutRef<"a">,
      "href" | "onClick" | keyof ScrambleLinkButtonOwnProps
    >

export function ScrambleLinkButton({
  btnText = DEFAULT_BTN_TEXT,
  href = DEFAULT_HREF,
  className = "",
  textClassName = "",
  linkProps = {},
  hoverColor = DEFAULT_HOVER_COLOR,
  showLine = false,
  lineClassName = "",
  showArrow = false,
  icon: Icon = ArrowRight,
  iconClassName = "",
  scrambleDuration = DEFAULT_SCRAMBLE_DURATION,
  stepMs = DEFAULT_STEP_MS,
  revealStagger = DEFAULT_REVEAL_STAGGER,
  onClick,
  ...props
}: ScrambleLinkButtonProps) {
  const scrambleRef = useRef<HTMLSpanElement | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [isCompactLayout, setIsCompactLayout] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  const activeTextStyle =
    isCompactLayout && isPressed
      ? { color: hoverColor }
      : undefined

  const activeLineStyle =
    isCompactLayout && isPressed
      ? { color: hoverColor }
      : undefined

  const innerClassName = `relative inline-block ${
    showLine
      ? `w-fit after:absolute after:left-0 after:bottom-[-4%] after:h-[1.5px] after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-[450ms] after:ease-out after:content-[''] group-hover:after:origin-left group-hover:after:scale-x-100 ${lineClassName}`
      : ""
  }`

  useEffect(() => {
    if (scrambleRef.current) {
      scrambleRef.current.textContent = btnText
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [btnText])

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      `(max-width: ${COMPACT_LAYOUT_BREAKPOINT - 1}px)`
    )

    const syncCompactLayout = (
      event: MediaQueryList | MediaQueryListEvent
    ) => {
      const matches =
        "matches" in event
          ? event.matches
          : (event as any).currentTarget.matches

      setIsCompactLayout(matches)

      if (!matches) {
        setIsPressed(false)
      }
    }

    syncCompactLayout(mediaQuery)
    mediaQuery.addEventListener("change", syncCompactLayout)

    return () => {
      mediaQuery.removeEventListener("change", syncCompactLayout)
    }
  }, [])

  const runScramble = () => {
    const element = scrambleRef.current

    if (!element || !btnText.length) {
      return
    }

    if (
      window.matchMedia?.("(prefers-reduced-motion: reduce)")
        ?.matches
    ) {
      element.textContent = btnText
      return
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    let iteration = 0
    const maxIterations = Math.max(
      1,
      Math.floor(scrambleDuration / stepMs)
    )

    const updateScramble = () => {
      element.textContent = getScrambledText({
        finalText: btnText,
        iteration,
        maxIterations,
        revealStagger,
      })

      if (iteration >= maxIterations) {
        element.textContent = btnText
        return
      }

      iteration += 1
      timeoutRef.current = setTimeout(
        updateScramble,
        stepMs
      )
    }

    updateScramble()
  }

  const onMouseEnter = () => {
    runScramble()
  }

  const handlePointerDown = (
    event: PointerEvent<HTMLAnchorElement>
  ) => {
    props.onPointerDown?.(event)

    if (!isCompactLayout || event.pointerType === "mouse") {
      return
    }

    setIsPressed(true)
    runScramble()
  }

  const handlePointerUp = (
    event: PointerEvent<HTMLAnchorElement>
  ) => {
    props.onPointerUp?.(event)
  }

  const handlePointerCancel = (
    event: PointerEvent<HTMLAnchorElement>
  ) => {
    props.onPointerCancel?.(event)
  }

  return (
    <a
      href={href}
      {...linkProps}
      {...props}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      data-pressed={isPressed ? "true" : "false"}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className={`group inline-flex cursor-pointer items-center gap-2 text-[1.1vw] text-inherit no-underline transition-colors duration-350 ease-in-out motion-reduce:transition-none hover:text-[var(--scramble-hover-color)] ${className}`}
      style={
        {
          "--scramble-hover-color": hoverColor,
        } as CSSProperties &
          Record<string, string>
      }
    >
      <span
        className={innerClassName}
        style={activeLineStyle}
      >
        <span
          className={`pointer-events-none invisible inline-block select-none whitespace-pre [font-variant-ligatures:none] ${textClassName}`}
          style={activeTextStyle}
        >
          {btnText}
        </span>

        <span
          ref={scrambleRef}
          className={`absolute inset-0 inline-block whitespace-pre text-left [font-variant-ligatures:none] ${textClassName}`}
          style={activeTextStyle}
          aria-label={btnText}
        >
          {btnText}
        </span>
      </span>

      {showArrow && Icon && (
        <span
          className={`inline-flex items-center justify-center ${iconClassName}`}
        >
          <Icon className="transition-transform duration-300 ease-in-out motion-reduce:rotate-0 motion-reduce:transition-none motion-safe:group-hover:-rotate-45 motion-safe:group-data-[pressed=true]:-rotate-45" />
        </span>
      )}
    </a>
  )
}

export default ScrambleLinkButton
```

---

## 1.4. Vídeo de fundo com overlay

### Referência

O modelo visual será baseado em:

- https://sceneai.art/landing-pages?asset=69ef0b46f15dc209f8f5c102
- Vídeo:
  https://cdn.sceneai.art/Hero%20Section%20Video/247f75dd-335a-4aaa-ba65-47df2f7b24b9.mp4

### Pesquisa recomendada

Buscar:

```text
hero video background react tailwind
```

---

## 1.5. Diretrizes visuais da Hero

### Identidade

- Empresa: **Qumica**
- Tema: escuro
- Estilo: tecnológico, sofisticado e glassmorphism
- Vídeo:
  - ocupa 100% da tela
  - 100% de opacidade
  - vídeo em alta resolução
- Overlay:
  - `bg-black/10`
  - mínimo, apenas para melhorar legibilidade

---

## 1.6. Navegação

### Estilo

- Navegação centralizada
- Formato pill
- Flutuante no topo
- Classes sugeridas:
  - `bg-black/40`
  - `backdrop-blur-xl`
  - `border-white/10`

### CTA da navegação

- Texto: **Generate**
- `bg-white/15`
- `backdrop-blur-2xl`
- Borda: `border-white/40`

---

## 1.7. Conteúdo principal

### Posicionamento

- Layout em coluna
- Centralizado horizontalmente
- Conteúdo deslocado para a parte superior
- Sugestão:
  - `pt-44`
- Totalmente responsivo para mobile

### Prova social

Estrutura:

- Texto: **Trusted by 500+ teams**
- Grupo de três avatares empilhados
- Cinco estrelas na cor laranja
- Escala:
  - `105%` do tamanho padrão

### Headline

```text
Ready to elevate your digital infrastructure?
```

- Fonte sans-serif em negrito
- Palavra **elevate** em fonte serifada e itálica

### Subheadline

```text
We build high-performance solutions to modernize operations and drive growth across your entire organization.
```

- Desktop:
  - quebrar em duas linhas
- Mobile:
  - adaptar sem ultrapassar a largura da tela

---

## 1.8. Botões de CTA

### Primary Button — Generate

- Gradiente dinâmico:
  - orange
  - purple
  - orange
- Animação:
  - mudança contínua de gradiente
  - duração:
    - `4s`
  - efeito infinito
  - `bg-[length:200%_200%]`
- Shimmer:
  - duração:
    - `3s`
  - movimento horizontal infinito
- Ícone:
  - `Sparkles`
  - biblioteca:
    - `lucide-react`

Exemplo conceitual de gradiente:

```text
from-orange-500 via-purple-600 to-orange-500
```

### Secondary Button — View Platform

- Fundo branco translúcido:
  - `bg-white/10`
- `backdrop-blur-xl`
- Borda:
  - `border-white/30`
- Ícone:
  - `Play`
  - biblioteca:
    - `lucide-react`

---

## 1.9. Footer interno da Hero

### Label

```text
INTEGRATING WITH LEADING AUTOMATION
```

- Texto em uppercase
- Letter spacing elevado
- Fonte:
  - aproximadamente `10px`
- Espaçamento superior:
  - aproximadamente `10px`

### Marquee

- Movimento contínuo
- Direção:
  - direita para esquerda
- Scroll infinito

### Integrações

- Zapier
- Make
- n8n
- UiPath
- Tray.io
- Workato

### Estilo dos logos

- Texto:
  - `white/90`
- Sombra:
  - drop shadow sutil

---

## 1.10. Animações necessárias

Implementar com CSS keyframes:

- Marquee
- Mudança de gradiente
- Efeito shimmer/luz horizontal
- Hover dos cards
- Transições responsivas

### Dependências

- React
- Tailwind CSS
- `lucide-react`
- `framer-motion`
- GSAP, quando necessário

---

# 2. Portfólio

## 2.1. Layout

- Grid de cards
- Hover interativo
- Responsividade a definir
- Sugerido:
  - três colunas em desktop
- Avaliar a adaptação junto à identidade visual já criada na Hero

---

## 2.2. Grid responsivo

Opções para discussão:

- Desktop:
  - 3 colunas
- Tablet:
  - 2 colunas
- Mobile:
  - 1 coluna

Ainda não existe uma solução visual definida para garantir que o componente se encaixe perfeitamente no restante do site.

---

## 2.3. Glow Card

```tsx
import React, {
  useEffect,
  useRef,
  type ReactNode,
} from "react"

interface GlowCardProps {
  children: ReactNode
  className?: string
  glowColor?: "blue" | "purple" | "green" | "red" | "orange"
  size?: "sm" | "md" | "lg"
  width?: string | number
  height?: string | number
  customSize?: boolean
}

const glowColorMap = {
  blue: { base: 220, spread: 200 },
  purple: { base: 280, spread: 300 },
  green: { base: 120, spread: 200 },
  red: { base: 0, spread: 200 },
  orange: { base: 30, spread: 200 },
}

const sizeMap = {
  sm: "w-48 h-64",
  md: "w-64 h-80",
  lg: "w-80 h-96",
}

const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = "",
  glowColor = "blue",
  size = "md",
  width,
  height,
  customSize = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const syncPointer = (event: PointerEvent) => {
      const { clientX: x, clientY: y } = event

      if (cardRef.current) {
        cardRef.current.style.setProperty(
          "--x",
          x.toFixed(2)
        )
        cardRef.current.style.setProperty(
          "--xp",
          (x / window.innerWidth).toFixed(2)
        )
        cardRef.current.style.setProperty(
          "--y",
          y.toFixed(2)
        )
        cardRef.current.style.setProperty(
          "--yp",
          (y / window.innerHeight).toFixed(2)
        )
      }
    }

    document.addEventListener("pointermove", syncPointer)

    return () =>
      document.removeEventListener(
        "pointermove",
        syncPointer
      )
  }, [])

  const { base, spread } = glowColorMap[glowColor]

  const getSizeClasses = () => {
    if (customSize) {
      return ""
    }

    return sizeMap[size]
  }

  const getInlineStyles = () => {
    const baseStyles: React.CSSProperties & Record<string, any> = {
      "--base": base,
      "--spread": spread,
      "--radius": "14",
      "--border": "3",
      "--backdrop": "hsl(0 0% 60% / 0.12)",
      "--backup-border": "var(--backdrop)",
      "--size": "200",
      "--outer": "1",
      "--border-size": "calc(var(--border, 2) * 1px)",
      "--spotlight-size":
        "calc(var(--size, 150) * 1px)",
      "--hue":
        "calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))",

      backgroundImage: `radial-gradient(
        var(--spotlight-size) var(--spotlight-size) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(
          var(--hue, 210)
          calc(var(--saturation, 100) * 1%)
          calc(var(--lightness, 70) * 1%)
          / var(--bg-spot-opacity, 0.1)
        ),
        transparent
      )`,
      backgroundColor: "var(--backdrop, transparent)",
      backgroundSize:
        "calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))",
      backgroundPosition: "50% 50%",
      backgroundAttachment: "fixed",
      border:
        "var(--border-size) solid var(--backup-border)",
      position: "relative",
      touchAction: "none",
    }

    if (width !== undefined) {
      baseStyles.width =
        typeof width === "number"
          ? `${width}px`
          : width
    }

    if (height !== undefined) {
      baseStyles.height =
        typeof height === "number"
          ? `${height}px`
          : height
    }

    return baseStyles
  }

  const beforeAfterStyles = `
    [data-glow]::before,
    [data-glow]::after {
      pointer-events: none;
      content: "";
      position: absolute;
      inset: calc(var(--border-size) * -1);
      border: var(--border-size) solid transparent;
      border-radius: calc(var(--radius) * 1px);
      background-attachment: fixed;
      background-size:
        calc(100% + (2 * var(--border-size)))
        calc(100% + (2 * var(--border-size)));
      background-repeat: no-repeat;
      background-position: 50% 50%;
      mask:
        linear-gradient(transparent, transparent),
        linear-gradient(white, white);
      mask-clip: padding-box, border-box;
      mask-composite: intersect;
    }

    [data-glow]::before {
      background-image: radial-gradient(
        calc(var(--spotlight-size) * 0.75)
        calc(var(--spotlight-size) * 0.75) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(
          var(--hue, 210)
          calc(var(--saturation, 100) * 1%)
          calc(var(--lightness, 50) * 1%)
          / var(--border-spot-opacity, 1)
        ),
        transparent 100%
      );
      filter: brightness(2);
    }

    [data-glow]::after {
      background-image: radial-gradient(
        calc(var(--spotlight-size) * 0.5)
        calc(var(--spotlight-size) * 0.5) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(0 100% 100% / var(--border-light-opacity, 1)),
        transparent 100%
      );
    }

    [data-glow] [data-glow] {
      position: absolute;
      inset: 0;
      will-change: filter;
      opacity: var(--outer, 1);
      border-radius: calc(var(--radius) * 1px);
      border-width: calc(var(--border-size) * 20);
      filter: blur(calc(var(--border-size) * 10));
      background: none;
      pointer-events: none;
      border: none;
    }

    [data-glow] > [data-glow]::before {
      inset: -10px;
      border-width: 10px;
    }
  `

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: beforeAfterStyles,
        }}
      />

      <div
        ref={cardRef}
        data-glow
        style={getInlineStyles()}
        className={`
          ${getSizeClasses()}
          ${!customSize ? "aspect-[3/4]" : ""}
          relative
          grid
          grid-rows-[1fr_auto]
          gap-4
          rounded-2xl
          p-4
          shadow-[0_1rem_2rem_-1rem_black]
          backdrop-blur-[5px]
          ${className}
        `}
      >
        <div ref={innerRef} data-glow />
        {children}
      </div>
    </>
  )
}

export { GlowCard }
```

---

## 2.4. Efeito de imagem no hover

- Nenhum efeito visual foi definido ainda
- Buscar uma solução mais adequada
- Evitar adicionar uma sobreposição visual que prejudique o layout atual

---

# 3. Linha do Tempo

## 3.1. Dependências e pré-requisitos

O componente deve ser compatível com:

- Shadcn project structure
- React `^19`
- Tailwind CSS `^4`
- TypeScript `^5`

Caso o projeto não possua essa estrutura, será necessário configurar:

- projeto Next.js
- Tailwind CSS v4
- TypeScript
- componentes da Shadcn/UI

### Comandos de exemplo

```bash
npx shadcn@latest init
npx shadcn@latest add badge
npx shadcn@latest add accordion
npm install lucide-react
```

---

## 3.2. Página da linha do tempo

### Caminho

```text
app/timeline-component-05/page.tsx
```

```tsx
import ChangelogContent from "@/components/shadcn-studio/blocks/timeline-component-05/timeline-component-05"
import type { Release } from "@/components/shadcn-studio/blocks/timeline-component-05/timeline-component-05"

import V1_3_0_Content from "@/components/shadcn-studio/blocks/timeline-component-05/content/v1-3-0"
import V1_2_0_Content from "@/components/shadcn-studio/blocks/timeline-component-05/content/v1-2-0"
import V1_1_0_Content from "@/components/shadcn-studio/blocks/timeline-component-05/content/v1-1-0"

export const releases: Release[] = [
  {
    version: "v 1.3.0",
    date: "November 7, 2025",
    content: <V1_3_0_Content />,
  },
  {
    version: "v 1.2.0",
    date: "March 22, 2025",
    content: <V1_2_0_Content />,
  },
  {
    version: "v 1.1.0",
    date: "January 15, 2025",
    content: <V1_1_0_Content />,
  },
]

const ChangelogComponentPage = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="mx-auto max-w-4xl px-4 py-10 md:px-8 md:py-16">
        <div className="flex flex-col items-start">
          <ChangelogContent releases={releases} />
        </div>
      </div>
    </div>
  )
}

export default ChangelogComponentPage
```

---

## 3.3. Componente principal da Timeline

### Caminho

```text
components/shadcn-studio/blocks/timeline-component-05/timeline-component-05.tsx
```

```tsx
import type { ReactNode } from "react"

import { Badge } from "@/components/ui/badge"

export interface Release {
  version: string
  date: string
  content: ReactNode
}

interface ChangelogContentProps {
  releases: Release[]
}

const ChangelogContent = ({
  releases,
}: ChangelogContentProps) => {
  return (
    <>
      <div className="mb-8 space-y-4 text-center md:mb-10 lg:mb-18">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl lg:text-4xl">
          Changelog Origin Update
        </h2>

        <p className="text-muted-foreground text-xl">
          Discover what’s been added, changed, fixed,
          improved, and updated in this release.
        </p>
      </div>

      {releases.map((release, index) => (
        <div
          key={release.version}
          id={String(index + 1)}
          className="relative flex scroll-mt-18 justify-end gap-2"
        >
          <div className="sticky top-24 flex w-36 flex-col items-end gap-2 self-start pb-4 max-md:hidden">
            <Badge className="flex size-6 w-auto justify-end rounded-sm text-sm font-medium">
              {release.version}
            </Badge>

            <div className="text-muted-foreground text-right text-sm font-medium">
              {release.date}
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="sticky top-24 mb-11 flex size-6 items-center justify-center max-sm:top-5">
              <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full bg-primary/20">
                <span className="size-3 rounded-full bg-primary" />
              </span>
            </div>

            <span className="-mt-13.5 w-px flex-1 border" />
          </div>

          <div className="flex flex-1 flex-col gap-4 pb-11 pl-3 md:pl-6 lg:pl-9">
            <div className="flex flex-col gap-2 md:hidden">
              <Badge className="flex rounded-sm font-medium">
                {release.version}
              </Badge>

              <div className="font-medium">
                {release.date}
              </div>
            </div>

            {release.content}
          </div>
        </div>
      ))}
    </>
  )
}

export default ChangelogContent
```

---

## 3.4. Conteúdo da versão 1.1.0

### Caminho

```text
components/shadcn-studio/blocks/timeline-component-05/content/v1-1-0.tsx
```

```tsx
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const V1_1_0_Content = () => {
  return (
    <div>
      <div className="space-y-4">
        <div className="space-y-3">
          <h3 className="text-xl font-semibold">
            Design Tokens 2.0 Global Theme Rebuild
          </h3>

          <p className="text-muted-foreground text-sm">
            We&apos;ve completely redesigned the theme system for
            Design Tokens 2.0. Tokens are now hierarchical,
            semantic, and fully type-safe — built for scaling
            design systems.
          </p>
        </div>

        <img
          src="https://cdn.shadcnstudio.com/ss-assets/blocks/marketing/timeline/image-03.png"
          alt="Component Sync Demo"
          className="rounded-[10px] border"
        />

        <p className="text-muted-foreground text-sm">
          Design Tokens 2.0 introduces a complete overhaul of
          how themes are managed within shadcnstudio. With this
          update, design tokens are now hierarchical and
          semantic, offering greater flexibility and scalability
          for your design system.
        </p>

        <p className="text-muted-foreground text-sm">
          The new system supports automatic dark/light theme
          pairing, making it easier than ever to maintain
          consistent visuals across all environments. Tokens
          for colors, spacing, typography, and more are now
          fully type-safe and easily customizable, ensuring
          that your design system can grow alongside your
          projects.
        </p>

        <Accordion
          multiple
          className="-mt-4 mb-0 w-full border-none"
          defaultValue={["item-1"]}
        >
          <AccordionItem
            value="item-1"
            className="bg-transparent"
          >
            <AccordionTrigger className="px-0 hover:no-underline [&>svg]:size-6!">
              <Badge className="h-6 rounded-sm border-none bg-green-600/10 text-green-600 focus-visible:ring-green-600/20 focus-visible:outline-none dark:bg-green-400/10 dark:text-green-400 dark:focus-visible:ring-green-400/20">
                New
              </Badge>
            </AccordionTrigger>

            <AccordionContent className="text-muted-foreground">
              <ul className="list-inside list-disc space-y-3 text-sm text-muted-foreground">
                <li>
                  Complete token overhaul unified color, spacing
                  &amp; typography system.
                </li>
                <li>
                  Preset Themes instantly apply predefined
                  light/dark palettes.
                </li>
                <li>
                  Global token inspector view &amp; edit all
                  tokens in one place.
                </li>
                <li>
                  Preview share links generate temporary links
                  to share progress with your team.
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="item-2"
            className="bg-transparent"
          >
            <AccordionTrigger className="px-0 hover:no-underline [&>svg]:size-6!">
              <Badge className="h-6 rounded-sm border-none bg-sky-600/10 text-sky-600 focus-visible:ring-sky-600/20 focus-visible:outline-none dark:bg-sky-400/10 dark:text-sky-400 dark:focus-visible:ring-sky-400/20">
                Updates
              </Badge>
            </AccordionTrigger>

            <AccordionContent className="text-muted-foreground">
              <ul className="list-inside list-disc space-y-3 text-sm text-muted-foreground">
                <li>
                  Smarter token fallback logic for consistent
                  theming across components.
                </li>
                <li>
                  Improved OKLCH color handling for better
                  contrast &amp; accessibility.
                </li>
                <li>
                  Faster token rendering in the design preview
                  (25% boost).
                </li>
                <li>
                  Better error handling during build failures
                  with clearer actions.
                </li>
                <li>
                  Updated environment variable manager for easier
                  key/value edits.
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="item-3"
            className="bg-transparent"
          >
            <AccordionTrigger className="px-0 hover:no-underline [&>svg]:size-6!">
              <Badge className="h-6 rounded-sm border-none bg-amber-600/10 text-amber-600 focus-visible:ring-amber-600/20 focus-visible:outline-none dark:bg-orange-400/10 dark:text-orange-400 dark:focus-visible:ring-orange-400/20">
                Bug Fixes
              </Badge>
            </AccordionTrigger>

            <AccordionContent className="text-muted-foreground">
              <ul className="list-inside list-disc space-y-3 text-sm text-muted-foreground">
                <li>
                  Fixed broken references causing inconsistent
                  button colors.
                </li>
                <li>
                  Corrected spacing token mismatch in forms and
                  modals.
                </li>
                <li>
                  Resolved theme switching lag in large projects.
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}

export default V1_1_0_Content
```

---

## 3.5. Conteúdo da versão 1.2.0

### Caminho

```text
components/shadcn-studio/blocks/timeline-component-05/content/v1-2-0.tsx
```

```tsx
import { Badge } from "@/components/ui/badge"
import { CopyCode } from "@/components/ui/copy-code"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const V1_2_0_Content = () => {
  const codeExample = `// Example of updated API usage
const agent = new AIAgent({
  model: "Shadcn/studio",
  reasoning: "enhanced",
  multiModal: true,
});`

  return (
    <div>
      <div className="space-y-4">
        <div className="space-y-3">
          <h3 className="text-xl font-semibold">
            Studio Dashboard Live Preview &amp; Deployment
          </h3>

          <p className="text-muted-foreground text-sm">
            The new Studio Dashboard brings together everything
            you need to preview, test, and deploy your component
            library right from your browser.
          </p>
        </div>

        <ul className="ml-2 list-inside list-disc space-y-3 text-sm text-muted-foreground">
          <li>Preview components in any framework (Next.js, Remix, Vite)</li>
          <li>One-click deploy to Vercel</li>
          <li>Real-time preview links for teams</li>
        </ul>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5 rounded-[6px] bg-amber-600/10 px-3 py-1 dark:bg-amber-400/10">
            <img
              src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/vite-logo.png"
              alt="Vite"
              className="h-4.5"
            />
            <span className="text-xs font-medium">Vite</span>
          </div>

          <div className="flex items-center gap-1.5 rounded-[6px] bg-sky-600/10 px-3 py-1 dark:bg-sky-400/10">
            <img
              src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/react-logo.png"
              alt="React"
              className="h-4.5"
            />
            <span className="text-xs font-medium">React</span>
          </div>

          <div className="flex items-center gap-1.5 rounded-[6px] bg-destructive/10 px-3 py-1">
            <img
              src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/astro-icon.png"
              alt="Astro"
              className="h-4.5 dark:hidden"
            />
            <img
              src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/astro-icon-dark.png"
              alt="Astro"
              className="hidden h-4.5 dark:block"
            />
            <span className="text-xs font-medium">Astro</span>
          </div>
        </div>

        <CopyCode code={codeExample} />

        <p className="text-muted-foreground text-sm">
          The Studio Dashboard is a powerful tool within
          shadcnstudio that streamlines the process of designing,
          previewing, and deploying your component library. It
          allows you to instantly preview components in different
          frameworks (like Next.js, Remix, and Vite) directly
          from the dashboard.
        </p>

        <Accordion
          multiple
          className="-mt-4 mb-0 w-full border-none"
          defaultValue={["item-1"]}
        >
          <AccordionItem
            value="item-1"
            className="bg-transparent"
          >
            <AccordionTrigger className="px-0 hover:no-underline [&>svg]:size-6!">
              <Badge className="h-6 rounded-sm border-none bg-green-600/10 text-green-600 focus-visible:ring-green-600/20 focus-visible:outline-none dark:bg-green-400/10 dark:text-green-400 dark:focus-visible:ring-green-400/20">
                New
              </Badge>
            </AccordionTrigger>

            <AccordionContent className="text-muted-foreground">
              <ul className="list-inside list-disc space-y-3 text-sm text-muted-foreground">
                <li>
                  Live Preview mode instantly test UI changes
                  inside the dashboard.
                </li>
                <li>
                  One-click Deployment push updates to production
                  without leaving Studio.
                </li>
                <li>
                  Multi-environment support manage dev, staging,
                  and production easily.
                </li>
                <li>
                  New semantic tokens cleaner mapping for UI states
                  (hover, active, focus).
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="item-2"
            className="bg-transparent"
          >
            <AccordionTrigger className="px-0 hover:no-underline [&>svg]:size-6!">
              <Badge className="h-6 rounded-sm border-none bg-sky-600/10 text-sky-600 focus-visible:ring-sky-600/20 focus-visible:outline-none dark:bg-sky-400/10 dark:text-sky-400 dark:focus-visible:ring-sky-400/20">
                Updates
              </Badge>
            </AccordionTrigger>

            <AccordionContent className="text-muted-foreground">
              <ul className="list-inside list-disc space-y-3 text-sm text-muted-foreground">
                <li>
                  Improved preview performance for heavy UI blocks
                  (+40% faster).
                </li>
                <li>
                  Smarter auto-refresh reloads only the updated
                  section, not the full screen.
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="item-3"
            className="bg-transparent"
          >
            <AccordionTrigger className="px-0 hover:no-underline [&>svg]:size-6!">
              <Badge className="h-6 rounded-sm border-none bg-amber-600/10 text-amber-600 focus-visible:ring-amber-600/20 focus-visible:outline-none dark:bg-orange-400/10 dark:text-orange-400 dark:focus-visible:ring-orange-400/20">
                Bug Fixes
              </Badge>
            </AccordionTrigger>

            <AccordionContent className="text-muted-foreground">
              <ul className="list-inside list-disc space-y-3 text-sm text-muted-foreground">
                <li>Fixed deployment logs not showing real-time events.</li>
                <li>
                  Corrected spacing token mismatch in forms,
                  modals, and bento blocks.
                </li>
                <li>
                  Fixed incorrect color export in some frameworks
                  (React / Vue).
                </li>
                <li>
                  Resolved UI flicker when switching between
                  preview modes.
                </li>
                <li>
                  Corrected environment variables not syncing in
                  some workspaces.
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}

export default V1_2_0_Content
```

---

## 3.6. Conteúdo da versão 1.3.0

### Caminho

```text
components/shadcn-studio/blocks/timeline-component-05/content/v1-3-0.tsx
```

```tsx
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const V1_3_0_Content = () => {
  return (
    <div>
      <div className="space-y-4">
        <div className="space-y-3">
          <h3 className="text-xl font-semibold">
            Component Sync Unified Library Management (Beta)
          </h3>

          <p className="text-muted-foreground text-sm">
            We&apos;re launching Component Sync, a new way to
            manage, version, and update all your shadcn components
            across projects with a single click.
          </p>
        </div>

        <div className="space-y-3">
          <p className="font-medium">Now you can:</p>

          <ul className="ml-2 list-inside list-disc space-y-3 text-sm text-muted-foreground">
            <li>Sync shared components instantly between multiple apps.</li>
            <li>Track version diffs and apply updates selectively.</li>
            <li>Automatically resolve dependency conflicts.</li>
          </ul>
        </div>

        <img
          src="https://cdn.shadcnstudio.com/ss-assets/blocks/marketing/timeline/image-04.png"
          alt="Component Sync Demo"
          className="rounded-[10px]"
        />

        <Accordion
          multiple
          className="-mt-4 mb-0 w-full border-none"
          defaultValue={["item-1"]}
        >
          <AccordionItem
            value="item-1"
            className="bg-transparent"
          >
            <AccordionTrigger className="px-0 hover:no-underline [&>svg]:size-6!">
              <Badge className="h-6 rounded-sm border-none bg-green-600/10 text-green-600 focus-visible:ring-green-600/20 focus-visible:outline-none dark:bg-green-400/10 dark:text-green-400 dark:focus-visible:ring-green-400/20">
                New
              </Badge>
            </AccordionTrigger>

            <AccordionContent className="text-muted-foreground">
              <ul className="list-inside list-disc space-y-3 text-sm text-muted-foreground">
                <li>“Sync All” button for project-wide updates.</li>
                <li>Component diff viewer with inline changelog.</li>
                <li>
                  Scoped sync choose which namespaces or folders
                  to update.
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="item-2"
            className="bg-transparent"
          >
            <AccordionTrigger className="px-0 hover:no-underline [&>svg]:size-6!">
              <Badge className="h-6 rounded-sm border-none bg-sky-600/10 text-sky-600 focus-visible:ring-sky-600/20 focus-visible:outline-none dark:bg-sky-400/10 dark:text-sky-400 dark:focus-visible:ring-sky-400/20">
                Updates
              </Badge>
            </AccordionTrigger>

            <AccordionContent className="text-muted-foreground">
              <ul className="list-inside list-disc space-y-3 text-sm text-muted-foreground">
                <li>Faster load times in component explorer (-30%).</li>
                <li>Auto-preview for dark/light theme variants.</li>
                <li>
                  TypeScript types now update automatically when
                  syncing.
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="item-3"
            className="bg-transparent"
          >
            <AccordionTrigger className="px-0 hover:no-underline [&>svg]:size-6!">
              <Badge className="h-6 rounded-sm border-none bg-amber-600/10 text-amber-600 focus-visible:ring-amber-600/20 focus-visible:outline-none dark:bg-orange-400/10 dark:text-orange-400 dark:focus-visible:ring-orange-400/20">
                Bug Fixes
              </Badge>
            </AccordionTrigger>

            <AccordionContent className="text-muted-foreground">
              <ul className="list-inside list-disc space-y-3 text-sm text-muted-foreground">
                <li>
                  Fixed sync conflicts with large component
                  libraries.
                </li>
                <li>Resolved memory leak in diff viewer.</li>
                <li>
                  Fixed incorrect version detection for nested
                  components.
                </li>
              </ul>

              <div className="mt-4 flex flex-wrap items-center gap-4">
                <div className="rounded-sm bg-primary/10 px-3 py-1 text-xs leading-4.5 font-medium text-destructive">
                  /v1/components/sync
                </div>

                <div className="rounded-sm bg-primary/10 px-3 py-1 text-xs leading-4.5 font-medium text-destructive">
                  /v1/components/pull
                </div>

                <div className="rounded-sm bg-primary/10 px-3 py-1 text-xs leading-4.5 font-medium text-destructive">
                  --interactive
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}

export default V1_3_0_Content
```

---

## 3.7. Componente CopyCode

### Caminho

```text
components/ui/copy-code.tsx
```

```tsx
"use client"

import { useState } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

type CopyCodeProps = {
  code: string
  language?: string
}

function CopyCode({
  code = "javascript",
}: CopyCodeProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      if (
        navigator.clipboard &&
        window.isSecureContext
      ) {
        await navigator.clipboard.writeText(code)
        setCopied(true)

        setTimeout(() => {
          setCopied(false)
        }, 1500)
      } else {
        const textArea =
          document.createElement("textarea")

        textArea.value = code
        textArea.style.position = "absolute"
        textArea.style.left = "-999999px"

        document.body.prepend(textArea)
        textArea.select()

        document.execCommand("copy")
        textArea.remove()

        setCopied(true)

        setTimeout(() => {
          setCopied(false)
        }, 1500)
      }
    } catch (error) {
      console.error("Failed to copy", error)
      alert("Failed to copy code to clipboard")
    }
  }

  const highlightCode = (code: string) => {
    let result = code

    result = result.replace(
      /"([^"]*)"/g,
      '<span class="text-blue-600 dark:text-blue-400">"$1"</span>'
    )

    result = result.replace(
      /\b(agent)\b/g,
      '<span class="text-blue-600 dark:text-blue-400">$1</span>'
    )

    result = result.replace(
      /\b(const|let|var|new|false)\b/g,
      '<span class="text-red-600 dark:text-red-400">$1</span>'
    )

    result = result.replace(
      /\b(AIAgent|true)\b/g,
      '<span class="text-green-600 dark:text-green-400">$1</span>'
    )

    result = result.replace(
      /\/\/ ([^\n]*)/g,
      '<span class="text-gray-500 dark:text-gray-400">// $1</span>'
    )

    return result
  }

  return (
    <div
      className="relative rounded-[14px] bg-muted p-2.5"
      style={{
        fontFamily: "'Fira Code', monospace",
      }}
    >
      <div className="rounded-[10px] bg-white px-3.5 py-2.5 text-xs dark:bg-black">
        <pre className="overflow-x-auto">
          <code
            dangerouslySetInnerHTML={{
              __html: highlightCode(code),
            }}
          />
        </pre>

        <button
          onClick={handleCopy}
          className="absolute inset-e-0 bottom-0 rounded-md bg-muted p-1.5 transition-colors"
          aria-label={
            copied ? "Copied" : "Copy code"
          }
        >
          {copied ? (
            <CheckIcon className="size-3" />
          ) : (
            <CopyIcon className="size-3" />
          )}
        </button>
      </div>
    </div>
  )
}

export { CopyCode }
```

---

## 3.8. Requisitos de implementação

- Verificar a estrutura existente
- Determinar o caminho padrão de componentes
- Manter os arquivos nas rotas especificadas
- Ajustar importações conforme `components.json`
- Instalar:
  - dependências
  - devDependencies
  - componentes Shadcn necessários
- Adicionar apenas os estilos necessários ao `globals.css`
- Garantir que o componente esteja funcional
- Usar Tailwind CSS no lugar de estilos paralelos, sempre que possível
- Não remover nenhum recurso do componente fornecido

---

# 4. Serviços

## 4.1. Conceito

- Cards de serviço
- Ícone
- Título
- Descrição curta
- Lista horizontal ou vertical conforme a resolução
- Efeito de hover
- Troca das imagens ao passar o mouse

---

## 4.2. Componente de hover animado

```tsx
"use client"

import * as React from "react"
import {
  HTMLMotionProps,
  MotionConfig,
  motion,
} from "motion/react"
import { cn } from "@/lib/utils"

interface TextStaggerHoverProps {
  text: string
  index: number
}

interface HoverSliderImageProps {
  index: number
  imageUrl: string
}

interface HoverSliderContextValue {
  activeSlide: number
  changeSlide: (index: number) => void
}

function splitText(text: string) {
  const words = text
    .split(" ")
    .map((word) => word.concat(" "))

  const characters = words
    .map((word) => word.split(""))
    .flat(1)

  return {
    words,
    characters,
  }
}

const HoverSliderContext =
  React.createContext<
    HoverSliderContextValue | undefined
  >(undefined)

function useHoverSliderContext() {
  const context = React.useContext(
    HoverSliderContext
  )

  if (context === undefined) {
    throw new Error(
      "useHoverSliderContext must be used within a HoverSliderProvider"
    )
  }

  return context
}

export const HoverSlider =
  React.forwardRef<
    HTMLElement,
    React.HTMLAttributes<HTMLElement>
  >(({ children, className, ...props }, ref) => {
    const [activeSlide, setActiveSlide] =
      React.useState<number>(0)

    const changeSlide = React.useCallback(
      (index: number) => setActiveSlide(index),
      []
    )

    return (
      <HoverSliderContext.Provider
        value={{
          activeSlide,
          changeSlide,
        }}
      >
        <div
          ref={ref as React.Ref<HTMLDivElement>}
          className={className}
          {...props}
        >
          {children}
        </div>
      </HoverSliderContext.Provider>
    )
  })

HoverSlider.displayName = "HoverSlider"

export const TextStaggerHover =
  React.forwardRef<
    HTMLElement,
    React.HTMLAttributes<HTMLElement> &
      TextStaggerHoverProps
  >(
    (
      {
        text,
        index,
        children,
        className,
        ...props
      },
      ref
    ) => {
      const {
        activeSlide,
        changeSlide,
      } = useHoverSliderContext()

      const { characters } = splitText(text)
      const isActive = activeSlide === index

      const handleMouse = () => {
        changeSlide(index)
      }

      return (
        <span
          ref={ref}
          className={cn(
            "relative inline-block origin-bottom overflow-hidden",
            className
          )}
          onMouseEnter={handleMouse}
          {...props}
        >
          {characters.map((char, charIndex) => (
            <span
              key={`${char}-${charIndex}`}
              className="relative inline-block overflow-hidden"
            >
              <MotionConfig
                transition={{
                  delay: charIndex * 0.025,
                  duration: 0.3,
                  ease: [
                    0.25,
                    0.46,
                    0.45,
                    0.94,
                  ],
                }}
              >
                <motion.span
                  className="inline-block opacity-20"
                  initial={{ y: "0%" }}
                  animate={
                    isActive
                      ? { y: "-110%" }
                      : { y: "0%" }
                  }
                >
                  {char}
                  {char === " " &&
                    charIndex <
                      characters.length - 1 && (
                      <>&nbsp;</>
                    )}
                </motion.span>

                <motion.span
                  className="absolute left-0 top-0 inline-block opacity-100"
                  initial={{ y: "110%" }}
                  animate={
                    isActive
                      ? { y: "0%" }
                      : { y: "110%" }
                  }
                >
                  {char}
                  {char === " " &&
                    charIndex <
                      characters.length - 1 && (
                      <>&nbsp;</>
                    )}
                </motion.span>
              </MotionConfig>
            </span>
          ))}
        </span>
      )
    }
  )

TextStaggerHover.displayName =
  "TextStaggerHover"

export const clipPathVariants = {
  visible: {
    clipPath:
      "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
  },
  hidden: {
    clipPath:
      "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0px)",
  },
}

export const HoverSliderImageWrap =
  React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
  >(({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "grid overflow-hidden [&>*]:col-start-1 [&>*]:col-end-1 [&>*]:row-start-1 [&>*]:row-end-1 [&>*]:size-full",
          className
        )}
        {...props}
      />
    )
  })

HoverSliderImageWrap.displayName =
  "HoverSliderImageWrap"

export const HoverSliderImage =
  React.forwardRef<
    HTMLImageElement,
    HTMLMotionProps<"img"> &
      HoverSliderImageProps
  >(
    (
      {
        index,
        imageUrl,
        children,
        className,
        ...props
      },
      ref
    ) => {
      const { activeSlide } =
        useHoverSliderContext()

      return (
        <motion.img
          className={cn(
            "inline-block align-middle",
            className
          )}
          transition={{
            ease: [0.33, 1, 0.68, 1],
            duration: 0.8,
          }}
          variants={clipPathVariants}
          animate={
            activeSlide === index
              ? "visible"
              : "hidden"
          }
          ref={ref}
          {...props}
        />
      )
    }
  )

HoverSliderImage.displayName =
  "HoverSliderImage"
```

---

## 4.3. Demonstração dos serviços

```tsx
import {
  HoverSlider,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover,
} from "@/components/blocks/animated-slideshow"

const SLIDES = [
  {
    id: "slide-1",
    title: "frontend dev",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/8c/8c0f960426250d158fbd13dcb4c244268f0847b8b3f2ae7788a62b9bcf6b7b02.jpg",
  },
  {
    id: "slide-2",
    title: "backend dev",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/93/9309cec6a1caedbe56f26432bc56830785f7f06089f66190cfebcbe65e92789b.jpg",
  },
  {
    id: "slide-6",
    title: "UI UX design",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/e5/e53e3c7473052546682df15ee99f20ccf6b5413039fc6cafa1b23717237091d0.jpg",
  },
  {
    id: "slide-3",
    title: "video editing",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/48/4875e9daf51a4045c9f1e1f3e58885d32b7f28e04a5c1471c86c135f0b1c8cd2.jpg",
  },
  {
    id: "slide-4",
    title: "SEO optimization",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/64/64d1fa5c32ed1dc0c2ee577155618270fdff26e47f63c2fb4bc68c127d66d669.jpg",
  },
]

export function HoverSliderDemo() {
  return (
    <HoverSlider className="min-h-svh place-content-center bg-[#faf9f5] p-6 text-[#3d3929] md:px-12">
      <h3 className="mb-6 text-xs font-medium capitalize tracking-wide text-[#c96442]">
        / our services
      </h3>

      <div className="flex flex-wrap items-center justify-evenly gap-6 md:gap-12">
        <div className="flex flex-col space-y-2 md:space-y-4">
          {SLIDES.map((slide, index) => (
            <TextStaggerHover
              key={slide.title}
              index={index}
              className="cursor-pointer text-4xl font-bold uppercase tracking-tighter"
              text={slide.title}
            />
          ))}
        </div>

        <HoverSliderImageWrap>
          {SLIDES.map((slide, index) => (
            <div key={slide.id}>
              <HoverSliderImage
                index={index}
                imageUrl={slide.imageUrl}
                src={slide.imageUrl}
                alt={slide.title}
                className="size-full max-h-96 object-cover"
                loading="eager"
                decoding="async"
              />
            </div>
          ))}
        </HoverSliderImageWrap>
      </div>
    </HoverSlider>
  )
}
```

---

## 4.4. Responsividade

- Avaliar se o layout se adequará às três colunas do Portfólio
- Possíveis layouts:
  - Desktop:
    - lista à esquerda
    - imagem à direita
  - Tablet:
    - empilhamento
  - Mobile:
    - uma lista com imagem menor ou escondida
- A solução final deve ser definida após a implementação da estrutura base

---

## 4.5. Tecnologias relacionadas

- `motion/react`
- `lucide-react`
- Tailwind CSS
- GSAP, se necessário
- ScrollTrigger, quando houver animação ligada ao scroll

```tsx
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)
```
## 4.6. Contexto sugerido para cada card:

- Google Meu Negócio: "Seu negócio aparece quando alguém busca o que você vende perto daqui. Sem anúncio, sem custo por clique."
- Site: "Uma página que trabalha por você enquanto você dorme. Domínio, hospedagem e integração inclusos no primeiro ano."
- Tráfego pago: "Campanhas no Google ou Instagram gerenciadas do início ao fim. Você define a verba, eu entrego o resultado."

CTA único embaixo dos três cards: "Qual desses faz sentido para o seu negócio? Me chama no WhatsApp."

## 4.7. GTM e GA4 como serviço — contexto estratégico
Sugestão de texto para o site:

"Você sabe quantas pessoas entraram no seu site essa semana? Quantas clicaram no seu número? De onde elas vieram?
Se a resposta for 'não', seu site está funcionando no escuro.
Instalo o Google Analytics e o Tag Manager no seu site — seja ele feito por mim ou por qualquer outra pessoa. Você passa a saber o que funciona, o que não funciona e onde está perdendo cliente."

---

# 5. Sobre a BMS

## 5.1. Seção About

- Componente:
  - Duotone Team Roster
- Layout:
  - headline grande
  - apresentação lateral
  - cartões de membros em colunas
- Estilo:
  - tritone
  - duotone
  - cores em campo visual
  - efeito de hover
- Estilo visual:
  - retrôs
  - editorial
  - industrial
  - futurista

---

## 5.2. Tipos principais

```tsx
export type RosterPreset =
  | "ember"
  | "cobalt"
  | "moss"
  | "mono"

export type RosterPalette = {
  ground: string
  deep: string
  hot: string
  glow: string
  ink: string
  shadow: string
  highlight: string
  mid?: string
}

export type TeamMember = {
  name: string
  role: string
  craft?: string
  bio?: string
  photo?: string
  focus?: string
  href?: string
  linkLabel?: string
  exposure?: number
}

export type OpenRole = {
  title: string
  href: string
  craft?: string
  note?: string
  mark?: string
  linkLabel?: string
}

export type RosterLabels = {
  pause: string
  play: string
  team: string
  openRole: string
  hiring: string
  roleLink: string
  memberLink: string
}

export type RosterLink = {
  label: string
  href: string
}

export type DuotoneTeamRosterProps = {
  members?: TeamMember[]
  openRoles?: OpenRole[]
  eyebrow?: string
  title?: string
  intro?: string
  cta?: RosterLink | null
  secondaryCta?: RosterLink | null
  preset?: RosterPreset
  palette?: RosterPaletteInput
  columns?: number
  driftSeconds?: number
  drift?: boolean
  height?: string
  fontFamily?: string
  stretch?: number
  uppercase?: boolean
  grain?: boolean
  labels?: RosterLabelsInput
  className?: string
  onMemberSelect?: (
    member: TeamMember
  ) => void
  clickFollowsLink?: boolean
}
```

---

## 5.3. Paletas disponíveis

```tsx
export const PRESETS = {
  ember: {
    ground: "#170403",
    deep: "#4f0d06",
    hot: "#ee7a1c",
    glow: "#ffb54a",
    ink: "#fff0c8",
    shadow: "#260604",
    highlight: "#ffe2ad",
  },
  cobalt: {
    ground: "#03061f",
    deep: "#0d1c6e",
    hot: "#2e57f5",
    glow: "#86a6ff",
    ink: "#eef1ff",
    shadow: "#050b33",
    highlight: "#d9e3ff",
  },
  moss: {
    ground: "#061008",
    deep: "#163519",
    hot: "#5d8a35",
    glow: "#c3d66e",
    ink: "#f3f6dd",
    shadow: "#08170b",
    highlight: "#eef3c4",
  },
  mono: {
    ground: "#090909",
    deep: "#262626",
    hot: "#8c8c8c",
    glow: "#e0e0e0",
    ink: "#fafafa",
    shadow: "#0d0d0d",
    highlight: "#f4f4f4",
  },
}
```

---

## 5.4. Estrutura visual

- Acessibilidade:
  - ARIA
  - navegação por teclado
  - suporte a focus
- Animações:
  - reduced motion
  - drift vertical
  - drift horizontal em mobile
- Comportamento:
  - pausável
  - responsivo
  - cartões expansíveis
- Conteúdo:
  - nome
  - cargo
  - especialidade
  - mini bio
  - foto ou monograma
  - link opcional

---

## 5.5. Implementação

### Caminho sugerido

```text
components/ui/duotone-team-roster.tsx
```

### Dependências

- React
- Tailwind CSS
- TypeScript
- `lucide-react`
- opcional:
  - Framer Motion

### Estrutura necessária

- `/components/ui`
- projeto compatível com Shadcn
- configuração de aliases no `tsconfig.json`
- Tailwind configurado

### Assets

- Usar imagens do Unsplash
- Garantir que todas as fotos estejam disponíveis
- Usar imagens proporcionais
- Definir fallback em caso de erro
- Implementar monograma como alternativa

### Boas práticas

- Validar que todas as imagens existem
- Usar `loading="lazy"`
- Evitar layout shift
- Garantir suporte a teclado
- Garantir contraste entre texto e fundo
- Respeitar `prefers-reduced-motion`

---

## 5.6. Componente de demonstração

```tsx
import DuotoneTeamRoster from "@/components/ui/duotone-team-roster"

export default function DuotoneTeamRosterDemo() {
  return (
    <div className="w-full">
      <DuotoneTeamRoster />
    </div>
  )
}
```

---

## 5.7. Integração

- É possível passar dados personalizados
- É possível alterar:
  - paleta
  - membros
  - vagas abertas
  - quantidade de colunas
  - velocidade
  - altura
  - tipografia
  - texto
  - CTAs
- O componente pode reagir à seleção de um membro
- O clique pode seguir o link associado ao membro
- O componente não deve depender exclusivamente de `mailto`

---

## 5.8. Observação de entrada

- Não utilizar um `fadeInUp` simples
- A seção possui seu próprio comportamento visual
- O movimento deve integrar-se à composição existente
- Usar animação apenas como reforço
- Evitar animações genéricas que descaracterizem o layout

---

# 6. FAQ

## 6.1. Estrutura

- Acordeão vertical
- Cabeçalho com efeito de luz
- Fundo escuro
- Textura leve
- Transições suaves
- Conteúdo aberto e fechado com animação
- Suporte a navegação por teclado
- Suporte a item único ou múltiplos itens

---

## 6.2. Implementação via Shadcn

```bash
npx shadcn@latest add accordion
```

### Dependência manual

```bash
npm install @base-ui/react
```

### Importações

```tsx
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
```

### Uso básico

```tsx
<Accordion defaultValue={["item-1"]}>
  <AccordionItem value="item-1">
    <AccordionTrigger>
      Is it accessible?
    </AccordionTrigger>

    <AccordionContent>
      Yes. It adheres to the WAI-ARIA design pattern.
    </AccordionContent>
  </AccordionItem>
</Accordion>
```

---

## 6.3. Composição

```text
Accordion
├── AccordionItem
│   ├── AccordionTrigger
│   └── AccordionContent
└── AccordionItem
    ├── AccordionTrigger
    └── AccordionContent
```

---

## 6.4. Variações

- Accordion básico
- Accordion múltiplo
- Accordion desabilitado
- Accordion com bordas
- Accordion em card
- Accordion RTL
- Um item aberto por vez
- Múltiplos itens abertos simultaneamente

---

## 6.5. Estilo visual

### Fundo

- Fundo dark
- Textura leve
- Contraste alto
- Sem excesso de brilho
- Visual elegante e técnico

### Cabeçalho

- Light bar
- Design branco
- Efeito de lâmpada
- O cabeçalho pode utilizar:

```tsx
"use client"

import React from "react"
import { motion } from "framer-motion"
import { LampContainer } from "@/components/ui/lamp"

export function LampDemo() {
  return (
    <LampContainer>
      <motion.h1
        initial={{
          opacity: 0.5,
          y: 100,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-8 bg-gradient-to-br from-slate-300 to-slate-500 bg-clip-text py-4 text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl"
      >
        Build lamps
        <br />
        the right way
      </motion.h1>
    </LampContainer>
  )
}
```

---

## 6.6. Referências de cor

- https://br.pinterest.com/pin/721350065365408965/
- https://br.pinterest.com/pin/721350065365408960/

---

## 6.7. Schema FAQPage

- JSON-LD ainda não foi definido
- Deve ser implementado após o conteúdo final das perguntas
- Incluir:
  - `@context`
  - `@type`
  - `mainEntity`
  - perguntas
- Só incluir dados confirmados
- Evitar respostas fictícias no lançamento
- P: O que é tráfego pago e como funciona?
R: É quando você paga para aparecer na frente de quem já está procurando o que você vende. No Google, no Instagram ou no Facebook — você define o público, eu cuido do resto.

P: Dá resultado mesmo para negócio pequeno?
R: Especialmente para negócio pequeno. Com verba menor você já aparece para quem está pronto para comprar, sem depender de indicação.

P: O que vocês entregam no final?
R: Campanhas ativas, relatório de desempenho e acesso completo à sua conta. Nada fica preso comigo.

P: Qual a diferença entre Google Ads e Instagram Ads?
R: Google pega quem já está procurando. Instagram alcança quem ainda não te conhece mas vai querer. Os dois se complementam, e eu ajudo você a escolher por onde começar.

P: Precisa de contrato?
R: Sim, para proteger os dois lados. É simples, sem burocracia.

P: Quanto tempo leva para aparecer resultado?
R: Google Ads: primeiros dados em 7 dias, otimização real em 30. Instagram: depende do criativo, mas o alcance começa no primeiro dia.

P: O que é verba de anúncio e quem paga?
R: É o dinheiro que vai direto para o Google ou Meta para exibir os anúncios. Você paga separado, direto na plataforma. A minha taxa é só pela gestão.

---

# 7. Footer

## 7.1. Estado atual

- Seção ainda não definida
- Nenhum conteúdo final foi fornecido
- Nenhum layout foi escolhido
- Nenhuma referência visual foi anexada

## 7.2. Elementos possíveis

- Identidade da marca
- Redes sociais
- Contato
- Localização
- Ano atual

## 7.3. Desenvolvimento futuro

O Footer deverá ser criado posteriormente e integrado às seguintes decisões:

- paleta principal
- tipografia
- identidade da navegação
- contraste com o FAQ
- comportamento responsivo
- consistência visual com a Hero
- links reais
- endereços reais
- redes sociais reais
- CTA principal
- schema ou metadados necessários

---

# Observações gerais de implementação

- Preservar o tema dark apenas em sessões onde foi apontado
- Usar Tailwind CSS
- Usar TypeScript
- Utilizar componentes Shadcn quando adequado
- Utilizar `lucide-react` para ícones
- Preservar acessibilidade
- Garantir responsividade
- Testar navegação por teclado
- Testar estados de hover
- Testar `prefers-reduced-motion`
- Validar imports
- Validar todos os caminhos de arquivos
- Testar imagens quebradas
- Garantir que os links apontem para destinos reais
- Evitar adicionar conteúdo fictício em produção
- Verificar compatibilidade com a versão instalada de React
- Verificar compatibilidade com a versão instalada do Tailwind
- Consultar `components.json` antes de criar novos componentes
- Consultar `globals.css` antes de adicionar estilos globais

# Pontos adicionais
SEO — palavras-chave e schema

Jaboticabal tem forte presença em agropecuária, veterinária e UNESP. Para o seu nicho de tráfego e sites, as palavras mais relevantes localmente são:

Palavras-chave primárias:

gestor de tráfego Jaboticabal
Google Ads Jaboticabal
agência de marketing digital Jaboticabal
tráfego pago Jaboticabal SP
criar site Jaboticabal

Palavras-chave secundárias:

anúncios para negócio local
Google Meu Negócio Jaboticabal
gestão de tráfego para pequenas empresas
site profissional para negócio local
aparecer no Google Jaboticabal

Schema para o site:

json
{
  "@type": "LocalBusiness",
  "name": "BMS — Betioli Solutions Marketing",
  "address": {
    "addressLocality": "Jaboticabal",
    "addressRegion": "SP",
    "addressCountry": "BR"
  },
  "telephone": "+5516981005730",
  "url": "https://bms-site-eight.vercel.app",
  "sameAs": ["https://instagram.com/bms_trafego"],
  "serviceArea": "Jaboticabal e região"
}

Adicionar também: FAQPage (com as 7 perguntas definidas) e Service para cada serviço.
```
