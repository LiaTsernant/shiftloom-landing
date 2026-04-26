'use client';

import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SectionSeparator } from "@/components/ui/section-separator";
import Logo from "./Logo";

const Footer = () => {
  // useRouter lets us navigate programmatically (via a button click) instead of
  // using an <a> tag. This keeps navigation within the Next.js client-side router
  // so the page doesn't do a full browser reload.
  const router = useRouter();

  return (
    <footer className="sl-footer relative">
      {/* SectionSeparator is a decorative divider line placed at the top of the footer. */}
      <SectionSeparator className="absolute top-0 left-0 right-0" />

      <div className="sl-footer-inner relative z-10">
        <Logo className="flex-shrink-0" />

        {/* hidden sm:block — copyright is hidden on very small screens to save space. */}
        <p className="sl-footer-copy hidden sm:block">
          © 2026 shiftloom. All rights reserved.
        </p>

        {/* group / group-hover: on the parent lets child elements react to the
            parent's hover state — here the arrow nudges diagonally on hover. */}
        <button
          onClick={() => router.push("/contact")}
          className="sl-footer-cta inline-flex items-center gap-1 group flex-shrink-0"
        >
          Get in touch
          <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
