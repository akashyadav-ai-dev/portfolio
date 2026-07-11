"use client"

import { ArrowUpRight } from "lucide-react"

import { profile, experienceNavItems } from "@/lib/profile"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import CardNav, { type CardNavItem } from "@/components/reactbits/CardNav"

// The six nav sections grouped into three Card Nav cards, plus the LinkedIn
// connect link surfaced inside the menu (so it's reachable on mobile too).
const navCards: CardNavItem[] = [
  {
    label: "Explore",
    links: [
      { label: "About", href: "#about", ariaLabel: "Go to About" },
      {
        label: "Experience",
        href: "#experience",
        ariaLabel: "Go to Experience",
      },
      ...experienceNavItems,
    ],
  },
  {
    label: "Work",
    links: [
      { label: "Projects", href: "#projects", ariaLabel: "Go to Projects" },
      { label: "Skills", href: "#skills", ariaLabel: "Go to Skills" },
    ],
  },
  {
    label: "Connect",
    links: [
      { label: "Writing", href: "#writing", ariaLabel: "Go to Writing" },
      { label: "Contact", href: "#contact", ariaLabel: "Go to Contact" },
      {
        label: "LinkedIn",
        href: profile.linkedin,
        ariaLabel: "Connect on LinkedIn (opens in a new tab)",
      },
    ],
  },
]

export function SiteNav() {
  return (
    <CardNav
      items={navCards}
      logoNode={
        <a
          href="#top"
          className="flex items-center gap-2 rounded-full px-1 py-1 text-sm font-semibold tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            AY
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
      }
      cta={
        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          className="hidden rounded-full md:inline-flex"
          render={
            <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" />
          }
        >
          Connect
          <ArrowUpRight data-icon="inline-end" />
          <span className="sr-only"> (opens in a new tab)</span>
        </Button>
      }
      actions={<ThemeToggle />}
    />
  )
}
