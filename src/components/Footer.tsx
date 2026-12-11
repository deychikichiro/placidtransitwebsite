import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/Icon";

const serviceLinks = [
  { href: "/services/local-moving", label: "Local Moving" },
  { href: "/services/regional-moving", label: "Regional Moving" },
  { href: "/services/commercial-moving", label: "Commercial Moving" },
  { href: "/services/specialty-moving", label: "Specialty Moving" },
  { href: "/services/packing-unpacking", label: "Packing & Unpacking" },
  { href: "/services/demolition-junk-removal", label: "Junk Removal" },
  { href: "/services/handyman-services", label: "Handyman Services" },
];

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 text-center md:text-left">

          {/* Brand column */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center justify-center md:justify-start gap-3 mb-5">
              <Image src="/logo.png" alt="Placid Transit logo" width={694} height={786} className="h-11 w-auto flex-shrink-0" />
              <div className="leading-tight">
                <span className="block text-white font-semibold text-base" style={{ fontFamily: "'Playfair Display', serif" }}>Placid Transit</span>
                <span className="block text-white/40 text-[0.62rem] tracking-widest uppercase">LLC</span>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-5 max-w-sm mx-auto md:mx-0">
              Professional moving services across Chicago, IL and surrounding areas. Trusted, careful, and always on time.
            </p>
            <a href="tel:3127715837" className="inline-flex items-center gap-2 text-brand-beige font-semibold text-sm hover:text-white transition-colors">
              <Icon name="phone" className="w-4 h-4" />
              (312) 771-5837
            </a>
            <p className="text-white/40 text-xs mt-1">Available 7 days a week</p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase mb-5">Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/50 text-sm hover:text-brand-beige transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase mb-5">Company</h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/50 text-sm hover:text-brand-beige transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas & Contact */}
          <div className="col-span-2 lg:col-span-1">
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase mb-5">Service Areas</h4>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs mx-auto md:mx-0">
              Chicago, Schaumburg, Naperville, Evanston, Oak Park and Palatine
              <span className="block mt-1 text-white/40">+ Indiana &amp; Wisconsin border areas</span>
            </p>
            <Link
              href="/contact"
              className="inline-block bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-2.5 rounded transition-colors"
            >
              Get a Free Quote →
            </Link>
          </div>
        </div>

        <div className="border-t border-white/8 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Placid Transit LLC. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="text-white/30 text-xs hover:text-white/60 transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="text-white/30 text-xs hover:text-white/60 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
