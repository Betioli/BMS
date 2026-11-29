"use client"

import { useReducedMotion } from "framer-motion"

const TOOLS = [
  "Meta Ads",
  "Google Ads",
  "Google Analytics",
  "WhatsApp Business",
  "GTM",
  "VS Code",
  "Google Antigravity",
  "Make",
  "Google Search Console",
  "GitHub",
  "Vercel",
]

function ToolItem({ name, hidden }: { name: string; hidden?: boolean }) {
  return (
    <li
      className="flex shrink-0 items-center px-6"
      aria-hidden={hidden ? "true" : undefined}
    >
      <span
        className="text-lg font-medium text-white/90 md:text-xl whitespace-nowrap"
        style={{ textShadow: "0 1px 8px rgba(255,255,255,0.12)" }}
      >
        {name}
      </span>
      {/* Separator dot */}
      <span className="ml-6 h-1.5 w-1.5 rounded-full bg-white/30 shrink-0" />
    </li>
  )
}

export default function ToolMarquee() {
  const prefersReduced = useReducedMotion()

  return (
    <div className="w-full overflow-hidden">
      {/* Label */}
      <p
        className="mb-[10px] text-center uppercase text-white/60"
        style={{ fontSize: "11px", letterSpacing: "0.2em" }}
      >
        FERRAMENTAS QUE USAMOS
      </p>

      {prefersReduced ? (
        /* Accessibility: static, centered, wrapping */
        <ul
          className="flex flex-wrap justify-center gap-4 px-4"
          aria-label="Ferramentas que usamos"
        >
          {TOOLS.map((tool) => (
            <li key={tool} className="text-lg font-medium text-white/90 md:text-xl">
              {tool}
            </li>
          ))}
        </ul>
      ) : (
        /* Animated single-track marquee with edge masks */
        <div
          className="relative overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        >
          <ul
            className="animate-marquee flex"
            aria-label="Ferramentas que usamos"
          >
            {/* Original items */}
            {TOOLS.map((tool) => (
              <ToolItem key={`a-${tool}`} name={tool} />
            ))}
            {/* Duplicate for seamless infinite loop — hidden from screen readers */}
            {TOOLS.map((tool) => (
              <ToolItem key={`b-${tool}`} name={tool} hidden />
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
