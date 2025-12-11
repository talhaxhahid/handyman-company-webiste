import { UserCircle2, User2 } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Homeowner",
      text: "Wayne was professional, respectful of our space, and the results are absolutely stunning. Our living room feels brand new!",
      gender: "female",
      rating: 5,
    },
    {
      name: "David & Linda Chen",
      role: "Homeowners",
      text: "Best decision we made for our home. The attention to detail is incredible and Wayne helped us plan the entire project perfectly.",
      gender: "male",
      rating: 5,
    },
    {
      name: "Michael Torres",
      role: "Homeowner",
      text: "We've used D&M Handyman for two different homes now. Consistent quality, honest pricing, and a team that truly cares.",
      gender: "male",
      rating: 5,
    },
    {
      name: "Emma Wilson",
      role: "Homeowner",
      text: "Wayne transformed our outdated kitchen and bathroom. It's like we got a whole new home without the renovation price tag.",
      gender: "female",
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-gradient-to-b from-white to-secondary/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-semibold mb-4">
            Love From Our Clients
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Families Say About Us</h2>
          <p className="text-lg text-foreground/60">
            Real stories from real families we've had the pleasure to work with
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 border-2 border-border hover:border-accent transition-colors"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  {testimonial.gender === "female" ? (
                    <UserCircle2 className="w-8 h-8 text-accent" />
                  ) : (
                    <User2 className="w-8 h-8 text-primary" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-foreground/60">{testimonial.role}</p>
                  <div className="flex gap-1 mt-2">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i} className="text-yellow-400">
                        ⭐
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-foreground/70 leading-relaxed italic">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
