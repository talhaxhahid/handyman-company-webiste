"use client"

import type React from "react"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault()
    const ctaSection = document.getElementById("cta")
    ctaSection?.scrollIntoView({ behavior: "smooth" })
    setIsOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-border">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/handyman-logo.png" alt="D&M Handyman" width={40} height={40} className="rounded-full" />
          <span className="text-xl font-bold text-foreground hidden sm:inline">D&M Handyman</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#services" className="text-foreground hover:text-primary transition-colors">
            Services
          </Link>
          <Link href="#story" className="text-foreground hover:text-primary transition-colors">
            About Wayne
          </Link>
          <Link href="#testimonials" className="text-foreground hover:text-primary transition-colors">
            Testimonials
          </Link>
          <Button
            onClick={scrollToContact}
            className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-6"
          >
            Get Quote
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-muted rounded-full transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-white p-4 space-y-4">
          <Link href="#services" className="block text-foreground hover:text-primary py-2">
            Services
          </Link>
          <Link href="#story" className="block text-foreground hover:text-primary py-2">
            About Wayne
          </Link>
          <Link href="#testimonials" className="block text-foreground hover:text-primary py-2">
            Testimonials
          </Link>
          <Button
            onClick={scrollToContact}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-full"
          >
            Get Quote
          </Button>
        </div>
      )}
    </header>
  )
}
