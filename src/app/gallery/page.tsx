import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "See Placid Transit LLC's before-and-after moving transformations — residential, commercial, specialty, and junk removal projects.",
};

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-black pt-28 pb-14 md:pt-36 md:pb-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-brand-red mb-4">
            Our Work
          </span>
          <h1
            className="text-white mb-5"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 5vw, 3.5rem)" }}
          >
            Before & After Gallery
          </h1>
          <p className="text-white/55 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            A look at the care we put into every move — from the first box to a fully settled home.
          </p>
        </div>
      </section>

      {/* Photos coming soon */}
      <section className="py-12 md:py-20 bg-brand-beige-light">
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          <div className="text-center bg-brand-beige-dark rounded-xl p-6 sm:p-8 border border-brand-beige-dark">
            <div className="w-12 h-12 rounded-xl bg-white/70 text-brand-red flex items-center justify-center mx-auto mb-3">
              <Icon name="camera" className="w-6 h-6" />
            </div>
            <h3
              className="text-brand-charcoal font-semibold text-lg mb-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Real Photos Coming Soon
            </h3>
            <p className="text-gray-600 text-sm max-w-md mx-auto leading-relaxed">
              We&apos;re documenting our current projects with photos. Check back soon — or follow us on social media for real move photos from our team.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 md:py-20"
        style={{ background: "linear-gradient(135deg, #C41E3A 0%, #9B1830 100%)" }}
      >
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2
            className="text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.9rem, 4vw, 2.6rem)" }}
          >
            Your Move Could Be Next
          </h2>
          <p className="text-white/80 mb-8">
            Get your free quote today. We&apos;ll handle everything and make it look effortless.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-brand-red font-semibold px-8 py-4 rounded text-base hover:bg-brand-beige transition-colors"
          >
            Get a Free Quote →
          </Link>
        </div>
      </section>
    </>
  );
}
