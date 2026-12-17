"use client";

import { useState } from "react";
import Link from "next/link";
import { Factory } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

interface BrandLogoProps {
  variant?: "default" | "inverse";
  showTagline?: boolean;
}

export default function BrandLogo({
  variant = "default",
  showTagline = true,
}: BrandLogoProps) {
  const [logoLoaded, setLogoLoaded] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const isInverse = variant === "inverse";

  return (
    <Link
      href="/"
      id={isInverse ? "footer-brand-logo" : "header-brand-logo"}
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label={siteConfig.brand.name}
    >
      <div className="relative flex items-center">
        {/* พยายามโหลด /logo.png หากวางไฟล์ใน public/logo.png แล้วจะแสดงอัตโนมัติ */}
        {!logoFailed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={siteConfig.brand.logoPath}
            alt={siteConfig.brand.name}
            onLoad={() => setLogoLoaded(true)}
            onError={() => setLogoFailed(true)}
            className={`h-11 w-auto object-contain transition-opacity duration-200 ${
              logoLoaded ? "opacity-100" : "pointer-events-none absolute opacity-0"
            }`}
          />
        )}

        {/* Fallback Emblem สไตล์โรงงานอุตสาหกรรม หากยังไม่ได้วางไฟล์ /logo.png */}
        {!logoLoaded && (
          <div
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-md border transition-transform duration-200 group-hover:scale-[1.02] ${
              isInverse
                ? "border-white/20 bg-white text-primary"
                : "border-primary/15 bg-primary text-white"
            }`}
          >
            <Factory className="h-5 w-5" strokeWidth={2.1} />
            <span
              className="absolute -bottom-1 -right-1 flex h-4 items-center rounded-xs bg-accent px-1 text-[9px] font-bold tracking-wider text-white"
              aria-hidden="true"
            >
              KK
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col">
        <span
          className={`text-base font-bold leading-tight tracking-tight sm:text-lg ${
            isInverse ? "text-white" : "text-primary"
          }`}
        >
          {siteConfig.brand.name}
        </span>
        {showTagline && (
          <span
            className={`text-xs font-normal leading-snug ${
              isInverse ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {siteConfig.brand.tagline}
          </span>
        )}
      </div>
    </Link>
  );
}
