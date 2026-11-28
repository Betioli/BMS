MD, para que as IA's consultem sobre as seções do site a ser construido.



1- Hero 

marquee:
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
        // light styles
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        // dark styles
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <img className="rounded-full" width="32" height="32" alt="" src={img} />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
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
      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r"></div>
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l"></div>
    </div>
  )
}



Nav pill:
"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowUpRight, Home, User, Calendar, Zap, CreditCard, Menu, X, Sun, Moon } from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"
import LogoIcon from '@/assets/logo/logo-icon'
import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "next-themes"

// Helper component for navigation links
const NavLink = ({ href, icon: Icon, label }: { href: string; icon: React.ComponentType<{ className?: string }>; label: string }) => (
  <Link 
    href={href} 
    className="group flex items-center gap-1.5 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors whitespace-nowrap"
  >
    <Icon className="w-4 h-4 opacity-70 group-hover:opacity-100" />
    <span>{label}</span>
  </Link>
)

// Simple Theme Toggle for Mobile
const MobileThemeToggle = () => {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) return <div className="w-9 h-9" />

  const isDark = (theme === 'dark' || resolvedTheme === 'dark')

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="flex items-center justify-center w-9 h-9 rounded-full hover:bg-foreground/5 transition-colors text-foreground/70 hover:text-foreground"
      aria-label="Toggle theme"
    >
      {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  )
}

export function NotchNavbar({ className, ...props }: React.HTMLAttributes<HTMLElement> & { logo?: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Navigation items configuration
  const items = {
    left: [
      { label: "Home", href: "#home", icon: Home },
      { label: "About", href: "#about", icon: User },
      { label: "Events", href: "#events", icon: Calendar }
    ],
    right: [
      { label: "Sponsors", href: "#sponsors", icon: Zap },
      { label: "Pricing", href: "#pricing", icon: CreditCard }
    ]
  }

  return (
    <>
      <header className={cn("fixed top-0 inset-x-0 z-50 h-16 flex px-0", className)} {...props}>
        
        {/* Left Side Bar - Flexible width */}
        <div className="flex-1 h-10 bg-zinc-50 dark:bg-black z-20 relative min-w-0">
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <line x1="0" y1="39.5" x2="100%" y2="39.5" stroke="currentColor" strokeOpacity={0.05} strokeWidth={0.5} className="text-foreground" />
            <line x1="0" y1="36.5" x2="100%" y2="36.5" stroke="currentColor" strokeOpacity={0.05} strokeWidth={0.5} className="text-foreground" />
          </svg>
        </div>

        {/* Responsive Notch Container - 3 Slices */}
        <div className="flex h-16 relative z-10 shrink-0 -ml-px">
          
          {/* Left Slice (Corner) */}
          <div className="w-[50px] h-full relative shrink-0">
            {/* Glass Background */}
            <div className="absolute inset-0 bg-zinc-50 dark:bg-black" style={{ clipPath: "path('M0 0 H50 V64 C25 64 25 40 0 40 Z')" }} />
            {/* Outlines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 50 64">
              <path d="M0 39.5 C25 39.5 25 63.5 50 63.5" fill="none" stroke="currentColor" strokeOpacity={0.05} strokeWidth={0.5} className="text-foreground" />
              <path d="M0 36.5 C25 36.5 25 60.5 50 60.5" fill="none" stroke="currentColor" strokeOpacity={0.05} strokeWidth={0.5} className="text-foreground" />
            </svg>
          </div>

          {/* Center Slice (Flexible Content Area) */}
          <div className="flex-1 h-full relative min-w-0 -ml-px">
             {/* Background & Lines Layer */}
             <div className="absolute inset-0 bg-zinc-50 dark:bg-black">
                 <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
                   <line x1="0" y1="63.5" x2="100%" y2="63.5" stroke="currentColor" strokeOpacity={0.05} strokeWidth={0.5} className="text-foreground" />
                   <line x1="0" y1="60.5" x2="100%" y2="60.5" stroke="currentColor" strokeOpacity={0.05} strokeWidth={0.5} className="text-foreground" />
                 </svg>
             </div>

             {/* Content Layer */}
             <div className="relative w-full h-full flex items-end justify-between pb-2 px-4 md:px-8">
               
               {/* Desktop Left Nav */}
               <nav className="hidden md:flex gap-8 mb-1 shrink-0">
                {items.left.map(item => (
                  <NavLink key={item.label} {...item} />
                ))}
              </nav>

              {/* Mobile Menu Button (Left) */}
              <button 
                className="md:hidden mb-1 p-1 text-foreground/70 hover:text-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              {/* Logo (Center) */}
              <div className="flex justify-center shrink-0 mx-2 md:mx-4 mt-1">
                {props.logo || (
                  <Link href="/" className="flex items-center justify-center relative group">
                    <LogoIcon className="w-7 h-7 text-foreground rotate-180 hover:scale-105 transition-transform relative z-10" />
                  </Link>
                )}
              </div>

              {/* Desktop Right Nav */}
              <nav className="hidden md:flex gap-6 items-center shrink-0">
                {items.right.map(item => (
                  <NavLink key={item.label} {...item} />
                ))}
                
                <div className="flex gap-4 pl-4 border-l border-foreground/10 shrink-0 items-center">
                  <ThemeToggle />
                  <Link href="/login" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors whitespace-nowrap">
                    Log in
                  </Link>
                  <Link href="/signup" className="px-3 py-1.5 text-sm font-medium text-background bg-foreground rounded-2xl hover:bg-foreground/90 transition-colors shadow-sm shadow-foreground/10 whitespace-nowrap">
                    Sign up
                  </Link>
                </div>
              </nav>

              {/* Mobile Right Actions */}
              <div className="md:hidden flex items-center gap-2 mb-1">
                <MobileThemeToggle />
              </div>

             </div>
          </div>

          {/* Right Slice (Corner) */}
          <div className="w-[50px] h-full relative shrink-0 -ml-px">
            {/* Glass Background */}
            <div className="absolute inset-0 bg-zinc-50 dark:bg-black" style={{ clipPath: "path('M0 0 H50 V40 C25 40 25 64 0 64 Z')" }} />
            {/* Outlines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 50 64">
              <path d="M0 63.5 C25 63.5 25 39.5 50 39.5" fill="none" stroke="currentColor" strokeOpacity={0.05} strokeWidth={0.5} className="text-foreground" />
              <path d="M0 60.5 C25 60.5 25 36.5 50 36.5" fill="none" stroke="currentColor" strokeOpacity={0.05} strokeWidth={0.5} className="text-foreground" />
            </svg>
          </div>

        </div>

        {/* Right Side Bar - Flexible width */}
        <div className="flex-1 h-10 bg-zinc-50 dark:bg-black z-20 relative min-w-0 -ml-px">
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <line x1="0" y1="39.5" x2="100%" y2="39.5" stroke="currentColor" strokeOpacity={0.05} strokeWidth={0.5} className="text-foreground" />
            <line x1="0" y1="36.5" x2="100%" y2="36.5" stroke="currentColor" strokeOpacity={0.05} strokeWidth={0.5} className="text-foreground" />
          </svg>
        </div>

      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-zinc-50 dark:bg-black border-b border-foreground/5 p-4 md:hidden shadow-lg"
          >
             <nav className="flex flex-col gap-2">
               {/* Combine all items */}
               {[...items.left, ...items.right].map(item => (
                 <Link 
                   key={item.label} 
                   href={item.href}
                   className="flex items-center gap-3 p-3 rounded-lg hover:bg-foreground/5 transition-colors"
                   onClick={() => setIsMobileMenuOpen(false)}
                 >
                   <item.icon className="w-5 h-5 opacity-70" />
                   <span className="font-medium text-foreground/90">{item.label}</span>
                 </Link>
               ))}
               <div className="h-px bg-foreground/10 my-2" />
               <div className="flex flex-col gap-2">
                 <Link 
                    href="/login" 
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-foreground/5 transition-colors font-medium text-foreground/90"
                    onClick={() => setIsMobileMenuOpen(false)}
                 >
                   Log in
                 </Link>
                 <Link 
                    href="/signup" 
                    className="flex items-center justify-center gap-2 p-3 rounded-lg bg-foreground text-background font-medium mt-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                 >
                   Sign up
                 </Link>
               </div>
             </nav>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

Botão com gradiente:
// Built using Hyperiux Vault: https://vault.hyperiux.com

"use client";

import React, { useEffect, useRef, useState, type ComponentPropsWithoutRef, type ComponentType, type CSSProperties, type MouseEventHandler, type PointerEvent } from "react";
import { ArrowRight } from "lucide-react";

const DEFAULT_BTN_TEXT = "Hover me";
const DEFAULT_HREF = "#";
const DEFAULT_HOVER_COLOR = "#ff6b00";
const DEFAULT_SCRAMBLE_DURATION = 500;
const DEFAULT_STEP_MS = 30;
const DEFAULT_REVEAL_STAGGER = 1;
const COMPACT_LAYOUT_BREAKPOINT = 1025;
const GLYPHS = "abcdefghijklmnopqrstuvwxyz0123456789";

interface GetScrambledTextOptions {
  finalText: string;
  iteration: number;
  maxIterations: number;
  revealStagger: number;
}

function getScrambledText({
  finalText,
  iteration,
  maxIterations,
  revealStagger,
}: GetScrambledTextOptions): string {
  let output = "";

  for (let index = 0; index < finalText.length; index += 1) {
    const char = finalText[index];

    if (char === " ") {
      output += char;
      continue;
    }

    const revealThreshold =
      (((index + 1) / finalText.length) * maxIterations) / revealStagger;

    if (iteration >= revealThreshold) {
      output += char;
      continue;
    }

    output += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  }

  return output;
}

export interface ScrambleLinkButtonOwnProps {
  btnText?: string;
  href?: string;
  className?: string;
  textClassName?: string;
  linkProps?: Partial<ComponentPropsWithoutRef<'a'>>;
  hoverColor?: string;
  showLine?: boolean;
  lineClassName?: string;
  showArrow?: boolean;
  icon?: ComponentType<{ className?: string }>;
  iconClassName?: string;
  scrambleDuration?: number;
  stepMs?: number;
  revealStagger?: number;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export type ScrambleLinkButtonProps = ScrambleLinkButtonOwnProps & Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'onClick' | keyof ScrambleLinkButtonOwnProps>;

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
  const scrambleRef = useRef<HTMLSpanElement | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isCompactLayout, setIsCompactLayout] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const activeTextStyle =
    isCompactLayout && isPressed ? { color: hoverColor } : undefined;
  const activeLineStyle =
    isCompactLayout && isPressed ? { color: hoverColor } : undefined;

  const innerClassName = `relative inline-block ${
    showLine
      ? `w-fit after:absolute after:left-0 after:bottom-[-4%] after:h-[1.5px] after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-[450ms] after:ease-[cubic-bezier(0.625,0.05,0,1)] after:content-[''] motion-reduce:after:transition-none motion-safe:group-hover:after:origin-left motion-safe:group-hover:after:scale-x-100 motion-safe:group-data-[pressed=true]:after:origin-left motion-safe:group-data-[pressed=true]:after:scale-x-100 ${lineClassName}`
      : ""
  }`;

  useEffect(() => {
    if (scrambleRef.current) {
      scrambleRef.current.textContent = btnText;
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [btnText]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      `(max-width: ${COMPACT_LAYOUT_BREAKPOINT - 1}px)`
    );

    const syncCompactLayout = (event: MediaQueryList | MediaQueryListEvent) => {
      const matches = "matches" in event ? event.matches : ((event as any).currentTarget as MediaQueryList).matches;
      setIsCompactLayout(matches);

      if (!matches) {
        setIsPressed(false);
      }
    };

    syncCompactLayout(mediaQuery);
    mediaQuery.addEventListener("change", syncCompactLayout);

    return () => {
      mediaQuery.removeEventListener("change", syncCompactLayout);
    };
  }, []);

  const runScramble = () => {
    const element = scrambleRef.current;

    if (!element || !btnText.length) {
      return;
    }

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      element.textContent = btnText;
      return;
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    let iteration = 0;
    const maxIterations = Math.max(1, Math.floor(scrambleDuration / stepMs));

    const updateScramble = () => {
      element.textContent = getScrambledText({
        finalText: btnText,
        iteration,
        maxIterations,
        revealStagger,
      });

      if (iteration >= maxIterations) {
        element.textContent = btnText;
        return;
      }

      iteration += 1;
      timeoutRef.current = setTimeout(updateScramble, stepMs);
    };

    updateScramble();
  };

  const onMouseEnter = () => {
    runScramble();
  };

  const handlePointerDown = (event: PointerEvent<HTMLAnchorElement>) => {
    props.onPointerDown?.(event);

    if (!isCompactLayout || event.pointerType === "mouse") {
      return;
    }

    setIsPressed(true);
    runScramble();
  };

  const handlePointerUp = (event: PointerEvent<HTMLAnchorElement>) => {
    props.onPointerUp?.(event);
  };

  const handlePointerCancel = (event: PointerEvent<HTMLAnchorElement>) => {
    props.onPointerCancel?.(event);
  };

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
      className={`group inline-flex cursor-pointer items-center gap-2  text-[1.1vw] text-inherit no-underline transition-colors duration-350 ease-in-out motion-reduce:transition-none hover:text-(--scramble-hover-color) group-data-[pressed=true]:text-(--scramble-hover-color) max-lg:text-[3vw] max-md:text-[4.2vw] ${className}`}
      style={{ "--scramble-hover-color": hoverColor } as CSSProperties & Record<string, string>}
    >
      <span className={innerClassName} style={activeLineStyle}>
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
  );
}

export default ScrambleLinkButton;

Vídeo de fundo com overlay → buscar "hero video background react tailwind"
Será o mesmo que o modelo apresentado: https://sceneai.art/landing-pages?asset=69ef0b46f15dc209f8f5c102
Build a modern, high-performance Hero Section for a software company called "Qumica" using React and Tailwind CSS with the following specifications:

1. Visual Foundation & Background

Background Video: Set a full-screen, 100% opacity, high-resolution video as the background using this URL: https://cdn.sceneai.art/Hero Section Video/247f75dd-335a-4aaa-ba65-47df2f7b24b9.mp4.

Overlay: Add a very minimal bg-black/10 overlay to ensure text readability without dulling the video.

Atmosphere: Dark theme with glassmorphism and a sophisticated tech aesthetic.

2. Navigation Bar

Style: A floating, pill-shaped nav bar centered at the top.

Glass Effect: Use bg-black/40, backdrop-blur-xl, and a subtle border-white/10.

CTA Button: A "Generate" button on the right with a "glassy" effect: bg-white/15, backdrop-blur-2xl, and a border-white/40 stroke.

3. Hero Content (Shifted Upwards)

Layout: Flex column centered horizontally, but positioned in the upper half of the viewport (pt-44).

Social Proof: A "Trusted by 500+ teams" component featuring a 3-avatar group (stacked), 5 orange stars, and text, all scaled to 105% of standard size.

Headline: "Ready to elevate your digital infrastructure?" Use a bold sans-serif font, with "elevate" in an italic serif font.

Subheadline: "We build high-performance solutions to modernize operations and drive growth across your entire organization." (Ensure it breaks into 2 lines on desktop).

4. Call to Action Buttons

Primary Button ("Generate"): - Gradient: Dynamic from-orange-500 via-purple-600 to-orange-500.

Animation: An automated 4s infinite gradient shift (bg-[length:200%_200%]).

Effects: An automated 3s infinite light "sweep" shimmer effect moving horizontally across the button.

Icon: Include a Sparkles icon.

Secondary Button ("View Platform"): - Style: A white glass effect using bg-white/10, backdrop-blur-xl, and border-white/30.

Icon: Include a Play icon.

5. Animated Footer (Integration Marquee)

Label: "Integrating with leading automation" in uppercase, 10px spacing above the logos.

Marquee: A continuous right-to-left infinite scrolling marquee featuring logos for: Zapier, Make, n8n, UiPath, Tray.io, and Workato.

Logo Styling: Use white/90 text with subtle drop shadows.

6. Technical Requirements

Use lucide-react for all icons.

Implement smooth CSS keyframe animations for the marquee, the gradient shift, and the light sweep.

Ensure the layout is fully responsive (mobile-friendly).

------------------------------------------------------------------------------------------------------

2- Portfólio

Grid de cards com hover:
import React, { useEffect, useRef, ReactNode } from 'react';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'blue' | 'purple' | 'green' | 'red' | 'orange';
  size?: 'sm' | 'md' | 'lg';
  width?: string | number;
  height?: string | number;
  customSize?: boolean; // When true, ignores size prop and uses width/height or className
}

