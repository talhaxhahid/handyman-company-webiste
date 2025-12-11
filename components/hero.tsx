"use client"

import type React from "react"

export function Hero() {
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault()
    const ctaSection = document.getElementById("cta")
    ctaSection?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToStory = (e: React.MouseEvent) => {
    e.preventDefault()
    const storySection = document.getElementById("story")
    storySection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-24 md:pb-32">
      {/* Background gradient shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/40 rounded-full blur-3xl -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl -ml-40 -mb-40"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Quality Handyman Services for <span className="text-primary">Your Home</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
              Wayne Carver's trusted handyman services bringing quality repairs and improvements to homes throughout
              Manitowoc, Wisconsin with expert craftsmanship and genuine care.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={scrollToContact}
              className="px-8 py-4 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-full transition-all hover:shadow-lg hover:scale-105 active:scale-95"
            >
              Get Your Free Estimate
            </button>
            <button
              onClick={scrollToStory}
              className="px-8 py-4 bg-white border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary/5 transition-all"
            >
              View Our Work
            </button>
          </div>

          <div className="flex gap-8 pt-4">
            <div>
              <p className="text-3xl font-bold text-primary">500+</p>
              <p className="text-sm text-foreground/60">Happy Families</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">25+</p>
              <p className="text-sm text-foreground/60">Years Experience</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="bg-gradient-to-br from-secondary/60 to-primary/20 rounded-3xl p-1 shadow-lg">
            <img
              src="/beautiful-home-interior-with-quality-handyman-impr.jpg"
              alt="Beautiful home with quality handyman work"
              className="rounded-3xl w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-4 shadow-lg border-2 border-secondary max-w-xs">
            <p className="font-semibold text-foreground text-sm">⭐ 4.9/5 Average Rating</p>
            <p className="text-xs text-foreground/60 mt-1">From 200+ verified reviews</p>
          </div>
        </div>
      </div>
    </section>
  )
}
