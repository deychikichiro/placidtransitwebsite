import Link from "next/link";
import { services } from "@/data/services";
import Icon from "@/components/Icon";


const whyUs = [
  {
    icon: "shield",
    title: "Fully Insured",
    desc: "Every move is covered. Your belongings are protected from pickup to delivery.",
  },
  {
    icon: "clock",
    title: "Always On Time",
    desc: "We show up when we say we will — every time, no excuses.",
  },
  {
    icon: "tag",
    title: "Transparent Pricing",
    desc: "No hidden fees. Your quote is your price.",
  },
  {
    icon: "wrench",
    title: "Free Handyman Bonus",
    desc: "TV mounting, furniture assembly, and picture hanging — included free with every move.",
  },
  {
    icon: "map",
    title: "Tri-State Coverage",
    desc: "Illinois, Indiana, and Wisconsin — we go where you go.",
  },
  {
    icon: "piano",
    title: "Specialty Experts",
    desc: "Pianos, pool tables, safes — we move what other companies won't.",
  },
];

// Illinois towns we list; the first 8 also show on phones
const towns = [
  "Chicago",
  "Schaumburg",
  "Naperville",
  "Arlington Heights",
  "Evanston",
  "Oak Park",
  "Palatine",
  "Des Plaines",
  "Rolling Meadows",
  "Buffalo Grove",
  "Wheeling",
  "Mount Prospect",
  "Hoffman Estates",
  "Lombard",
  "Elmhurst",
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex items-center"
        style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #1a0608 50%, #2a0a0e 100%)" }}
      >
        {/* Subtle pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
        />
        {/* Red glow accent */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at 80% 40%, rgba(196,30,58,0.12) 0%, transparent 60%)",
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 pt-28 pb-14 sm:pb-16 text-center">
          <div className="max-w-3xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 text-[0.65rem] sm:text-xs font-semibold tracking-widest uppercase text-brand-beige/70 border border-brand-beige/20 px-4 py-2 rounded-full mb-6 sm:mb-8">
              <Icon name="pin" className="w-3.5 h-3.5 text-brand-red flex-shrink-0" />
              Chicago · Local & Long-Distance Moving
            </div>

            <h1
              className="text-white mb-6"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2.8rem, 7vw, 5rem)",
                lineHeight: "1.08",
              }}
            >
              Your Move,{" "}
              <span style={{ color: "#C41E3A" }}>Our Mission.</span>
            </h1>

            <p className="text-white/65 text-base sm:text-lg leading-relaxed mb-8 sm:mb-10 max-w-xl mx-auto">
              Placid Transit LLC delivers professional moving services across Chicagoland and the
              tri-state area — residential, commercial, specialty, junk removal, and free handyman
              services included.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 mb-10 sm:mb-14 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-semibold px-7 py-3.5 rounded text-base transition-colors"
              >
                Get Your Free Quote →
              </Link>
              <a
                href="tel:3127715837"
                style={{ color: '#ffffff' }}
                className="inline-flex items-center justify-center gap-2 border border-white/60 hover:border-white font-semibold px-7 py-3.5 rounded text-base transition-colors"
              >
                <Icon name="phone" className="w-4 h-4" />
                (312) 771-5837
              </a>
            </div>

            {/* Trust strip (phones) */}
            <div className="md:hidden grid grid-cols-3 border-t border-white/10 pt-6">
              {[
                { icon: "shield", label: "Fully Insured" },
                { icon: "wrench", label: "Free Handyman" },
                { icon: "clock", label: "7 Days a Week" },
              ].map((t, i) => (
                <div key={t.label} className={`flex flex-col items-center gap-2 px-1 ${i > 0 ? "border-l border-white/10" : ""}`}>
                  <Icon name={t.icon} className="w-5 h-5 text-brand-red-light" />
                  <span className="text-[0.68rem] font-semibold tracking-wider uppercase text-white/70">{t.label}</span>
                </div>
              ))}
            </div>

            {/* Service checkmarks */}
            <div className="hidden md:flex flex-wrap gap-x-8 gap-y-2 justify-center">
              {[
                "✓ Local Moving",
                "✓ Commercial Moving",
                "✓ Specialty Moving",
                "✓ Junk Removal",
                "✓ Free Handyman",
              ].map((item) => (
                <span key={item} className="text-white/55 text-sm font-medium">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/25">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-white/20" />
        </div>
      </section>

      {/* ── SERVICES GRID ── */}
      <section className="py-16 md:py-24 bg-brand-beige-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 md:mb-14">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-brand-red mb-3">
              What We Do
            </span>
            <h2
              className="text-brand-charcoal"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 4vw, 2.8rem)" }}
            >
              Every Moving Service You Need
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto text-base">
              From a studio apartment to a full warehouse — Placid Transit has the right solution.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
            {services.map((service, i) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className={`group flex flex-col items-center sm:items-start text-center sm:text-left rounded-xl p-4 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl border ${
                  i === services.length - 1 && services.length % 2 === 1 ? "col-span-2 lg:col-span-1 " : ""
                }${
                  i === 2
                    ? "bg-white text-brand-charcoal border-gray-100 shadow-sm shadow-black/[0.04] sm:shadow-none sm:bg-brand-black sm:text-white sm:border-brand-black"
                    : "bg-white text-brand-charcoal border-gray-100 shadow-sm shadow-black/[0.04] sm:shadow-none hover:border-brand-red/20"
                }`}
              >
                <div
                  className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3 sm:mb-4 ${
                    i === 2 ? "bg-brand-red/10 text-brand-red sm:bg-white/10 sm:text-white" : "bg-brand-red/10 text-brand-red"
                  }`}
                >
                  <Icon name={service.icon} className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3
                  className={`font-semibold text-base sm:text-lg mb-1.5 sm:mb-2 ${i === 2 ? "text-brand-charcoal sm:text-white" : "text-brand-charcoal"}`}
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {service.shortTitle}
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 ${i === 2 ? "text-gray-500 sm:text-white/65" : "text-gray-500"}`}>
                  {service.tagline}
                </p>
                {service.slug === "handyman-services" && (
                  <span className="inline-block text-xs font-bold tracking-widest uppercase bg-brand-red text-white px-2.5 py-1 rounded mb-3">
                    FREE
                  </span>
                )}
                <div className="mt-auto text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all text-brand-red">
                  Learn more <Icon name="arrowRight" className="w-3.5 h-3.5" strokeWidth={2} />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-brand-charcoal/20 hover:border-brand-red text-brand-charcoal hover:text-brand-red font-medium px-6 py-3 rounded text-sm transition-colors"
            >
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="py-16 md:py-24 bg-brand-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 md:mb-14">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-brand-red mb-3">
              Why Placid Transit
            </span>
            <h2
              className="text-white"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 4vw, 2.8rem)" }}
            >
              What Sets Us Apart
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {whyUs.map((item) => (
              <div
                key={item.title}
                className="border border-white/10 bg-white/[0.02] rounded-xl p-4 sm:p-7 text-center sm:text-left hover:border-brand-red/40 transition-colors"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-brand-red/15 text-brand-red-light flex items-center justify-center mb-3 sm:mb-4 mx-auto sm:mx-0">
                  <Icon name={item.icon} className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3
                  className="text-white font-semibold text-base sm:text-lg mb-1.5 sm:mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-white/50 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-16 md:py-24 bg-brand-beige">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10 md:mb-14">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-brand-red mb-3">
              How It Works
            </span>
            <h2
              className="text-brand-charcoal"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 4vw, 2.8rem)" }}
            >
              Your Move in 3 Simple Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative max-w-md md:max-w-none mx-auto">
            {[
              {
                num: "01",
                title: "Get a Free Quote",
                desc: "Fill out our quick form or call us. You'll get a clear, honest estimate — no hidden fees.",
              },
              {
                num: "02",
                title: "We Handle Everything",
                desc: "Our crew arrives on time, fully equipped. Packing, loading, transport — all handled with care.",
              },
              {
                num: "03",
                title: "Move In & Settle",
                desc: "We unload, assemble furniture, mount your TV, and hang your art. You're home on day one.",
              },
            ].map((step, i) => (
              <div key={step.num} className="relative flex md:block gap-4 text-left md:text-center">
                {/* Timeline (phones) */}
                {i < 2 && <div className="md:hidden absolute left-5 top-12 -bottom-6 w-px bg-brand-red/25" />}
                <div className="md:hidden relative z-10 flex-shrink-0 w-10 h-10 rounded-full bg-brand-red text-white text-sm font-bold flex items-center justify-center shadow-md shadow-brand-red/25">
                  {step.num}
                </div>
                <div>
                  <div
                    className="hidden md:block text-5xl font-bold mb-4"
                    style={{ fontFamily: "'Playfair Display', serif", color: "#C41E3A", opacity: 0.8 }}
                  >
                    {step.num}
                  </div>
                  <h3
                    className="text-brand-charcoal font-semibold text-lg md:text-xl mb-1.5 md:mb-3 pt-1.5 md:pt-0"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 -right-4 text-brand-red/40 text-2xl">→</div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-semibold px-8 py-4 rounded text-base transition-colors"
            >
              Start Your Move Today →
            </Link>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-brand-red mb-3">
            Reviews
          </span>
          <h2
            className="text-brand-charcoal mb-4"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 4vw, 2.8rem)" }}
          >
            We&apos;re Just Getting Started
          </h2>
          <p className="text-gray-500 text-base mb-8 max-w-md mx-auto">
            Placid Transit is a newly launched company. After your move, we&apos;d love a Google review — it means everything to a new small business.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-brand-red hover:bg-brand-red-dark text-white font-semibold px-7 py-3.5 rounded text-base transition-colors"
            >
              Book Your Move →
            </Link>
            <a
              href="tel:3127715837"
              className="inline-flex items-center justify-center gap-2 border border-brand-charcoal/20 hover:border-brand-red text-brand-charcoal hover:text-brand-red font-medium px-7 py-3.5 rounded text-base transition-colors"
            >
              <Icon name="phone" className="w-4 h-4" />
              (312) 771-5837
            </a>
          </div>
        </div>
      </section>

      {/* ── AREAS ── */}
      <section className="py-16 md:py-20 bg-brand-black">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-8 md:mb-10">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-brand-red mb-3">
              Where We Serve
            </span>
            <h2
              className="text-white mb-3"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 4vw, 2.6rem)" }}
            >
              Chicago & Beyond
            </h2>
            <p className="text-white/50 text-sm max-w-md mx-auto">
              Based in the Chicago metro — serving every neighborhood, all suburbs, plus Indiana and Wisconsin border areas.
            </p>
          </div>

          <div className="max-w-4xl mx-auto rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-4 gap-y-3.5">
              {towns.map((town, i) => (
                <div
                  key={town}
                  className={`${i < 8 ? "flex" : "hidden sm:flex"} items-center gap-2 text-white/75 text-[0.8125rem] sm:text-sm`}
                >
                  <Icon name="pin" className="w-4 h-4 text-brand-red flex-shrink-0" />
                  {town}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 mt-5 pt-5 sm:mt-6 sm:pt-6 border-t border-white/10">
              {["Indiana", "Wisconsin"].map((state) => (
                <div key={state} className="flex items-center gap-2.5 sm:gap-3 rounded-xl bg-white/[0.04] px-3 sm:px-4 py-3">
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-brand-red/15 text-brand-red-light flex items-center justify-center flex-shrink-0">
                    <Icon name="map" className="w-[18px] h-[18px]" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-white text-sm font-semibold">{state}</span>
                    <span className="block text-white/45 text-xs mt-0.5 whitespace-nowrap">Border areas</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section
        className="py-16 md:py-20"
        style={{ background: "linear-gradient(135deg, #C41E3A 0%, #9B1830 100%)" }}
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2
            className="text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3rem)" }}
          >
            Ready to Move?
          </h2>
          <p className="text-white/80 text-base sm:text-lg mb-8">
            Get a free, no-obligation quote in minutes. We respond fast — usually within the hour.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-brand-red font-semibold px-8 py-4 rounded text-base hover:bg-brand-beige transition-colors"
            >
              Get a Free Quote →
            </Link>
            <a
              href="tel:3127715837"
              style={{ color: "#ffffff" }}
              className="inline-flex items-center justify-center gap-2 border-2 border-white/50 hover:border-white font-medium px-8 py-4 rounded text-base transition-colors"
            >
              <Icon name="phone" className="w-4 h-4" />
              Call Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