const glowColorMap = {
  blue: { base: 220, spread: 200 },
  purple: { base: 280, spread: 300 },
  green: { base: 120, spread: 200 },
  red: { base: 0, spread: 200 },
  orange: { base: 30, spread: 200 }
};

const sizeMap = {
  sm: 'w-48 h-64',
  md: 'w-64 h-80',
  lg: 'w-80 h-96'
};

const GlowCard: React.FC<GlowCardProps> = ({ 
  children, 
  className = '', 
  glowColor = 'blue',
  size = 'md',
  width,
  height,
  customSize = false
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncPointer = (e: PointerEvent) => {
      const { clientX: x, clientY: y } = e;
      
      if (cardRef.current) {
        cardRef.current.style.setProperty('--x', x.toFixed(2));
        cardRef.current.style.setProperty('--xp', (x / window.innerWidth).toFixed(2));
        cardRef.current.style.setProperty('--y', y.toFixed(2));
        cardRef.current.style.setProperty('--yp', (y / window.innerHeight).toFixed(2));
      }
    };

    document.addEventListener('pointermove', syncPointer);
    return () => document.removeEventListener('pointermove', syncPointer);
  }, []);

  const { base, spread } = glowColorMap[glowColor];

  // Determine sizing
  const getSizeClasses = () => {
    if (customSize) {
      return ''; // Let className or inline styles handle sizing
    }
    return sizeMap[size];
  };

  const getInlineStyles = () => {
    const baseStyles = {
      '--base': base,
      '--spread': spread,
      '--radius': '14',
      '--border': '3',
      '--backdrop': 'hsl(0 0% 60% / 0.12)',
      '--backup-border': 'var(--backdrop)',
      '--size': '200',
      '--outer': '1',
      '--border-size': 'calc(var(--border, 2) * 1px)',
      '--spotlight-size': 'calc(var(--size, 150) * 1px)',
      '--hue': 'calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))',
      backgroundImage: `radial-gradient(
        var(--spotlight-size) var(--spotlight-size) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(var(--hue, 210) calc(var(--saturation, 100) * 1%) calc(var(--lightness, 70) * 1%) / var(--bg-spot-opacity, 0.1)), transparent
      )`,
      backgroundColor: 'var(--backdrop, transparent)',
      backgroundSize: 'calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))',
      backgroundPosition: '50% 50%',
      backgroundAttachment: 'fixed',
      border: 'var(--border-size) solid var(--backup-border)',
      position: 'relative' as const,
      touchAction: 'none' as const,
    };

    // Add width and height if provided
    if (width !== undefined) {
      baseStyles.width = typeof width === 'number' ? `${width}px` : width;
    }
    if (height !== undefined) {
      baseStyles.height = typeof height === 'number' ? `${height}px` : height;
    }

    return baseStyles;
  };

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
      background-size: calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)));
      background-repeat: no-repeat;
      background-position: 50% 50%;
      mask: linear-gradient(transparent, transparent), linear-gradient(white, white);
      mask-clip: padding-box, border-box;
      mask-composite: intersect;
    }
    
    [data-glow]::before {
      background-image: radial-gradient(
        calc(var(--spotlight-size) * 0.75) calc(var(--spotlight-size) * 0.75) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(var(--hue, 210) calc(var(--saturation, 100) * 1%) calc(var(--lightness, 50) * 1%) / var(--border-spot-opacity, 1)), transparent 100%
      );
      filter: brightness(2);
    }
    
    [data-glow]::after {
      background-image: radial-gradient(
        calc(var(--spotlight-size) * 0.5) calc(var(--spotlight-size) * 0.5) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(0 100% 100% / var(--border-light-opacity, 1)), transparent 100%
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
  `;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: beforeAfterStyles }} />
      <div
        ref={cardRef}
        data-glow
        style={getInlineStyles()}
        className={`
          ${getSizeClasses()}
          ${!customSize ? 'aspect-[3/4]' : ''}
          rounded-2xl 
          relative 
          grid 
          grid-rows-[1fr_auto] 
          shadow-[0_1rem_2rem_-1rem_black] 
          p-4 
          gap-4 
          backdrop-blur-[5px]
          ${className}
        `}
      >
        <div ref={innerRef} data-glow></div>
        {children}
      </div>
    </>
  );
};

export { GlowCard }

Efeito de imagem com overlay ao hover: não achei nehum bom
------------------------------------------------------------------------------
3. LINHA DO TEMPO
Timeline:
Create a Shadcn block in the codebase.

The codebase should support following:
- Shadcn project structure
- React ^19
- Tailwind CSS ^4
- TypeScript ^5

If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind CSS v4 or Typescript.

Here are the files for the block component:

File path: app/timeline-component-05/page.tsx
```tsx
import ChangelogContent from '@/components/shadcn-studio/blocks/timeline-component-05/timeline-component-05'
import type { Release } from '@/components/shadcn-studio/blocks/timeline-component-05/timeline-component-05'
import V1_3_0_Content from '@/components/shadcn-studio/blocks/timeline-component-05/content/v1-3-0'
import V1_2_0_Content from '@/components/shadcn-studio/blocks/timeline-component-05/content/v1-2-0'
import V1_1_0_Content from '@/components/shadcn-studio/blocks/timeline-component-05/content/v1-1-0'

export const releases: Release[] = [
  {
    version: 'v 1.3.0',
    date: 'November 7, 2025',
    content: <V1_3_0_Content />
  },
  {
    version: 'v 1.2.0',
    date: 'March 22, 2025',
    content: <V1_2_0_Content />
  },
  {
    version: 'v 1.1.0',
    date: 'January 15, 2025',
    content: <V1_1_0_Content />
  }
]

const ChangelogComponentPage = () => {
  return (
    <div className='flex min-h-screen flex-col'>
      <div className='mx-auto max-w-4xl px-4 py-10 md:px-8 md:py-16'>
        <div className='flex flex-col items-start'>
          <ChangelogContent releases={releases} />
        </div>
      </div>
    </div>
  )
}

export default ChangelogComponentPage
```

File path: components/shadcn-studio/blocks/timeline-component-05/content/v1-1-0.tsx
```tsx
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

const V1_1_0_Content = () => {
  return (
    <div>
      <div className='space-y-4'>
        <div className='space-y-3'>
          <h3 className='text-xl font-semibold'>Design Tokens 2.0 Global Theme Rebuild</h3>
          <p className='text-muted-foreground text-sm'>
            We&apos;ve completely redesigned the theme system for Design Tokens 2.0. Tokens are now hierarchical,
            semantic, and fully type-safe — built for scaling design systems.
          </p>
        </div>
        <img
          src='https://cdn.shadcnstudio.com/ss-assets/blocks/marketing/timeline/image-03.png'
          alt='Component Sync Demo'
          className='rounded-[10px] border'
        />
        <p className='text-muted-foreground text-sm'>
          Design Tokens 2.0 introduces a complete overhaul of how themes are managed within shadcnstudio. With this
          update, design tokens are now hierarchical and semantic, offering greater flexibility and scalability for your
          design system.
        </p>
        <p className='text-muted-foreground text-sm'>
          The new system supports automatic dark/light theme pairing, making it easier than ever to maintain consistent
          visuals across all environments. Tokens for colors, spacing, typography, and more are now fully type-safe and
          easily customizable, ensuring that your design system can grow alongside your projects.{' '}
        </p>
        <Accordion multiple className='-mt-4 mb-0 w-full border-none' defaultValue={['item-1']}>
          <AccordionItem value='item-1' className='bg-transparent'>
            <AccordionTrigger className='px-0 hover:no-underline [&>svg]:size-6!'>
              <Badge className='h-6 rounded-sm border-none bg-green-600/10 text-green-600 focus-visible:ring-green-600/20 focus-visible:outline-none dark:bg-green-400/10 dark:text-green-400 dark:focus-visible:ring-green-400/40 [a&]:hover:bg-green-600/5 dark:[a&]:hover:bg-green-400/5'>
                New
              </Badge>
            </AccordionTrigger>
            <AccordionContent className='text-muted-foreground'>
              <ul className='text-muted-foreground list-inside list-disc space-y-3 text-sm'>
                <li>Complete token overhaul unified color, spacing & typography system.</li>
                <li>Preset Themes instantly apply predefined light/dark palettes.</li>
                <li>Global token inspector view & edit all tokens in one place.</li>
                <li>Preview share links generate temporary links to share progress with your team</li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='item-2' className='bg-transparent'>
            <AccordionTrigger className='px-0 hover:no-underline [&>svg]:size-6!'>
              <Badge className='h-6 rounded-sm border-none bg-sky-600/10 text-sky-600 focus-visible:ring-sky-600/20 focus-visible:outline-none dark:bg-sky-400/10 dark:text-sky-400 dark:focus-visible:ring-sky-400/40 [a&]:hover:bg-sky-600/5 dark:[a&]:hover:bg-sky-400/5'>
                Updates
              </Badge>
            </AccordionTrigger>
            <AccordionContent className='text-muted-foreground'>
              <ul className='text-muted-foreground list-inside list-disc space-y-3 text-sm'>
                <li>Smarter token fallback logic for consistent theming across components</li>
                <li>Improved OKLCH color handling for better contrast & accessibility</li>
                <li>Faster token rendering in the design preview (25% boost)</li>
                <li>Better error handling during build failures with clearer actions</li>
                <li>Updated environment variable manager for easier key/value edits</li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='item-3' className='bg-transparent'>
            <AccordionTrigger className='px-0 hover:no-underline [&>svg]:size-6!'>
              <Badge className='h-6 rounded-sm border-none bg-amber-600/10 text-amber-600 focus-visible:ring-amber-600/20 focus-visible:outline-none dark:bg-orange-400/10 dark:text-orange-400 dark:focus-visible:ring-orange-400/40 [a&]:hover:bg-amber-600/5 dark:[a&]:hover:bg-orange-400/5'>
                Bug Fixes
              </Badge>
            </AccordionTrigger>
            <AccordionContent className='text-muted-foreground'>
              <ul className='text-muted-foreground list-inside list-disc space-y-3 text-sm'>
                <li>Fixed broken references causing inconsistent button colors</li>
                <li>Corrected spacing token mismatch in forms and modals</li>
                <li>Resolved theme switching lag in large projects</li>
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

File path: components/shadcn-studio/blocks/timeline-component-05/content/v1-2-0.tsx
```tsx
import { Badge } from '@/components/ui/badge'
import { CopyCode } from '@/components/ui/copy-code'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

const V1_2_0_Content = () => {
  const codeExample = `// Example of updated API usage
const agent = new AIAgent({
  model: "Shadcn/studio",
  reasoning: "enhanced",
  multiModal: true,
});`

  return (
    <div>
      <div className='space-y-4'>
        <div className='space-y-3'>
          <h3 className='text-xl font-semibold'>Studio Dashboard Live Preview & Deployment</h3>
          <p className='text-muted-foreground text-sm'>
            The new Studio Dashboard brings together everything you need to preview, test, and deploy your component
            library right from your browser.
          </p>
        </div>
        <ul className='text-muted-foreground ml-2 list-inside list-disc space-y-3 text-sm'>
          <li>Preview components in any framework (Next.js, Remix, Vite)</li>
          <li>One-click deploy to Vercel</li>
          <li>Real-time preview links for teams</li>
        </ul>
        <div className='flex flex-wrap items-center gap-4'>
          {/* vite */}
          <div className='flex items-center gap-1.5 rounded-[6px] bg-amber-600/10 px-3 py-1 dark:bg-amber-400/10'>
            <img src='https://cdn.shadcnstudio.com/ss-assets/brand-logo/vite-logo.png' alt='Vite' className='h-4.5' />
            <span className='text-xs font-medium'>Vite</span>
          </div>
          {/* React */}
          <div className='flex items-center gap-1.5 rounded-[6px] bg-sky-600/10 px-3 py-1 dark:bg-sky-400/10'>
            <img src='https://cdn.shadcnstudio.com/ss-assets/brand-logo/react-logo.png' alt='React' className='h-4.5' />
            <span className='text-xs font-medium'>React</span>
          </div>
          {/* Angular */}
          <div className='bg-destructive/10 flex items-center gap-1.5 rounded-[6px] px-3 py-1'>
            <img
              src='https://cdn.shadcnstudio.com/ss-assets/brand-logo/astro-icon.png'
              alt='Astro'
              className='h-4.5 dark:hidden'
            />
            <img
              src='https://cdn.shadcnstudio.com/ss-assets/brand-logo/astro-icon-dark.png'
              alt='Astro'
              className='hidden h-4.5 dark:block'
            />
            <span className='text-xs font-medium'>Astro</span>
          </div>
        </div>
        <CopyCode code={codeExample} />
        <p className='text-muted-foreground text-sm'>
          The Studio Dashboard is a powerful tool within shadcnstudio that streamlines the process of designing,
          previewing, and deploying your component library. It allows you to instantly preview components in different
          frameworks (like Next.js, Remix, and Vite) directly from the dashboard.
        </p>
        <Accordion multiple className='-mt-4 mb-0 w-full border-none' defaultValue={['item-1']}>
          <AccordionItem value='item-1' className='bg-transparent'>
            <AccordionTrigger className='px-0 hover:no-underline [&>svg]:size-6!'>
              <Badge className='h-6 rounded-sm border-none bg-green-600/10 text-green-600 focus-visible:ring-green-600/20 focus-visible:outline-none dark:bg-green-400/10 dark:text-green-400 dark:focus-visible:ring-green-400/40 [a&]:hover:bg-green-600/5 dark:[a&]:hover:bg-green-400/5'>
                New
              </Badge>
            </AccordionTrigger>
            <AccordionContent className='text-muted-foreground'>
              <ul className='text-muted-foreground list-inside list-disc space-y-3 text-sm'>
                <li>Live Preview mode instantly test UI changes inside the dashboard.</li>
                <li>One-click Deployment push updates to production without leaving Studio.</li>
                <li>Multi-environment support manage dev, staging, and production easily.</li>
                <li>New semantic tokens cleaner mapping for UI states (hover, active, focus)</li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='item-2' className='bg-transparent'>
            <AccordionTrigger className='px-0 hover:no-underline [&>svg]:size-6!'>
              <Badge className='h-6 rounded-sm border-none bg-sky-600/10 text-sky-600 focus-visible:ring-sky-600/20 focus-visible:outline-none dark:bg-sky-400/10 dark:text-sky-400 dark:focus-visible:ring-sky-400/40 [a&]:hover:bg-sky-600/5 dark:[a&]:hover:bg-sky-400/5'>
                Updates
              </Badge>
            </AccordionTrigger>
            <AccordionContent className='text-muted-foreground'>
              <ul className='text-muted-foreground list-inside list-disc space-y-3 text-sm'>
                <li>Improved preview performance for heavy UI blocks (+40% faster).</li>
                <li>Smarter auto-refresh reloads only the updated section, not the full screen.</li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='item-3' className='bg-transparent'>
            <AccordionTrigger className='px-0 hover:no-underline [&>svg]:size-6!'>
              <Badge className='h-6 rounded-sm border-none bg-amber-600/10 text-amber-600 focus-visible:ring-amber-600/20 focus-visible:outline-none dark:bg-orange-400/10 dark:text-orange-400 dark:focus-visible:ring-orange-400/40 [a&]:hover:bg-amber-600/5 dark:[a&]:hover:bg-orange-400/5'>
                Bug Fixes
              </Badge>
            </AccordionTrigger>
            <AccordionContent className='text-muted-foreground'>
              <ul className='text-muted-foreground list-inside list-disc space-y-3 text-sm'>
                <li>Fixed deployment logs not showing real-time events</li>
                <li>Corrected spacing token mismatch in forms, modals, and bento blocks</li>
                <li>Fixed incorrect color export in some frameworks (React / Vue)</li>
                <li>Resolved UI flicker when switching between preview modes</li>
                <li>Corrected environment variables not syncing in some workspaces</li>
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

File path: components/shadcn-studio/blocks/timeline-component-05/content/v1-3-0.tsx
```tsx
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

const V1_3_0_Content = () => {
  return (
    <div>
      <div className='space-y-4'>
        <div className='space-y-3'>
          <h3 className='text-xl font-semibold'>Component Sync Unified Library Management (Beta)</h3>
          <p className='text-muted-foreground text-sm'>
            We&apos;re launching Component Sync, a new way to manage, version, and update all your shadcn components
            across projects with a single click.
          </p>
        </div>
        <div className='space-y-3'>
          <p className='font-medium'>Now you can :</p>
          <ul className='text-muted-foreground ml-2 list-inside list-disc space-y-3 text-sm'>
            <li>Sync shared components instantly between multiple apps</li>
            <li>Track version diffs and apply updates selectively</li>
            <li>Automatically resolve dependency conflicts</li>
          </ul>
        </div>
        <img
          src='https://cdn.shadcnstudio.com/ss-assets/blocks/marketing/timeline/image-04.png'
          alt='Component Sync Demo'
          className='rounded-[10px]'
        />
        <Accordion multiple className='-mt-4 mb-0 w-full border-none' defaultValue={['item-1']}>
          <AccordionItem value='item-1' className='bg-transparent'>
            <AccordionTrigger className='px-0 hover:no-underline [&>svg]:size-6!'>
              <Badge className='h-6 rounded-sm border-none bg-green-600/10 text-green-600 focus-visible:ring-green-600/20 focus-visible:outline-none dark:bg-green-400/10 dark:text-green-400 dark:focus-visible:ring-green-400/40 [a&]:hover:bg-green-600/5 dark:[a&]:hover:bg-green-400/5'>
                New
              </Badge>
            </AccordionTrigger>
            <AccordionContent className='text-muted-foreground'>
              <ul className='text-muted-foreground list-inside list-disc space-y-3 text-sm'>
                <li>“Sync All” button for project-wide updates.</li>
                <li>Component diff viewer with inline changelog.</li>
                <li>Scoped sync choose which namespaces or folders to update</li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='item-2' className='bg-transparent'>
            <AccordionTrigger className='px-0 hover:no-underline [&>svg]:size-6!'>
              <Badge className='h-6 rounded-sm border-none bg-sky-600/10 text-sky-600 focus-visible:ring-sky-600/20 focus-visible:outline-none dark:bg-sky-400/10 dark:text-sky-400 dark:focus-visible:ring-sky-400/40 [a&]:hover:bg-sky-600/5 dark:[a&]:hover:bg-sky-400/5'>
                Updates
              </Badge>
            </AccordionTrigger>
            <AccordionContent className='text-muted-foreground'>
              <ul className='text-muted-foreground list-inside list-disc space-y-3 text-sm'>
                <li>Faster load times in component explorer (-30%)</li>
                <li>Auto-preview for dark/light theme variants</li>
                <li>TypeScript types now update automatically when syncing</li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='item-3' className='bg-transparent'>
            <AccordionTrigger className='px-0 hover:no-underline [&>svg]:size-6!'>
              <Badge className='h-6 rounded-sm border-none bg-amber-600/10 text-amber-600 focus-visible:ring-amber-600/20 focus-visible:outline-none dark:bg-orange-400/10 dark:text-orange-400 dark:focus-visible:ring-orange-400/40 [a&]:hover:bg-amber-600/5 dark:[a&]:hover:bg-orange-400/5'>
                Bug Fixes
              </Badge>
            </AccordionTrigger>
            <AccordionContent className='text-muted-foreground'>
              <ul className='text-muted-foreground list-inside list-disc space-y-3 text-sm'>
                <li>Fixed sync conflicts with large component libraries</li>
                <li>Resolved memory leak in diff viewer</li>
                <li>Fixed incorrect version detection for nested components</li>
              </ul>
              <div className='mt-4 flex flex-wrap items-center gap-4'>
                <div className='bg-primary/10 text-destructive rounded-sm px-3 py-1 text-xs leading-4.5 font-medium'>
                  /v1/components/sync
                </div>
                <div className='bg-primary/10 text-destructive rounded-sm px-3 py-1 text-xs leading-4.5 font-medium'>
                  /v1/components/pull
                </div>
                <div className='bg-primary/10 text-destructive rounded-sm px-3 py-1 text-xs leading-4.5 font-medium'>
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

File path: components/shadcn-studio/blocks/timeline-component-05/timeline-component-05.tsx
```tsx
import type { ReactNode } from 'react'

import { Badge } from '@/components/ui/badge'

export interface Release {
  version: string
  date: string
  content: ReactNode
}

interface ChangelogContentProps {
  releases: Release[]
}

const ChangelogContent = ({ releases }: ChangelogContentProps) => {
  return (
    <>
      <div className='mb-8 space-y-4 text-center md:mb-10 lg:mb-18'>
        <h2 className='text-2xl font-semibold tracking-tight md:text-3xl lg:text-4xl'>Changelog Origin Update</h2>
        <p className='text-muted-foreground text-xl'>
          Discover what’s been added, changed, fixed, improved, and updated in this release.
        </p>
      </div>
      {releases.map((release, index) => (
        <div key={release.version} id={String(index + 1)} className='relative flex scroll-mt-18 justify-end gap-2'>
          <div className='sticky top-24 flex w-36 flex-col items-end gap-2 self-start pb-4 max-md:hidden'>
            <Badge className='flex size-6 w-auto justify-end rounded-sm text-sm font-medium'>{release.version}</Badge>
            <div className='text-muted-foreground text-right text-sm font-medium'>{release.date}</div>
          </div>
          <div className='flex flex-col items-center'>
            <div className='sticky top-24 mb-11 flex size-6 items-center justify-center max-sm:top-5'>
              <span className='bg-primary/20 flex size-4.5 shrink-0 items-center justify-center rounded-full'>
                <span className='bg-primary size-3 rounded-full' />
              </span>
            </div>
            <span className='-mt-13.5 w-px flex-1 border' />
          </div>
          <div className='flex flex-1 flex-col gap-4 pb-11 pl-3 md:pl-6 lg:pl-9'>
            <div className='flex flex-col gap-2 md:hidden'>
              <Badge className='flex rounded-sm font-medium'>{release.version}</Badge>
              <div className='font-medium'>{release.date}</div>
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

File path: components/ui/copy-code.tsx
```tsx
'use client'

import { useState } from 'react'
import { CheckIcon, CopyIcon } from 'lucide-react'

type CopyCodeProps = {
  code: string
  language?: string
}

function CopyCode({ code = 'javascript' }: CopyCodeProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      // Check if clipboard API is available
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(code)
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      } else {
        // Fallback method for older browsers or non-secure contexts
        const textArea = document.createElement('textarea')

        textArea.value = code
        textArea.style.position = 'absolute'
        textArea.style.left = '-999999px'
        document.body.prepend(textArea)
        textArea.select()
        document.execCommand('copy')
        textArea.remove()
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      }
    } catch (err) {
      console.error('Failed to copy', err)

      // Show user feedback even if copy failed
      alert('Failed to copy code to clipboard')
    }
  }

  // Simple syntax highlighting for JavaScript/TypeScript
  const highlightCode = (code: string) => {
    let result = code

    // 1. Strings (blue) - process first to protect content
    result = result.replace(/"([^"]*)"/g, '<span class="text-blue-600 dark:text-blue-400">"$1"</span>')
    result = result.replace(/\b(agent)\b/g, '<span class="text-blue-600 dark:text-blue-400">$1</span>')

    // 2. Keywords (red/green)
    result = result.replace(/\b(const|let|var|new|false)\b/g, '<span class="text-red-600 dark:text-red-400">$1</span>')

    result = result.replace(/\b(AIAgent|true)\b/g, '<span class="text-green-600 dark:text-green-400">$1</span>')

    // 3. Comments (gray) - process last
    result = result.replace(/\/\/ ([^\n]*)/g, '<span class="text-gray-500 dark:text-gray-400">// $1</span>')

    return result
  }

  return (
    <div className='bg-muted relative rounded-[14px] p-2.5' style={{ fontFamily: "'Fira Code', monospace" }}>
      <div className='rounded-[10px] bg-white px-3.5 py-2.5 text-xs dark:bg-black'>
        <pre className='overflow-x-auto'>
          <code dangerouslySetInnerHTML={{ __html: highlightCode(code) }} />
        </pre>
        <button
          onClick={handleCopy}
          className='bg-muted absolute inset-e-0 bottom-0 rounded-md p-1.5 transition-colors'
          aria-label={copied ? 'Copied' : 'Copy code'}
        >
          {copied ? (
            <CheckIcon className='size-3' />
          ) : (
            <CopyIcon className='size-3' />
          )}
        </button>
      </div>
    </div>
  )
}

export { CopyCode }
```



Instructions to follow:

- Install all listed dependencies and devDependencies using package manager used in the project (npm, yarn, pnpm, etc.)
- Install the required shadcn/ui components using the shadcn CLI using package manager used in the project (npx, pnpm dlx, bunx --bun, etc.)
- Add any CSS variables and styles to the `globals.css` file of this project (just add styles that are listed, no need to add extra styles or variables)
- Create the files with the exact paths provided
- Ensure all imports are correctly configured
- The component should be fully functional and styled according to the provided code
- Now you can use this component in your project

Important: File paths for components, utils, ui, lib, and hooks may vary depending on the project structure. Always check the project's `components.json` file to determine the correct import paths and folder structure. Update all import statements and file paths in the provided code to match the project's configuration before implementing the block.


Bifurcação visual (dois caminhos): não achei nada
GSAP: import { gsap } from "gsap";
    
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
-------------------------------------------------------------------------

4. SERVIÇOS

Cards de serviço com ícone e descrição:
// --- Component ---
"use client" 

import * as React from "react"
import { HTMLMotionProps, MotionConfig, motion } from "motion/react"
import { cn } from "@/lib/utils"

interface TextStaggerHoverProps {
  text: string
  index: number
}
interface HoverSliderImageProps {
  index: number
  imageUrl: string
}
interface HoverSliderProps {}
interface HoverSliderContextValue {
  activeSlide: number
  changeSlide: (index: number) => void
}
function splitText(text: string) {
  const words = text.split(" ").map((word) => word.concat(" "))
  const characters = words.map((word) => word.split("")).flat(1)

  return {
    words,
    characters,
  }
}

const HoverSliderContext = React.createContext<
  HoverSliderContextValue | undefined
>(undefined)
function useHoverSliderContext() {
  const context = React.useContext(HoverSliderContext)
  if (context === undefined) {
    throw new Error(
      "useHoverSliderContext must be used within a HoverSliderProvider"
    )
  }
  return context
}

export const HoverSlider = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement> & HoverSliderProps
>(({ children, className, ...props }, ref) => {
  const [activeSlide, setActiveSlide] = React.useState<number>(0)
  const changeSlide = React.useCallback(
    (index: number) => setActiveSlide(index),
    [setActiveSlide]
  )
  return (
    <HoverSliderContext.Provider value={{ activeSlide, changeSlide }}>
      <div className={className}>{children}</div>
    </HoverSliderContext.Provider>
  )
})
HoverSlider.displayName = "HoverSlider"

const WordStaggerHover = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ children, className, ...props }, ref) => {
  return (
    <span
      className={cn("relative inline-block origin-bottom overflow-hidden")}
      {...props}
    >
      {children}
    </span>
  )
})
WordStaggerHover.displayName = "WordStaggerHover"

export const TextStaggerHover = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement> & TextStaggerHoverProps
>(({ text, index, children, className, ...props }, ref) => {
  const { activeSlide, changeSlide } = useHoverSliderContext()
  const { characters } = splitText(text)
  const isActive = activeSlide === index
  const handleMouse = () => changeSlide(index)
  return (
    <span
      className={cn(
        "relative inline-block origin-bottom overflow-hidden",
        className
      )}
      {...props}
      ref={ref}
      onMouseEnter={handleMouse}
    >
      {characters.map((char, index) => (
        <span
          key={`${char}-${index}`}
          className="relative inline-block overflow-hidden"
        >
          <MotionConfig
            transition={{
              delay: index * 0.025,
              duration: 0.3,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <motion.span
              className="inline-block opacity-20"
              initial={{ y: "0%" }}
              animate={isActive ? { y: "-110%" } : { y: "0%" }}
            >
              {char}
              {char === " " && index < characters.length - 1 && <>&nbsp;</>}
            </motion.span>

            <motion.span
              className="absolute left-0 top-0 inline-block opacity-100"
              initial={{ y: "110%" }}
              animate={isActive ? { y: "0%" } : { y: "110%" }}
            >
              {char}
            </motion.span>
          </MotionConfig>
        </span>
      ))}
    </span>
  )
})
TextStaggerHover.displayName = "TextStaggerHover"

export const clipPathVariants = {
  visible: {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
  },
  hidden: {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0px)",
  },
}
export const HoverSliderImageWrap = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "grid  overflow-hidden [&>*]:col-start-1 [&>*]:col-end-1 [&>*]:row-start-1 [&>*]:row-end-1 [&>*]:size-full",
        className
      )}
      {...props}
    />
  )
})
HoverSliderImageWrap.displayName = "HoverSliderImageWrap"

export const HoverSliderImage = React.forwardRef<
  HTMLImageElement,
  HTMLMotionProps<"img"> & HoverSliderImageProps
>(({ index, imageUrl, children, className, ...props }, ref) => {
  const { activeSlide } = useHoverSliderContext()
  return (
    <motion.img
      className={cn("inline-block align-middle", className)}
      transition={{ ease: [0.33, 1, 0.68, 1], duration: 0.8 }}
      variants={clipPathVariants}
      animate={activeSlide === index ? "visible" : "hidden"}
      ref={ref}
      {...props}
    />
  )
})
HoverSliderImage.displayName = "HoverSliderImage"


// --- Demo ---
import { HoverSlider,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover } from "@/components/blocks/animated-slideshow"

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

export function HoverSliderDemo () {
    return (
        <HoverSlider className="min-h-svh place-content-center p-6 md:px-12 bg-[#faf9f5] text-[#3d3929]">
      <h3 className="mb-6 text-[rgb(201, 100, 66)] text-xs font-medium capitalize tracking-wide text-[#c96442]">
        / our services
      </h3>
      <div className="flex flex-wrap items-center justify-evenly gap-6 md:gap-12">
        <div className="flex  flex-col space-y-2 md:space-y-4   ">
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
            <div key={slide.id} className="  ">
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
Grid responsivo 3 colunas: Fiquei na duvida quanto a isso, como irá se encaixar no que ja temos ?

5. SOBRE A BMS
Section About:
You are given a task to integrate an existing React component in the codebase

The codebase should support:
- shadcn project structure  
- Tailwind CSS
- Typescript

If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.

Determine the default path for components and styles. 
If default path for components is not /components/ui, provide instructions on why it's important to create this folder
Copy-paste this component to /components/ui folder:
```tsx
duotone-team-roster.tsx
"use client"

import * as React from "react"

/*
 * Duotone Team Roster: a "meet the people" section. A heavy display headline
 * sits bottom-left on a burning colour field; beside it, the team hangs in
 * tall columns of portraits that drift slowly in opposite directions. Every
 * photo is pushed through one tritone (shadow, midtone, highlight) built from
 * the palette, so a roster shot on ten different phones reads as one set.
 *
 * The signature: point at, tab to or tap a portrait and it lifts out of the
 * wall, colour bleeds back into it, the rest of the wall sinks into the field,
 * and its small craft chip unfolds into a card with the name, role, one line
 * and a link. The columns hold still while you read.
 *
 * Content, photos, open roles, colours (four presets or your own), column
 * count, drift speed, type and height are all props. Below ~700px the columns
 * become one drifting strip above the headline. Reduced motion keeps the
 * columns staggered and still. A pause button stops the drift at any time.
 */

export type RosterPreset = "ember" | "cobalt" | "moss" | "mono"

export type RosterPalette = {
  /** Darkest colour: the edges of the field and the chips. */
  ground: string
  /** The field between the edge and the glow. */
  deep: string
  /** The hot centre of the field, and the tritone midtone. */
  hot: string
  /** The brightest light in the field. */
  glow: string
  /** Headline, chip text and the CTA fill. */
  ink: string
  /** Tritone shadow and highlight applied to every portrait. */
  shadow: string
  highlight: string
  /** Tritone midtone. Defaults to a paler mix of hot and highlight so prints lift off the field. */
  mid?: string
}

export type TeamMember = {
  name: string
  role: string
  /** Short label on the chip ("Colour", "Sound"). Defaults to the role. */
  craft?: string
  /** One line shown when the chip unfolds. */
  bio?: string
  /** Portrait URL. A monogram plate stands in when missing or broken. */
  photo?: string
  /** object-position for the portrait, e.g. "50% 30%". */
  focus?: string
  href?: string
  /** Link text in the unfolded card. Defaults to labels.memberLink. */
  linkLabel?: string
  /** Brightens (>1) or darkens (<1) this portrait before the tritone, for very dark or bright photos. */
  exposure?: number
}

export type OpenRole = {
  title: string
  href: string
  /** Chip label. Defaults to "Hiring". */
  craft?: string
  /** One line under the title. */
  note?: string
  /** Big word in the empty frame. Defaults to "You?". */
  mark?: string
  /** Link text in the unfolded card. Defaults to labels.roleLink. */
  linkLabel?: string
}

/** Every built-in string, for translation. */
export type RosterLabels = {
  pause: string
  play: string
  /** Accessible name of the portrait wall. */
  team: string
  /** Prefix read before an open role's title. */
  openRole: string
  /** Chip on an open-role frame without its own craft. */
  hiring: string
  roleLink: string
  memberLink: string
}

export const DEFAULT_LABELS: RosterLabels = {
  pause: "Pause",
  play: "Play",
  team: "Team",
  openRole: "Open role",
  hiring: "Hiring",
  roleLink: "See the role",
  memberLink: "Say hello",
}

export type RosterLink = { label: string; href: string }

export type DuotoneTeamRosterProps = {
  members?: TeamMember[]
  /** Empty frames placed among the portraits, each linking to a job. */
  openRoles?: OpenRole[]
  /** Small display word above the headline. */
  eyebrow?: string
  /** The headline. Use "
" to break lines; each line is fitted to the column. */
  title?: string
  intro?: string
  cta?: RosterLink | null
  secondaryCta?: RosterLink | null
  preset?: RosterPreset
  /** Overrides any colour of the preset. */
  palette?: RosterPaletteInput
  /** Portrait columns on wide screens (2 to 4). Tablets get 2; phones a strip. */
  columns?: number
  /** Seconds a column takes to drift past one portrait. Lower is faster. */
  driftSeconds?: number
  /** false (or driftSeconds <= 0) gives a still, scannable wall that grows with the team, headline pinned beside it. */
  drift?: boolean
  /** Section height on tablet and desktop. A definite length, never a percentage. */
  height?: string
  /** Display face for the headline, eyebrow and monograms. */
  fontFamily?: string
  /** Horizontal stretch of the display face (1 = as drawn). */
  stretch?: number
  uppercase?: boolean
  grain?: boolean
  /** Built-in strings (pause, play, team, openRole, hiring, roleLink, memberLink). */
  labels?: RosterLabelsInput
  className?: string
  /** Called when a portrait is clicked or opened with the keyboard. */
  onMemberSelect?: (member: TeamMember) => void
  /** A mouse click on a portrait follows its link (never a mailto:, which stays on the "Say hello" link). Default true. */
  clickFollowsLink?: boolean
}

// #region roster-logic
export const PRESETS = {
  ember: { ground: "#170403", deep: "#4f0d06", hot: "#ee7a1c", glow: "#ffb54a", ink: "#fff0c8", shadow: "#260604", highlight: "#ffe2ad" },
  cobalt: { ground: "#03061f", deep: "#0d1c6e", hot: "#2e57f5", glow: "#86a6ff", ink: "#eef1ff", shadow: "#050b33", highlight: "#d9e3ff" },
  moss: { ground: "#061008", deep: "#163519", hot: "#5d8a35", glow: "#c3d66e", ink: "#f3f6dd", shadow: "#08170b", highlight: "#eef3c4" },
  mono: { ground: "#090909", deep: "#262626", hot: "#8c8c8c", glow: "#e0e0e0", ink: "#fafafa", shadow: "#0d0d0d", highlight: "#f4f4f4" },
}

export function resolvePalette(preset: string, overrides: any): RosterPalette {
  const table: any = PRESETS
  const base = table[preset] || PRESETS.ember
  const out: any = Object.assign({}, base)
  if (overrides) for (const k of Object.keys(base)) if (overrides[k]) out[k] = overrides[k]
  return out
}

/** "#f80" or "#ff8800" to [r, g, b] in 0..1, for the SVG tritone tables. */
export function hexToUnit(hex: string) {
  let h = String(hex || "").trim().replace("#", "")
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return [0, 0, 0]
  return [0, 2, 4].map((i) => Math.round((parseInt(h.slice(i, i + 2), 16) / 255) * 1000) / 1000)
}

/** Mixes two hex colours, t = 0 gives a, t = 1 gives b. */
export function mixHex(a: string, b: string, t: number) {
  const x = hexToUnit(a)
  const y = hexToUnit(b)
  return "#" + [0, 1, 2].map((i) => Math.round((x[i] + (y[i] - x[i]) * t) * 255).toString(16).padStart(2, "0")).join("")
}

/** One feFuncR/G/B table per channel: shadow, midtone, highlight. */
export function tritoneTables(shadow: string, mid: string, highlight: string) {
  const s = hexToUnit(shadow)
  const m = hexToUnit(mid)
  const h = hexToUnit(highlight)
  return [0, 1, 2].map((c) => s[c] + " " + m[c] + " " + h[c])
}

export function initials(name: string) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return "?"
  const first = parts[0][0]
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ""
  return (first + last).toUpperCase()
}

/**
 * Deals the people (and open roles) into columns round-robin, so neighbours
 * differ, then pads short columns with repeats until each holds `minPerColumn`
 * so a drifting loop never shows a gap. Repeats are flagged `dup` and are
 * hidden from assistive tech. Open roles are spread through the deck.
 */
export function dealColumns(count: number, roleCount: number, columns: number, minPerColumn: number) {
  const cols = Math.max(1, Math.floor(columns) || 1)
  const deck: any[] = []
  for (let i = 0; i < count; i++) deck.push({ kind: "member", index: i })
  for (let r = 0; r < roleCount; r++) {
    const at = Math.min(deck.length, Math.round(((r + 1) * (count + roleCount)) / (roleCount + 1)) - 1 + r)
    deck.splice(Math.max(0, at), 0, { kind: "role", index: r })
  }
  const out: any[][] = []
  for (let c = 0; c < cols; c++) out.push([])
  deck.forEach((d, i) => out[i % cols].push({ kind: d.kind, index: d.index, dup: false }))
  if (!deck.length) return out
  // Pad from the far end of the column furthest away, so a repeat never sits
  // level with the same face in the next column.
  for (let c = 0; c < cols; c++) {
    let from = (c + Math.floor(cols / 2) + (cols % 2 ? 1 : 0)) % cols
    if (cols === 1) from = 0
    const pool = out[from].filter((e) => !e.dup).slice().reverse()
    const rest = deck.map((d) => ({ kind: d.kind, index: d.index, dup: false })).reverse()
    const candidates = pool.concat(rest)
    let k = 0
    let guard = 0
    while (out[c].length < minPerColumn && guard < candidates.length * 3) {
      const d = candidates[k % candidates.length]
      k++
      guard++
      const clash = out[c].some((e) => e.kind === d.kind && e.index === d.index)
      if (clash && guard < candidates.length) continue
      out[c].push({ kind: d.kind, index: d.index, dup: true })
    }
  }
  return out
}

/** Font size that makes the widest headline line fill `available` px. */
export function fitTitleSize(available: number, widestAt100: number, stretch: number, min: number, max: number) {
  if (!(available > 0) || !(widestAt100 > 0)) return min
  const size = (available / (widestAt100 * (stretch > 0 ? stretch : 1))) * 100
  return Math.max(min, Math.min(max, Math.floor(size * 10) / 10))
}

/** Layout for a container width: a strip on phones, 2 columns on tablets. */
export function layoutFor(width: number, columns: number) {
  if (width > 0 && width < 700) return 0
  const wanted = Math.max(2, Math.min(4, Math.round(columns) || 3))
  if (width > 0 && width < 1000) return 2
  return wanted
}

export function splitLines(title: string) {
  return String(title || "")
    .split("
")
    .map((l) => l.trim())
    .filter(Boolean)
}
// #endregion roster-logic

const U = "https://images.unsplash.com/"
const Q = "?auto=format&fit=crop&w=720&h=960&q=80"

export const DEFAULT_MEMBERS: TeamMember[] = [
  { name: "Priya Nair", role: "Supervising colourist", craft: "Colour", bio: "Grades every feature that leaves the building. Prefers film emulation to LUTs.", photo: U + "photo-1494790108377-be9c29b29330" + Q, focus: "50% 30%", href: "mailto:priya@foxglove-post.example" },
  { name: "Daniel Osei", role: "Head of sound", craft: "Sound", bio: "Mixes in Atmos, then checks every reel on a pair of tired laptop speakers.", photo: U + "photo-1507003211169-0a1dd7228f2d" + Q, focus: "50% 30%", href: "mailto:daniel@foxglove-post.example" },
  { name: "Ellie Marsh", role: "Offline editor", craft: "Edit", bio: "Cuts long-form documentary. Asks what the film is about before opening the timeline.", photo: U + "photo-1438761681033-6461ffad8d80" + Q, focus: "50% 35%", href: "mailto:ellie@foxglove-post.example" },
  { name: "Marcus Bell", role: "VFX supervisor", craft: "VFX", bio: "Fixes what the shoot could not: skies, rigs, the boom that dipped into frame.", photo: U + "photo-1500648767791-00dcc994a43e" + Q, focus: "50% 30%", href: "mailto:marcus@foxglove-post.example" },
  { name: "Hannah Cole", role: "Post producer", craft: "Production", bio: "Keeps schedules, budgets and deliverables honest from first call to final QC.", photo: U + "photo-1544005313-94ddf0286df2" + Q, focus: "50% 30%", href: "mailto:hannah@foxglove-post.example" },
  { name: "Graham Whitlock", role: "Online editor", craft: "Finishing", bio: "Conforms, masters and delivers to whatever spec a broadcaster invents next.", photo: U + "photo-1472099645785-5658abf4ff4e" + Q, focus: "50% 30%", href: "mailto:graham@foxglove-post.example" },
  { name: "Mira Kowalczyk", role: "Motion designer", craft: "Motion", bio: "Titles, maps and the end credits nobody notices until they are wrong.", photo: U + "photo-1517841905240-472988babdf9" + Q, focus: "50% 30%", href: "mailto:mira@foxglove-post.example" },
  { name: "Jules Okafor", role: "Dialogue editor", craft: "Dialogue", bio: "Rebuilds noisy location sound one syllable at a time.", photo: U + "photo-1506794778202-cad84cf45f1d" + Q, focus: "50% 30%", href: "mailto:jules@foxglove-post.example" },
  { name: "Sam Lindqvist", role: "Assistant colourist", craft: "Colour", bio: "Matches cameras, preps the grade and runs the dailies every morning.", photo: U + "photo-1502823403499-6ccfcf4fb453" + Q, focus: "50% 30%", href: "mailto:sam@foxglove-post.example" },
  { name: "Noa Brandt", role: "Studio manager", craft: "Studio", bio: "Runs the suites, the kit room and, under protest, the coffee rota.", photo: U + "photo-1524504388940-b1c1722653e1" + Q, focus: "50% 30%", href: "mailto:noa@foxglove-post.example" },
]

const useIsoLayoutEffect = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect

const DISPLAY_STACK = '"Arial Black", "Archivo Black", "Helvetica Neue", Inter, "Segoe UI", system-ui, sans-serif'

const css = `
.dtr{position:relative;isolation:isolate;overflow:hidden;width:100%;container-type:inline-size;color:var(--dtr-ink);background:var(--dtr-ground);font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased;--dtr-ease:cubic-bezier(.23,1,.32,1);--dtr-gap:14px;--dtr-pad:clamp(20px,3.2cqw,48px)}
.dtr *,.dtr *::before,.dtr *::after{box-sizing:border-box}
.dtr-field{position:absolute;inset:0;z-index:-2;background:radial-gradient(38cqw 46cqw at 0% 100%,var(--dtr-ground) 0%,color-mix(in srgb,var(--dtr-ground) 55%,var(--dtr-deep)) 72%,transparent 100%),radial-gradient(70% 62% at 34% 36%,var(--dtr-glow) 0%,var(--dtr-hot) 26%,color-mix(in srgb,var(--dtr-hot) 55%,var(--dtr-deep)) 48%,transparent 78%),radial-gradient(60% 90% at 78% 30%,color-mix(in srgb,var(--dtr-hot) 70%,var(--dtr-deep)) 0%,transparent 70%),linear-gradient(98deg,var(--dtr-ground) 0%,var(--dtr-deep) 16%,transparent 42%),linear-gradient(0deg,var(--dtr-ground) 0%,color-mix(in srgb,var(--dtr-deep) 85%,transparent) 30%,transparent 62%),var(--dtr-deep)}
.dtr-grain{position:absolute;inset:-50%;z-index:-1;pointer-events:none;opacity:.2;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.6 -.35'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");background-size:220px 220px}
.dtr-defs{position:absolute;width:0;height:0;overflow:hidden;pointer-events:none}
.dtr-in{position:relative;display:grid;grid-template-columns:minmax(0,42fr) minmax(0,58fr);height:100%}
.dtr[data-cols="2"] .dtr-in{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.dtr-copy{position:relative;z-index:5;isolation:isolate;grid-row:1;grid-column:1;pointer-events:none;display:flex;flex-direction:column;justify-content:flex-end;padding:var(--dtr-pad);padding-right:clamp(16px,2cqw,32px);min-width:0}
.dtr-title{position:relative;margin:0;text-shadow:0 .02em .14em color-mix(in srgb,var(--dtr-ground) 30%,transparent);font-family:var(--dtr-display);font-weight:900;font-synthesis:none;line-height:.84;letter-spacing:-.035em;color:var(--dtr-ink);font-size:var(--dtr-ts,clamp(56px,9cqw,200px));text-transform:var(--dtr-case)}
.dtr-eyebrow{display:block;font-size:.36em;line-height:1;letter-spacing:-.01em;margin:0 0 .16em .02em;transform:scaleX(var(--dtr-stretch));transform-origin:0 50%;white-space:nowrap}
.dtr-line{display:block;clip-path:inset(-30% -400% 0 -10%);padding-bottom:.04em;margin-bottom:-.04em}
.dtr-line>span{display:inline-block;white-space:nowrap;transform:scaleX(var(--dtr-stretch));transform-origin:0 50%}
.dtr-line>span>span{display:inline-block;animation:dtr-line-in 900ms var(--dtr-ease) both;animation-delay:calc(120ms + var(--i,0) * 50ms)}
.dtr-intro,.dtr-actions{pointer-events:auto}
.dtr-intro{margin:clamp(18px,2.2cqw,28px) 0 0;max-width:38ch;font-size:clamp(15px,1.15cqw,17px);line-height:1.55;color:color-mix(in srgb,var(--dtr-ink) 86%,transparent);text-wrap:pretty}
.dtr-actions{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px;margin-top:clamp(20px,2.4cqw,30px)}
.dtr-cta{position:relative;display:inline-flex;align-items:center;gap:12px;height:46px;padding:0 18px 0 20px;border-radius:3px;background:var(--dtr-ink);color:var(--dtr-ground);font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;overflow:hidden;transition:transform 160ms var(--dtr-ease),background-color 220ms ease;outline:none}
.dtr-cta::before{content:"";position:absolute;inset:0;background:var(--dtr-glow);clip-path:inset(0 100% 0 0);transition:clip-path 280ms var(--dtr-ease)}
.dtr-cta>span{position:relative;z-index:1}
.dtr-cta-label{position:relative;display:inline-block;overflow:hidden;height:1.2em;line-height:1.2em}
.dtr-cta-label>span{display:block;transition:transform 260ms var(--dtr-ease)}
.dtr-cta-arrow{display:inline-block;transition:transform 260ms var(--dtr-ease)}
.dtr-cta:active{transform:scale(.97)}
.dtr-cta:focus-visible::before{clip-path:inset(0 0 0 0)}
.dtr-cta:focus-visible,.dtr-link:focus-visible,.dtr-pause:focus-visible,.dtr-panel a:focus-visible{outline:2px solid var(--dtr-ink);outline-offset:3px}
.dtr-link{color:var(--dtr-ink);font-size:14px;font-weight:600;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px;transition:text-underline-offset 220ms var(--dtr-ease),opacity 200ms ease;outline:none}
.dtr-wall{position:relative;z-index:1;grid-row:1;grid-column:2;display:grid;grid-template-columns:repeat(var(--dtr-cols),minmax(0,1fr));gap:var(--dtr-gap);padding:0 var(--dtr-pad) 0 clamp(8px,1cqw,16px);height:100%;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 5%,#000 95%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 5%,#000 95%,transparent 100%)}
.dtr-col{position:relative;min-width:0;animation:dtr-rise 1100ms var(--dtr-ease) both;animation-delay:calc(var(--ci) * 90ms)}
.dtr-track{display:flex;flex-direction:column;will-change:transform;transition:translate 280ms var(--dtr-ease);animation:dtr-up var(--dtr-dur) linear infinite;animation-delay:var(--dtr-phase)}
.dtr-col[data-dir="down"] .dtr-track{animation-name:dtr-down}
.dtr[data-paused] .dtr-track,.dtr[data-active] .dtr-track,.dtr[data-offscreen] .dtr-track,.dtr-wall:focus-within .dtr-track,.dtr[data-paused] .dtr-strip-track,.dtr[data-active] .dtr-strip-track,.dtr[data-offscreen] .dtr-strip-track,.dtr-strip:focus-within .dtr-strip-track{animation-play-state:paused}
.dtr-card{position:relative;container:dtrcard/inline-size;margin:0 0 var(--dtr-gap);aspect-ratio:3/4;border-radius:3px;transition:transform 260ms var(--dtr-ease);-webkit-tap-highlight-color:transparent}
.dtr-card::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;box-shadow:0 2px 6px color-mix(in srgb,var(--dtr-ground) 40%,transparent),0 18px 44px -12px color-mix(in srgb,var(--dtr-ground) 85%,transparent);opacity:0;transition:opacity 260ms ease;pointer-events:none}
.dtr-photo{position:absolute;inset:0;overflow:hidden;border-radius:3px;background:var(--dtr-deep);transition:opacity 260ms ease,filter 260ms ease}
.dtr-photo img{position:absolute;inset:0;display:block;width:100%;height:100%;max-width:none;object-fit:cover;transition:transform 300ms var(--dtr-ease)}
.dtr-photo img{transform-origin:50% 22%}
.dtr-card[data-on] .dtr-photo img{transform:scale(1.05)}
.dtr-hit{position:absolute;inset:0;z-index:1;margin:0;padding:0;border:0;border-radius:3px;background:transparent;cursor:default;outline:none;-webkit-tap-highlight-color:transparent}
.dtr-card[data-click] .dtr-hit{cursor:pointer}
.dtr-hit:focus-visible{box-shadow:0 0 0 2px var(--dtr-ground),0 0 0 4px var(--dtr-ink)}
.dtr-true{opacity:0;transition:opacity 300ms ease}
.dtr-plate{position:absolute;inset:0;display:grid;place-items:center;background:radial-gradient(90% 70% at 50% 35%,var(--dtr-hot),var(--dtr-deep) 70%,var(--dtr-ground));font-family:var(--dtr-display);font-weight:900;color:var(--dtr-ink);font-size:clamp(40px,7cqw,96px);letter-spacing:-.04em}
.dtr-plate span{transform:scaleX(var(--dtr-stretch));transition:transform 300ms var(--dtr-ease)}
.dtr-card[data-on] .dtr-plate span{transform:translateY(-.95em) scaleX(var(--dtr-stretch)) scale(.82)}
.dtr-plate{grid-template-rows:1fr auto 1fr}.dtr-plate span{grid-row:2}
.dtr-plate em{transition:opacity 160ms ease;grid-row:3;align-self:start;margin-top:.9em;max-width:80%;font:700 12px/1.35 ui-sans-serif,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;font-style:normal;text-align:center;color:color-mix(in srgb,var(--dtr-ink) 78%,transparent)}
.dtr-role .dtr-plate{background:repeating-linear-gradient(135deg,transparent 0 10px,color-mix(in srgb,var(--dtr-ink) 9%,transparent) 10px 11px),radial-gradient(90% 70% at 50% 30%,color-mix(in srgb,var(--dtr-hot) 70%,var(--dtr-deep)),var(--dtr-ground) 85%);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--dtr-ink) 28%,transparent);font-size:clamp(34px,5.2cqw,76px)}
.dtr-card{--dtr-ct:calc(100% - 26px);--dtr-cr:calc(100% - var(--dtr-cw));--dtr-cb:0px;--dtr-cl:0px}
.dtr-chip,.dtr-panel{position:absolute;left:12px;bottom:12px;background:color-mix(in srgb,var(--dtr-ground) 95%,transparent);color:var(--dtr-ink);border-radius:3px}
.dtr-chip{padding:8px 10px 7px;font-size:11px;font-weight:700;line-height:1;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;max-width:calc(100% - 24px);overflow:hidden;text-overflow:ellipsis;transition:opacity 160ms ease}
.dtr-panel{z-index:2;right:12px;max-height:calc(100% - 24px);overflow:hidden;padding:10px 12px 11px;clip-path:inset(var(--dtr-ct) var(--dtr-cr) var(--dtr-cb) var(--dtr-cl) round 3px);opacity:0;visibility:hidden;transition:clip-path 200ms var(--dtr-ease),opacity 100ms ease 120ms,visibility 0s linear 220ms;pointer-events:none}
.dtr-col:first-child .dtr-chip{left:auto;right:12px}
.dtr-col:first-child .dtr-card{--dtr-cr:0px;--dtr-cl:calc(100% - var(--dtr-cw))}

.dtr-name{margin:0;font-size:clamp(15px,7cqw,19px);font-weight:800;line-height:1.15;letter-spacing:-.01em}
.dtr-roleline{margin:3px 0 0;font-size:13px;line-height:1.35;color:color-mix(in srgb,var(--dtr-ink) 78%,transparent)}
.dtr-bio{margin:6px 0 0;font-size:13px;line-height:1.4;color:color-mix(in srgb,var(--dtr-ink) 90%,transparent)}
.dtr-panel a{display:inline-flex;align-items:center;gap:6px;margin-top:8px;color:var(--dtr-ink);font-size:13px;font-weight:700;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;outline:none}
.dtr-panel a span{display:inline-block;transition:transform 260ms var(--dtr-ease)}
.dtr-card[data-on]{z-index:3;transform:translateY(-6px) scale(1.02)}
.dtr-card[data-on]::after{opacity:1}
.dtr-card[data-on] .dtr-true{opacity:.72}
.dtr-card[data-on] .dtr-chip,.dtr-card[data-on] .dtr-plate em{opacity:0;transition-duration:90ms}
.dtr-card[data-on] .dtr-panel{clip-path:inset(0 0 0 0 round 3px);opacity:1;visibility:visible;pointer-events:auto;transition:clip-path 300ms var(--dtr-ease),opacity 60ms ease,visibility 0s}
.dtr-title{transform-origin:0 100%;transition:transform 300ms var(--dtr-ease)}
.dtr[data-active-col="0"] .dtr-title{transform:scale(.84)}
.dtr[data-active] .dtr-card:not([data-on]) .dtr-photo{opacity:.42;filter:saturate(.7)}
.dtr[data-active] .dtr-card:not([data-on]) .dtr-chip{opacity:.5}
.dtr-pause{position:absolute;right:var(--dtr-pad);bottom:14px;z-index:6;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--dtr-ink) 32%,transparent);display:inline-flex;align-items:center;gap:8px;height:32px;padding:0 12px;border:0;border-radius:3px;background:color-mix(in srgb,var(--dtr-ground) 88%,transparent);color:var(--dtr-ink);font:700 11px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:transform 160ms var(--dtr-ease),background-color 200ms ease;outline:none}
.dtr-pause:active{transform:scale(.96)}
.dtr-pause i{display:inline-block;width:8px;height:9px;border-left:3px solid currentColor;border-right:3px solid currentColor}
.dtr[data-paused] .dtr-pause i{border-right:0;border-left:8px solid currentColor;border-top:4.5px solid transparent;border-bottom:4.5px solid transparent;width:0;height:0}
.dtr-strip{display:none}
.dtr[data-mode="strip"] .dtr-in{display:flex;flex-direction:column;height:auto}
.dtr[data-mode="strip"] .dtr-wall{display:none}
.dtr[data-mode="strip"] .dtr-strip{display:block;position:relative;order:-1;overflow:hidden;padding:20px 0 4px;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 6%,#000 94%,transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 6%,#000 94%,transparent 100%)}
.dtr-strip-track{display:flex;width:max-content;padding-left:20px;will-change:transform;transition:translate 280ms var(--dtr-ease);animation:dtr-left var(--dtr-sdur) linear infinite}
.dtr-strip .dtr-card{width:clamp(170px,56cqw,250px);margin:0 10px 0 0;flex:none}
.dtr[data-mode="strip"] .dtr-copy{padding:18px 20px 28px}
.dtr[data-mode="strip"] .dtr-pause{position:static;margin-left:auto}
.dtr[data-static] .dtr-track{animation:none}
.dtr[data-static] .dtr-wall{height:auto;padding-top:var(--dtr-pad);padding-bottom:var(--dtr-pad);-webkit-mask-image:none;mask-image:none}
.dtr[data-static] .dtr-col:nth-child(2){padding-top:clamp(32px,6cqw,96px)}
.dtr[data-static] .dtr-col:nth-child(3){padding-top:clamp(16px,3cqw,48px)}
.dtr[data-static] .dtr-col:nth-child(4){padding-top:clamp(48px,8cqw,128px)}
.dtr[data-static] .dtr-in{height:auto;align-items:start}
.dtr[data-static] .dtr-copy{position:sticky;top:0;height:var(--dtr-h);min-height:600px}
.dtr[data-static][data-mode="strip"] .dtr-copy{position:relative;height:auto;min-height:0}
.dtr[data-static] .dtr-strip{overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.dtr[data-static] .dtr-strip-track{animation:none;padding-right:20px}
.dtr[data-static] .dtr-strip .dtr-card{scroll-snap-align:start}
@container dtrcard (max-width:229px){.dtr-bio{display:none}.dtr-panel{padding:9px 10px 10px}}
@keyframes dtr-up{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,-50%,0)}}
@keyframes dtr-down{from{transform:translate3d(0,-50%,0)}to{transform:translate3d(0,0,0)}}
@keyframes dtr-left{from{transform:translate3d(0,0,0)}to{transform:translate3d(calc(-50% + 10px),0,0)}}
@keyframes dtr-rise{from{opacity:0;transform:translate3d(0,56px,0)}to{opacity:1;transform:none}}
@keyframes dtr-line-in{from{transform:translate3d(0,104%,0)}to{transform:none}}
@media (hover:hover) and (pointer:fine){
.dtr-cta:hover::before{clip-path:inset(0 0 0 0)}
.dtr-cta:hover .dtr-cta-label>span{transform:translateY(-100%)}
.dtr-cta:hover .dtr-cta-arrow{transform:translateX(4px)}
.dtr-link:hover{text-underline-offset:8px}
.dtr-panel a:hover span{transform:translate(2px,-2px)}
.dtr-pause:hover{background:var(--dtr-ground)}
}
@media (prefers-reduced-motion:reduce){
.dtr-track,.dtr-strip-track{animation:none;transform:translate3d(0,calc(-50% * var(--dtr-rest,0)),0)}
.dtr-strip-track{transform:none}
.dtr-col,.dtr-line>span>span{animation:none}
.dtr-card,.dtr-panel,.dtr-cta-label>span,.dtr-cta-arrow{transition-duration:1ms}
.dtr-card[data-on],.dtr-card[data-on] .dtr-photo img{transform:none}
.dtr-title{transition-duration:1ms}
.dtr-pause{display:none}
}
`

type Slot =
  | { key: string; kind: "member"; member: TeamMember; dup: boolean }
  | { key: string; kind: "role"; role: OpenRole; dup: boolean }

/** Nudges a drifting column (or the phone strip) so a focused card is fully visible. */
function bringIntoView(card: HTMLElement) {
  const frame = card.closest(".dtr-wall, .dtr-strip") as HTMLElement | null
  const track = card.closest(".dtr-track, .dtr-strip-track") as HTMLElement | null
  if (!frame || !track) return
  const f = frame.getBoundingClientRect()
  const r = card.getBoundingClientRect()
  const vertical = track.classList.contains("dtr-track")
  // Start from where the track is right now (it may still be easing back).
  const now = getComputedStyle(track).translate
  const parts = !now || now === "none" ? ["0", "0"] : now.split(" ")
  let x = parseFloat(parts[0]) || 0
  let y = parseFloat(parts[1] || "0") || 0
  const m = 24
  if (vertical) {
    if (r.top < f.top + m) y += f.top + m - r.top
    else if (r.bottom > f.bottom - m) y -= r.bottom - (f.bottom - m)
  } else {
    if (r.left < f.left + m) x += f.left + m - r.left
    else if (r.right > f.right - m) x -= r.right - (f.right - m)
  }
  track.style.translate = Math.round(x) + "px " + Math.round(y) + "px"
}

/** Lets the track ease back into its loop once focus moves on. */
function releaseNudge(card: HTMLElement) {
  const track = card.closest(".dtr-track, .dtr-strip-track") as HTMLElement | null
  if (track) track.style.translate = ""
}

function Portrait(props: {
  slot: Slot
  on: boolean
  filterId: string
  labels: RosterLabels
  onEnter: (key: string) => void
  onLeave: (key: string) => void
  onToggle: (key: string) => void
  onSelect?: (member: TeamMember) => void
  follows: boolean
}) {
  const { slot, on, filterId, labels, onEnter, onLeave, onToggle, onSelect, follows } = props
  const [failed, setFailed] = React.useState(false)
  const pointer = React.useRef("mouse")
  const panelId = "p" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const hidden = slot.dup
  const isRole = slot.kind === "role"
  const member = slot.kind === "member" ? slot.member : null
  const role = slot.kind === "role" ? slot.role : null
  const craft = member ? member.craft || member.role : role ? role.craft || labels.hiring : ""
  const label = member ? member.name + ", " + member.role : role ? labels.openRole + ": " + role.title : ""
  const photo = member && member.photo && !failed ? member.photo : ""
  const href = member ? member.href : role ? role.href : undefined
  const linkLabel = member ? member.linkLabel || labels.memberLink : (role && role.linkLabel) || labels.roleLink
  const exposure = member && member.exposure && member.exposure > 0 ? member.exposure : 1
  const focus = (member && member.focus) || "50% 22%"
  const followable = follows && Boolean(href) && !/^mailto:/i.test(String(href))
  const clickable = Boolean((member && onSelect) || followable)

  const follow = (card: HTMLElement) => {
    const a = card.querySelector(".dtr-panel a") as HTMLAnchorElement | null
    if (a) a.click()
  }

  return (
    <div
      className={"dtr-card" + (isRole ? " dtr-role" : "")}
      data-on={on ? "" : undefined}
      data-click={clickable ? "" : undefined}
      aria-hidden={hidden ? true : undefined}
      style={{ ["--dtr-cw" as any]: Math.min(26, craft.length) * 0.74 + 2.2 + "em" }}
      onPointerDown={(e) => {
        pointer.current = e.pointerType
      }}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return
        // A card cut off by the frame slides fully into view (it stays under the pointer).
        bringIntoView(e.currentTarget)
        onEnter(slot.key)
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return
        onLeave(slot.key)
        if (!e.currentTarget.contains(document.activeElement)) releaseNudge(e.currentTarget)
      }}
      onBlur={(e) => {
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return
        onLeave(slot.key)
        releaseNudge(e.currentTarget)
      }}
    >
      <div className="dtr-photo">
        {photo ? (
          <>
            <img
              className="dtr-duo"
              src={photo}
              alt=""
              width={720}
              height={960}
              loading="lazy"
              decoding="async"
              draggable={false}
              style={{
                filter: (exposure !== 1 ? "brightness(" + exposure + ") " : "") + "url(#" + filterId + ")",
                objectPosition: focus,
              }}
              onError={() => setFailed(true)}
            />
            <img
              className="dtr-true"
              src={photo}
              alt=""
              width={720}
              height={960}
              loading="lazy"
              decoding="async"
              draggable={false}
              style={{ objectPosition: focus }}
            />
          </>
        ) : (
          <div className="dtr-plate" aria-hidden="true">
            <span>{member ? initials(member.name) : (role && role.mark) || "You?"}</span>
            {role ? <em>{role.title}</em> : null}
          </div>
        )}
      </div>
      <span className="dtr-chip" aria-hidden="true">
        {craft}
      </span>
      <button
        type="button"
        className="dtr-hit"
        tabIndex={hidden ? -1 : 0}
        aria-label={label}
        aria-expanded={hidden ? undefined : on}
        aria-controls={panelId}
        onFocus={(e) => {
          // Pointer focus is handled by hover and tap; keyboard focus unfolds here.
          if (!e.currentTarget.matches(":focus-visible")) return
          onEnter(slot.key)
          bringIntoView(e.currentTarget.parentElement as HTMLElement)
        }}
        onClick={(e) => {
          const card = e.currentTarget.parentElement as HTMLElement
          if (member && onSelect) onSelect(member)
          if (e.detail === 0) {
            // Keyboard: Enter opens the card, a second Enter moves to its link.
            if (!on) {
              onEnter(slot.key)
              bringIntoView(card)
            } else {
              const a = card.querySelector(".dtr-panel a") as HTMLElement | null
              if (a) a.focus()
            }
            return
          }
          if (pointer.current === "mouse") {
            if (followable) follow(card)
            return
          }
          if (!on) bringIntoView(card)
          onToggle(slot.key)
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") onLeave(slot.key)
        }}
      />
      <div
        className="dtr-panel"
        id={panelId}
        aria-hidden={on ? undefined : true}
        onKeyDown={(e) => {
          if (e.key !== "Escape") return
          const btn = e.currentTarget.parentElement?.querySelector(".dtr-hit") as HTMLElement | null
          if (btn) btn.focus()
          onLeave(slot.key)
        }}
      >
        <p className="dtr-name">{member ? member.name : role ? role.title : ""}</p>
        {member || (role && role.note) ? <p className="dtr-roleline">{member ? member.role : role ? role.note : ""}</p> : null}
        {member && member.bio ? <p className="dtr-bio">{member.bio}</p> : null}
        {href ? (
          <a href={href} tabIndex={hidden || !on ? -1 : 0}>
            {linkLabel} <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </div>
    </div>
  )
}

export default function DuotoneTeamRoster({
  members = DEFAULT_MEMBERS,
  openRoles = [],
  eyebrow = "Meet",
  title = "The
crew",
  intro = "Ten editors, colourists and sound people finishing features, series and ads in a converted print works in Leeds.",
  cta = { label: "Start a project", href: "#contact" },
  secondaryCta = null,
  preset = "ember",
  palette,
  columns = 3,
  driftSeconds = 9,
  drift = true,
  height = "100svh",
  fontFamily = DISPLAY_STACK,
  stretch = 1.16,
  uppercase = true,
  grain = true,
  labels,
  className = "",
  onMemberSelect,
  clickFollowsLink = true,
}: DuotoneTeamRosterProps) {
  const pal = resolvePalette(preset, palette)
  const text: RosterLabels = { ...DEFAULT_LABELS, ...(labels || {}) }
  const rawId = React.useId()
  const uid = "dtr" + rawId.replace(/[^a-zA-Z0-9]/g, "")
  const filterId = uid + "-tone"
  const titleId = uid + "-title"
  const rootRef = React.useRef(null as HTMLElement | null)
  const copyRef = React.useRef(null as HTMLDivElement | null)
  const titleRef = React.useRef(null as HTMLHeadingElement | null)
  const [cols, setCols] = React.useState(layoutFor(0, columns))
  const [titleSize, setTitleSize] = React.useState(0)
  const [active, setActive] = React.useState(null as string | null)
  const [paused, setPaused] = React.useState(false)
  const [outOfView, setOutOfView] = React.useState(false)
  const [tabHidden, setTabHidden] = React.useState(false)
  const offscreen = outOfView || tabHidden

  const lines = splitLines(title)
  // The shadow end is lifted toward the field so dark skin and dark clothes keep their detail.
  const mid = (palette && palette.mid) || mixHex(pal.hot, pal.highlight, 0.35)
  const tables = tritoneTables(mixHex(pal.shadow, pal.deep, 0.4), mid, mixHex(pal.highlight, pal.ink, 0.5))
  const still = !drift || !(driftSeconds > 0)
  const copies = still ? [0] : [0, 1]
  const [minPer, setMinPer] = React.useState(4)
  const plan = React.useMemo(
    () => dealColumns(members.length, openRoles.length, cols || 1, cols && !still ? minPer : 0),
    [members.length, openRoles.length, cols, minPer, still],
  )

  const slotFor = (e: { kind: string; index: number; dup: boolean }, prefix: string): Slot =>
    e.kind === "role"
      ? { key: prefix, kind: "role", role: openRoles[e.index], dup: e.dup }
      : { key: prefix, kind: "member", member: members[e.index], dup: e.dup }

  // Measure the container: choose the layout and fit the headline to its column.
  useIsoLayoutEffect(() => {
    const root = rootRef.current
    const copy = copyRef.current
    const head = titleRef.current
    if (!root || !copy || !head) return
    const fit = () => {
      const w = root.getBoundingClientRect().width
      const next = layoutFor(w, columns)
      setCols((c) => (c === next ? c : next))
      const spans = head.querySelectorAll(".dtr-line > span")
      let widest = 0
      const cur = parseFloat(getComputedStyle(head).fontSize) || 100
      spans.forEach((s) => {
        widest = Math.max(widest, (s as HTMLElement).offsetWidth)
      })
      const widestAt100 = (widest / cur) * 100
      const cs = getComputedStyle(copy)
      const avail = copy.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      const h = root.getBoundingClientRect().height
      const strip = next === 0
      // Enough portraits per column that one loop is taller than the wall.
      if (next > 0) {
        const wallW = root.getBoundingClientRect().width * (next === 2 ? 0.5 : 0.58)
        const cardH = ((wallW - 14 * (next + 1)) / next) * (4 / 3) + 14
        const need = Math.max(3, Math.ceil(h / Math.max(80, cardH)))
        setMinPer((m) => (m === need ? m : need))
      }
      const maxByHeight = strip ? 200 : Math.max(56, (h * 0.52) / Math.max(1, lines.length + 0.45))
      // On the wall layout the widest line runs on into the first column of portraits, like a poster.
      const overhang = strip ? 1 : 1.18
      setTitleSize(fitTitleSize(avail * overhang, widestAt100, stretch, 40, Math.min(280, maxByHeight)))
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(root)
    return () => ro.disconnect()
  }, [columns, stretch, title, fontFamily, uppercase, lines.length])

  // Stop drifting while nobody can see it.
  React.useEffect(() => {
    const root = rootRef.current
    if (!root || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(([entry]) => setOutOfView(!entry.isIntersecting), { threshold: 0 })
    io.observe(root)
    const vis = () => setTabHidden(document.hidden)
    document.addEventListener("visibilitychange", vis)
    return () => {
      io.disconnect()
      document.removeEventListener("visibilitychange", vis)
    }
  }, [])

  const onEnter = React.useCallback((key: string) => setActive(key), [])
  const onLeave = React.useCallback((key: string) => setActive((a) => (a === key ? null : a)), [])
  const onToggle = React.useCallback((key: string) => setActive((a) => (a === key ? null : key)), [])

  // Tap outside an unfolded card folds it again.
  React.useEffect(() => {
    if (!active) return
    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return
      const t = e.target as HTMLElement | null
      if (!t || !t.closest || !t.closest(".dtr-card")) setActive(null)
    }
    document.addEventListener("pointerdown", down)
    return () => document.removeEventListener("pointerdown", down)
  }, [active])

  const rootStyle = {
    ["--dtr-ground" as any]: pal.ground,
    ["--dtr-deep" as any]: pal.deep,
    ["--dtr-hot" as any]: pal.hot,
    ["--dtr-glow" as any]: pal.glow,
    ["--dtr-ink" as any]: pal.ink,
    ["--dtr-display" as any]: fontFamily,
    ["--dtr-stretch" as any]: String(stretch),
    ["--dtr-case" as any]: uppercase ? "uppercase" : "none",
    ["--dtr-cols" as any]: String(cols || 1),
    ["--dtr-ts" as any]: titleSize ? titleSize + "px" : undefined,
    ["--dtr-sdur" as any]: Math.max(8, (members.length + openRoles.length) * Math.max(1, driftSeconds) * 0.55) + "s",
    ["--dtr-h" as any]: height,
    height: cols === 0 || still ? "auto" : height,
    minHeight: cols === 0 ? undefined : still ? height : "600px",
  } as React.CSSProperties

  const pauseButton = (
    <button
      type="button"
      className="dtr-pause"
      aria-pressed={paused}
      onClick={() => setPaused((p) => !p)}
    >
      <i aria-hidden="true" />
      {paused ? text.play : text.pause}
    </button>
  )

  const phases = [0, 0.38, 0.71, 0.18]

  return (
    <section
      ref={rootRef}
      className={"dtr " + className}
      style={rootStyle}
      aria-labelledby={titleId}
      data-mode={cols === 0 ? "strip" : "columns"}
      data-cols={cols || undefined}
      data-active={active ? "" : undefined}
      data-active-col={active && cols !== 0 ? active.split("-")[0] : undefined}
      data-paused={paused ? "" : undefined}
      data-static={still ? "" : undefined}
      data-offscreen={offscreen ? "" : undefined}
    >
      <style>{css}</style>
      <svg className="dtr-defs" aria-hidden="true" focusable="false">
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0 0.13 0.5 0.9 1" />
            <feFuncG type="table" tableValues="0 0.13 0.5 0.9 1" />
            <feFuncB type="table" tableValues="0 0.13 0.5 0.9 1" />
          </feComponentTransfer>
          <feComponentTransfer>
            <feFuncR type="table" tableValues={tables[0]} />
            <feFuncG type="table" tableValues={tables[1]} />
            <feFuncB type="table" tableValues={tables[2]} />
          </feComponentTransfer>
        </filter>
      </svg>
      <div className="dtr-field" aria-hidden="true" />
      {grain ? <div className="dtr-grain" aria-hidden="true" /> : null}
      {cols !== 0 && !still ? pauseButton : null}

      <div className="dtr-in">
        <div className="dtr-copy" ref={copyRef}>
          <h2 className="dtr-title" id={titleId} ref={titleRef}>
            {eyebrow ? <span className="dtr-eyebrow">{eyebrow} </span> : null}
            {lines.map((l, i) => (
              <span className="dtr-line" key={i} style={{ ["--i" as any]: i }}>
                <span>
                  <span>{l}</span>
                </span>
                {i < lines.length - 1 ? " " : null}
              </span>
            ))}
          </h2>
          {intro ? <p className="dtr-intro">{intro}</p> : null}
          {cta || secondaryCta ? (
            <div className="dtr-actions">
              {cta ? (
                <a className="dtr-cta" href={cta.href}>
                  <span className="dtr-cta-label">
                    <span>{cta.label}</span>
                    <span aria-hidden="true">{cta.label}</span>
                  </span>
                  <span className="dtr-cta-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              ) : null}
              {secondaryCta ? (
                <a className="dtr-link" href={secondaryCta.href}>
                  {secondaryCta.label}
                </a>
              ) : null}
              {cols === 0 && !still ? pauseButton : null}
            </div>
          ) : null}
        </div>

        {cols === 0 ? (
          <div className="dtr-strip" role="group" aria-label={text.team}>
            <div className="dtr-strip-track">
              {copies.map((copy) =>
                plan[0].map((e, i) => {
                  const slot = slotFor({ ...e, dup: e.dup || copy === 1 }, "s" + copy + "-" + i)
                  return (
                    <Portrait
                      key={slot.key}
                      slot={slot}
                      on={active === slot.key}
                      filterId={filterId}
                      labels={text}
                      onEnter={onEnter}
                      onLeave={onLeave}
                      onToggle={onToggle}
                      onSelect={onMemberSelect}
                      follows={clickFollowsLink}
                    />
                  )
                }),
              )}
            </div>
          </div>
        ) : (
          <div className="dtr-wall" role="group" aria-label={text.team}>
            {plan.map((col, c) => {
              const dur = Math.max(6, col.length * Math.max(1, driftSeconds))
              const phase = phases[c % phases.length]
              return (
                <div
                  className="dtr-col"
                  key={c}
                  data-dir={c % 2 ? "down" : "up"}
                  style={{
                    ["--ci" as any]: c,
                    ["--dtr-dur" as any]: dur + "s",
                    ["--dtr-phase" as any]: -(dur * phase) + "s",
                    ["--dtr-rest" as any]: c % 2 ? 1 - phase : phase,
                  }}
                >
                  <div className="dtr-track">
                    {copies.map((copy) =>
                      col.map((e, i) => {
                        const slot = slotFor({ ...e, dup: e.dup || copy === 1 }, c + "-" + copy + "-" + i)
                        return (
                          <div key={slot.key}>
                            <Portrait
                              slot={slot}
                              on={active === slot.key}
                              filterId={filterId}
                              labels={text}
                              onEnter={onEnter}
                              onLeave={onLeave}
                              onToggle={onToggle}
                              onSelect={onMemberSelect}
                              follows={clickFollowsLink}
                            />
                          </div>
                        )
                      }),
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

// Declared after the JSX: the 21st CLI tokenizer hangs on generics before it.
export type RosterPaletteInput = Partial<RosterPalette>
export type RosterLabelsInput = Partial<RosterLabels>


demo.tsx
import DuotoneTeamRoster from "@/components/ui/duotone-team-roster"

export default function DuotoneTeamRosterDemo() {
  return (
    <div className="w-full">
      <DuotoneTeamRoster />
    </div>
  )
}

```

Implementation Guidelines
 1. Analyze the component structure and identify all required dependencies
 2. Review the component's argumens and state
 3. Identify any required context providers or hooks and install them
 4. Questions to Ask
 - What data/props will be passed to this component?
 - Are there any specific state management requirements?
 - Are there any required assets (images, icons, etc.)?
 - What is the expected responsive behavior?
 - What is the best place to use this component in the app?

Steps to integrate
 0. Copy paste all the code above in the correct directories
 1. Install external dependencies
 2. Fill image assets with Unsplash stock images you know exist
 3. Use lucide-react icons for svgs or logos if component requires them

Entrada com motion → Framer Motion fadeInUp: descarte, a seção about tem um quase layout proprio.

6 FAQ
Accordion animado: 
---
title: Accordion
description: A vertically stacked set of interactive headings that each reveal a section of content.
base: base
component: true
links:
  doc: https://base-ui.com/react/components/accordion
  api: https://base-ui.com/react/components/accordion#api-reference
---

<ComponentPreview
  styleName="base-nova"
  name="accordion-demo"
  align="start"
  previewClassName="*:data-[slot=accordion]:max-w-sm h-[300px]"
/>

## Installation

<CodeTabs>

<TabsList>
  <TabsTrigger value="cli">Command</TabsTrigger>
  <TabsTrigger value="manual">Manual</TabsTrigger>
</TabsList>

<TabsContent value="cli">

```bash
npx shadcn@latest add accordion
```

</TabsContent>

<TabsContent value="manual">

<Steps className="mb-0 pt-2">

<Step>Install the following dependencies:</Step>

```bash
npm install @base-ui/react
```

<Step>Copy and paste the following code into your project.</Step>

<ComponentSource
  name="accordion"
  title="components/ui/accordion.tsx"
  styleName="base-nova"
/>

<Step>Update the import paths to match your project setup.</Step>

</Steps>

</TabsContent>

</CodeTabs>

## Usage

```tsx showLineNumbers
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
```

```tsx showLineNumbers
<Accordion defaultValue={["item-1"]}>
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>
      Yes. It adheres to the WAI-ARIA design pattern.
    </AccordionContent>
  </AccordionItem>
</Accordion>
```

## Composition

Use the following composition to build an `Accordion`:

```text
Accordion
├── AccordionItem
│   ├── AccordionTrigger
│   └── AccordionContent
└── AccordionItem
    ├── AccordionTrigger
    └── AccordionContent
```

## Basic

A basic accordion that shows one item at a time. The first item is open by default.

<ComponentPreview
  styleName="base-nova"
  name="accordion-basic"
  align="start"
  previewClassName="*:data-[slot=accordion]:max-w-sm h-[300px]"
/>

## Multiple

Use the `multiple` prop to allow multiple items to be open at the same time.

<ComponentPreview
  styleName="base-nova"
  name="accordion-multiple"
  align="start"
  previewClassName="*:data-[slot=accordion]:max-w-sm h-[450px]"
/>

## Disabled

Use the `disabled` prop on `AccordionItem` to disable individual items.

<ComponentPreview
  styleName="base-nova"
  name="accordion-disabled"
  align="start"
  previewClassName="*:data-[slot=accordion]:max-w-sm h-[300px]"
/>

## Borders

Add `border` to the `Accordion` and `border-b last:border-b-0` to the `AccordionItem` to add borders to the items.

<ComponentPreview
  styleName="base-nova"
  name="accordion-borders"
  align="start"
  previewClassName="*:data-[slot=accordion]:max-w-sm h-[300px]"
/>

## Card

Wrap the `Accordion` in a `Card` component.

<ComponentPreview
  styleName="base-nova"
  name="accordion-card"
  align="start"
  previewClassName="*:data-[slot=accordion]:max-w-sm h-[435px]"
/>

## RTL

To enable RTL support in shadcn/ui, see the [RTL configuration guide](/docs/rtl).

<ComponentPreview
  styleName="base-nova"
  name="accordion-rtl"
  align="start"
  direction="rtl"
/>

## API Reference

See the [Base UI](https://base-ui.com/react/components/accordion#api-reference) documentation for more information.

- Fundo desse FAQ Será um bg dark design com textura leve e no cabeçário uma Light bar, com design branco
  "use client";
import React from "react";
import { motion } from "framer-motion";
import { LampContainer } from "@/components/ui/lamp";

export function LampDemo() {
  return (
    <LampContainer>
      <motion.h1
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-8 bg-gradient-to-br from-slate-300 to-slate-500 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl"
      >
        Build lamps <br /> the right way
      </motion.h1>
    </LampContainer>
  );
}

O BG do FAQ será nessas referências de cores: https://br.pinterest.com/pin/721350065365408965/ https://br.pinterest.com/pin/721350065365408960/

Schema FAQPage JSON-LD: não defini nada.

7. FOOTER



