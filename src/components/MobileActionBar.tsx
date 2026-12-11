"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { usePathname } from "next/navigation";

export default function MobileActionBar() {
  // Already on the quote form — the bar would only cover it
  if (usePathname() === "/contact") return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-brand-black/95 backdrop-blur-md border-t border-white/10 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex gap-3">
      <a
        href="tel:3127715837"
        style={{ color: "#ffffff" }}
        className="flex-1 flex items-center justify-center gap-2 border border-white/30 rounded-lg font-semibold text-sm py-3"
      >
        <Icon name="phone" className="w-4 h-4" />
        Call Now
      </a>
      <Link
        href="/contact"
        className="flex-1 flex items-center justify-center gap-1.5 bg-brand-red text-white rounded-lg font-semibold text-sm py-3 shadow-lg shadow-brand-red/20"
      >
        Free Quote
        <Icon name="arrowRight" className="w-4 h-4" strokeWidth={2} />
      </Link>
    </div>
  );
}
