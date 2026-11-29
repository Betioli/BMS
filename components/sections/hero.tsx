"use client"

import { useEffect, useRef } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { WHATSAPP_URL } from "@/lib/constants"
import ScrambleLinkButton from "@/components/ui/scramble-link-button"
import ToolMarquee from "@/components/sections/tool-marquee"

const VIDEO_SRC =
  "https://cdn.sceneai.art/Hero%20Section%20Video/247f75dd-335a-4aaa-ba65-47df2f7b24b9.mp4"

/** Animação fade-up com stagger por item */
function FadeUpItem({
  children,
  index,
  skip,
}: {
  children: React.ReactNode
  index: number
  skip: boolean
}) {
  if (skip) return <>{children}</>

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.12,
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      }}
    >
      {children}
    </motion.div>
  )
}

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const prefersReduced = useReducedMotion()

  /* Pause video if reduced-motion preference */
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (prefersReduced) {
      video.pause()
    } else {
      video.play().catch(() => {
        /* autoplay blocked */
      })
    }
  }, [prefersReduced])

  return (
    <section
      id="hero"
      className="relative flex min-h-svh flex-col overflow-hidden"
    >
      {/* ── Background video ── */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover"
        onError={(e) => {
          const target = e.currentTarget
          target.style.display = "none"
          const parent = target.parentElement
          if (parent) {
            parent.style.background =
              "radial-gradient(ellipse at center, #4C0B14 0%, #101319 70%)"
          }
        }}
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      {/* ── Overlays ── */}
      <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      {/* Bottom fade to bg color */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #101319)",
        }}
      />

      {/* ── Main content ── */}
      <div className="relative z-10 flex flex-1 flex-col items-center px-4 pt-32 md:pt-44 text-center">
        {/* Pill */}
        <FadeUpItem index={0} skip={!!prefersReduced}>
          <div className="mb-6 inline-flex items-center rounded-full bg-white/10 px-4 py-2 backdrop-blur-xl border border-white/20">
            <span className="text-xs text-white/80">
              Gestor de tráfego especializado em negócios locais
            </span>
          </div>
        </FadeUpItem>

        {/* H1 */}
        <FadeUpItem index={1} skip={!!prefersReduced}>
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-7xl font-heading">
            Meu trabalho é muito simples, fazer com que seus clientes{" "}
            <span
              className="font-accent"
              style={{
                color: "#FD0002",
                textShadow: "0 0 24px rgba(253,0,2,0.35)",
              }}
            >
              te achem.
            </span>
          </h1>
        </FadeUpItem>

        {/* Subheadline */}
        <FadeUpItem index={2} skip={!!prefersReduced}>
          <p className="mt-6 max-w-2xl text-base text-white/80 md:text-lg">
            Google Meu Negócio, site e anúncios no Google e no Instagram para o
            seu negócio aparecer na hora em que o cliente procura.
          </p>
        </FadeUpItem>

        {/* CTA Buttons */}
        <FadeUpItem index={3} skip={!!prefersReduced}>
          <div className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:flex-row sm:max-w-none sm:w-auto sm:justify-center">
            {/* Primary — ScrambleLinkButton */}
            <ScrambleLinkButton
              btnText="Falar com a BMS"
              href={WHATSAPP_URL}
              linkProps={{
                target: "_blank",
                rel: "noopener noreferrer",
              }}
              showArrow
              hoverColor="#FFFFFF"
              data-track="whatsapp_click"
              data-location="hero"
              className="min-h-[44px] justify-center rounded-full bg-[#FD0002] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#B30715] hover:!text-white w-full sm:w-auto"
            />

            {/* Secondary */}
            <a
              href="#portfolio"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-medium text-white/90 backdrop-blur-xl border border-white/30 transition-colors hover:bg-white/20 sm:w-auto"
            >
              <ArrowDown className="h-4 w-4" />
              Ver portfólio
            </a>
          </div>
        </FadeUpItem>
      </div>

      {/* ── Marquee at bottom ── */}
      <div className="relative z-10 mt-auto pb-8">
        <ToolMarquee />
      </div>
    </section>
  )
}
