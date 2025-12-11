"use client"

import type React from "react"
import { useState } from "react"

export function CTA() {
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    message: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch("/api/submit-form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setFormData({ email: "", phone: "", message: "" })
      } else {
        setSubmitStatus("error")
      }
    } catch {
      setSubmitStatus("error")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="cta" className="py-20 md:py-32 bg-gradient-to-r from-primary to-primary/80 relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full blur-3xl -ml-24 -mb-24"></div>

      <div className="relative max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to Get Started?
          </h2>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Contact Wayne and the D&M Handyman team for a free consultation. We're ready to help you with your next
            project.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 md:p-12 shadow-xl">
          {/* Success message */}
          {submitStatus === "success" && (
            <div className="mb-6 p-4 bg-green-50 border-2 border-green-200 rounded-2xl text-green-700 font-semibold">
              ✓ Thank you! We'll be in touch soon!
            </div>
          )}

          {/* Error message */}
          {submitStatus === "error" && (
            <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-2xl text-red-700 font-semibold">
              Something went wrong. Please try again or call us directly.
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                className="w-full px-4 py-3 rounded-2xl border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(123) 456-7890"
                required
                className="w-full px-4 py-3 rounded-2xl border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="mb-6">
            <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your project..."
              rows={4}
              required
              className="w-full px-4 py-3 rounded-2xl border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            ></textarea>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-8 py-4 bg-accent hover:bg-accent/90 disabled:bg-accent/50 text-accent-foreground font-bold rounded-full transition-all hover:shadow-lg hover:scale-105 active:scale-95"
            >
              {isLoading ? "Sending..." : "Send Message"}
            </button>
            <a
              href="tel:9207738190"
              className="flex-1 px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full transition-all text-center"
            >
              Call: 920-773-8190
            </a>
          </div>

          <p className="text-foreground/60 text-sm mt-6 text-center">
            ✓ We respond quickly • ✓ Free estimates • ✓ No obligation
          </p>
        </form>
      </div>
    </section>
  )
}
