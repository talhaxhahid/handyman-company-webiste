export function Services() {
  const services = [
    {
      title: "Painting",
      description: "Interior and exterior painting with premium finishes for lasting beauty",
      icon: "🎨",
      color: "from-primary/20 to-primary/5",
    },
    {
      title: "Drywall",
      description: "Professional drywall installation, repair, and finishing services",
      icon: "🧱",
      color: "from-accent/20 to-accent/5",
    },
    {
      title: "Flooring",
      description: "Expert flooring installation and refinishing for any space",
      icon: "🏗️",
      color: "from-secondary/40 to-secondary/10",
    },
    {
      title: "Cleaning",
      description: "Post-project and general cleaning to keep your home spotless",
      icon: "🧹",
      color: "from-primary/10 to-accent/10",
    },
    {
      title: "Roofing",
      description: "Reliable roofing repairs and maintenance for complete protection",
      icon: "🏠",
      color: "from-accent/20 to-primary/10",
    },
    {
      title: "Remodeling",
      description: "Complete home remodeling and renovation project expertise",
      icon: "🔨",
      color: "from-secondary/30 to-accent/10",
    },
  ]

  return (
    <section id="services" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-semibold mb-4">
            Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Complete Home Services</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            From painting and drywall to roofing and remodeling, we handle all your handyman needs with quality and care
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className={`bg-gradient-to-br ${service.color} rounded-3xl p-8 border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-lg font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-20 pt-20 border-t border-border">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-12">Our Simple Process</h3>

          <div className="grid md:grid-cols-4 gap-6 md:gap-0">
            {[
              { step: "1", title: "Free Consultation", desc: "We visit your home and discuss your needs" },
              { step: "2", title: "Detailed Estimate", desc: "Transparent pricing and project timeline" },
              { step: "3", title: "Planning", desc: "Thorough prep work for quality results" },
              { step: "4", title: "Expert Work", desc: "Professional execution with stunning results" },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mb-4">
                    {item.step}
                  </div>
                  <h4 className="font-bold text-foreground text-center">{item.title}</h4>
                  <p className="text-sm text-foreground/60 text-center mt-2">{item.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[40%] h-1 bg-gradient-to-r from-primary to-primary/30"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
