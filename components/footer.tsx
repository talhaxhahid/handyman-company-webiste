import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-foreground text-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/images/handyman-logo.png"
                alt="D&M Handyman"
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="font-bold text-lg">D&M Handyman</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Wayne Carver's trusted handyman services for painting, drywall, flooring, cleaning, roofing, and
              remodeling in Manitowoc, Wisconsin.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#" className="hover:text-white transition">
                  Painting
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Drywall
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Flooring
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Roofing & Remodeling
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#" className="hover:text-white transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Our Team
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Get In Touch</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <span>📞</span> 920-773-8190
              </li>
              <li className="flex items-center gap-2">
                <span>📧</span> wayne@dmhandyman.com
              </li>
              <li className="flex items-center gap-2">
                <span>📍</span> Manitowoc, Wisconsin
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/60">
          <p>&copy; 2025 D&M Handyman Services. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
