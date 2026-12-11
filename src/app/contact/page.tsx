import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Get a Free Quote",
  description:
    "Request a free moving quote from Placid Transit LLC. Answer a few quick questions and we'll get back to you with a transparent estimate — usually within the hour.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header band */}
      <section className="bg-brand-black pt-24 pb-5 md:pt-28 md:pb-10">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-brand-red mb-2 md:mb-4">
            Free Quote
          </span>
          <h1
            className="text-white"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.7rem, 5vw, 3rem)" }}
          >
            Tell Us About Your Move
          </h1>
        </div>
      </section>

      {/* Typeform-style form */}
      <section className="bg-white">
        <div className="max-w-2xl mx-auto">
          <QuoteForm />
        </div>
      </section>

      {/* Alternative contact */}
      <section className="py-10 sm:py-16 bg-brand-beige-light border-t border-brand-beige-dark">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6">
            {[
              { icon: "phone", title: "Call Us", value: "(312) 771-5837", href: "tel:3127715837", note: "7 days a week" },
              { icon: "mail", title: "Email", value: "info@placidtransit.com", href: "mailto:info@placidtransit.com", note: "Response within 2 hours" },
              { icon: "pin", title: "Service Area", value: "Chicago, IL & Suburbs", note: "+ Indiana & Wisconsin borders" },
            ].map((item) => (
              <div
                key={item.title}
                className="flex sm:block items-center gap-4 text-left sm:text-center bg-white sm:bg-transparent border border-brand-beige-dark sm:border-0 rounded-xl p-4 sm:p-0"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-brand-red/10 text-brand-red flex items-center justify-center flex-shrink-0 sm:mx-auto sm:mb-3">
                  <Icon name={item.icon} className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3
                    className="text-brand-charcoal font-semibold text-base mb-0.5 sm:mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {item.title}
                  </h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-brand-red font-semibold text-sm hover:text-brand-red-dark transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-gray-600 text-sm">{item.value}</p>
                  )}
                  <p className="text-gray-400 text-xs mt-0.5 sm:mt-1">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
