"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Briefcase,
  Clock,
  Layers,
  Info,
  HelpCircle,
  Menu,
  X,
  MessageCircle,
} from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { WHATSAPP_URL } from "@/lib/constants"

interface NavItem {
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

const NavLink = ({
  href,
  icon: Icon,
  label,
  onClick,
}: NavItem & { onClick?: () => void }) => (
  <Link
    href={href}
    onClick={onClick}
    className="group flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-white/80 transition-colors hover:text-white"
  >
    <Icon className="h-4 w-4 opacity-70 group-hover:opacity-100 group-hover:text-[#FD0002] transition-colors" />
    <span>{label}</span>
  </Link>
)

const BG_COLOR = "#101319"

export function NotchNavbar({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const leftItems: NavItem[] = [
    { label: "Portfólio", href: "#portfolio", icon: Briefcase },
    { label: "Jornada",   href: "#jornada",   icon: Clock },
    { label: "Serviços",  href: "#servicos",  icon: Layers },
  ]

  const rightItems: NavItem[] = [
    { label: "Sobre", href: "#sobre", icon: Info },
    { label: "FAQ",   href: "#faq",   icon: HelpCircle },
  ]

  const allItems = [...leftItems, ...rightItems]

  /* ── Shared clip-fill color ── */
  const fill = BG_COLOR

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex h-16 px-0 ${className}`}
        {...props}
      >
        {/* Left sidebar */}
        <div
          className="relative z-20 h-10 min-w-0 flex-1"
          style={{ backgroundColor: fill }}
        >
          <svg
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <line x1="0" y1="39.5" x2="100%" y2="39.5" stroke="white" strokeOpacity={0.05} strokeWidth={0.5} />
            <line x1="0" y1="36.5" x2="100%" y2="36.5" stroke="white" strokeOpacity={0.05} strokeWidth={0.5} />
          </svg>
        </div>

        {/* Center pill */}
        <div className="relative z-10 -ml-px flex h-16 shrink-0">
          {/* Left notch */}
          <div className="relative h-full w-[50px] shrink-0">
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: fill,
                clipPath: "path('M0 0 H50 V64 C25 64 25 40 0 40 Z')",
              }}
            />
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 50 64">
              <path d="M0 39.5 C25 39.5 25 63.5 50 63.5" fill="none" stroke="white" strokeOpacity={0.1} strokeWidth={0.5} />
            </svg>
          </div>

          {/* Inner pill */}
          <div className="relative -ml-px h-full min-w-0 flex-1">
            <div
              className="absolute inset-0"
              style={{ backgroundColor: fill }}
            >
              {/* Glass overlay */}
              <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border-b border-white/10" />
              <svg className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none">
                <line x1="0" y1="63.5" x2="100%" y2="63.5" stroke="white" strokeOpacity={0.1} strokeWidth={0.5} />
              </svg>
            </div>

            <div className="relative flex h-full w-full items-end justify-between px-4 pb-2 md:px-8">
              {/* Desktop left nav */}
              <nav className="mb-1 hidden shrink-0 gap-8 md:flex" aria-label="Navegação principal esquerda">
                {leftItems.map((item) => (
                  <NavLink key={item.label} {...item} />
                ))}
              </nav>

              {/* Mobile hamburger */}
              <button
                className="mb-1 p-1 text-white/70 transition-colors hover:text-white md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>

              {/* Logo */}
              <div className="mx-2 mt-1 flex shrink-0 justify-center md:mx-4">
                <Link
                  href="/"
                  className="group relative flex items-center justify-center"
                  aria-label="BMS — Início"
                >
                  <span className="text-xl font-bold tracking-widest text-white transition-opacity group-hover:opacity-80 font-heading">
                    BMS
                  </span>
                </Link>
              </div>

              {/* Desktop right nav */}
              <nav className="hidden shrink-0 items-center gap-6 md:flex" aria-label="Navegação principal direita">
                {rightItems.map((item) => (
                  <NavLink key={item.label} {...item} />
                ))}

                {/* WhatsApp glass button */}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Falar no WhatsApp"
                  className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium text-white/90 backdrop-blur-xl border border-white/30 transition-colors hover:bg-white/20 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </nav>

              {/* Mobile: placeholder to balance logo */}
              <div className="mb-1 flex items-center gap-2 md:hidden">
                <div className="h-9 w-9" />
              </div>
            </div>
          </div>

          {/* Right notch */}
          <div className="relative -ml-px h-full w-[50px] shrink-0">
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: fill,
                clipPath: "path('M0 0 H50 V40 C25 40 25 64 0 64 Z')",
              }}
            />
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 50 64">
              <path d="M0 63.5 C25 63.5 25 39.5 50 39.5" fill="none" stroke="white" strokeOpacity={0.1} strokeWidth={0.5} />
            </svg>
          </div>
        </div>

        {/* Right sidebar */}
        <div
          className="relative z-20 -ml-px h-10 min-w-0 flex-1"
          style={{ backgroundColor: fill }}
        >
          <svg
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <line x1="0" y1="39.5" x2="100%" y2="39.5" stroke="white" strokeOpacity={0.05} strokeWidth={0.5} />
            <line x1="0" y1="36.5" x2="100%" y2="36.5" stroke="white" strokeOpacity={0.05} strokeWidth={0.5} />
          </svg>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 border-b border-white/10 p-4 shadow-lg md:hidden"
            style={{ backgroundColor: BG_COLOR }}
          >
            <nav className="flex flex-col gap-2" aria-label="Menu mobile">
              {allItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-white/5 min-h-[44px]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="h-5 w-5 text-white/70" />
                  <span className="font-medium text-white/90">{item.label}</span>
                </Link>
              ))}

              <div className="my-2 h-px bg-white/10" />

              {/* WhatsApp CTA */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#FD0002] p-3 font-medium text-white transition-colors hover:bg-[#B30715]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <MessageCircle className="h-5 w-5" />
                Falar no WhatsApp
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default NotchNavbar
