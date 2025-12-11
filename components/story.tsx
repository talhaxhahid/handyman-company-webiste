export function Story() {
  return (
    <section id="story" className="py-20 md:py-32 bg-gradient-to-b from-secondary/30 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4 auto-rows-[180px] md:auto-rows-[220px]">
              {/* Bathroom - top left (larger) */}
              <div className="col-span-1 row-span-2 rounded-2xl overflow-hidden shadow-lg border-4 border-accent/20 hover:shadow-xl transition-shadow">
                <img
                  src="/images/3.jpg"
                  alt="Bathroom renovation with tile work"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Red house - top right */}
              <div className="rounded-2xl overflow-hidden shadow-lg border-4 border-primary/20 hover:shadow-xl transition-shadow">
                <img
                  src="/images/1.jpg"
                  alt="Exterior house painting and remodeling"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Flooring - bottom right */}
              <div className="rounded-2xl overflow-hidden shadow-lg border-4 border-secondary/30 hover:shadow-xl transition-shadow">
                <img
                  src="/images/2.jpg"
                  alt="Professional flooring installation"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Garage/Siding - spanning bottom left (offset) */}
              <div className="col-span-2 rounded-2xl overflow-hidden shadow-lg border-4 border-sage/20 hover:shadow-xl transition-shadow">
                <img
                  src="/images/4.jpg"
                  alt="Professional garage and siding work"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-semibold mb-4">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                From Passion to <span className="text-primary">Professional Service</span>
              </h2>
            </div>

            <p className="text-lg text-foreground/70 leading-relaxed">
              Wayne Carver started D&M Handyman Services with a simple mission: provide reliable, quality handyman work
              to homeowners in Manitowoc, Wisconsin. What began as a one-person operation has grown into a trusted name
              for everything from painting and drywall to roofing and remodeling.
            </p>

            <p className="text-lg text-foreground/70 leading-relaxed">
              Today, our team carries on that same commitment to quality, attention to detail, and genuine
              relationships. We don't just fix things—we help families maintain and improve the homes they love.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-primary/5 rounded-2xl p-6 text-center">
                <p className="text-2xl font-bold text-primary">25+</p>
                <p className="text-sm text-foreground/60 mt-2">Years of Excellence</p>
              </div>
              <div className="bg-accent/5 rounded-2xl p-6 text-center">
                <p className="text-2xl font-bold text-accent">100%</p>
                <p className="text-sm text-foreground/60 mt-2">Quality Guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
