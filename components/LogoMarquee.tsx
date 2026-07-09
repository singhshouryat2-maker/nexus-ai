"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BRANDS } from "@/components/BrandLogos";
import { cn } from "@/lib/utils";

export default function LogoMarquee() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Trusted by leading companies"
      className="section-padding-sm relative overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="marquee-pause marquee-mask relative"
      >
        <div
          className={cn(
            "flex w-max items-center gap-16 pr-16",
            !prefersReducedMotion && "animate-marquee"
          )}
        >
          {/* List duplicated for a seamless -50% translate loop */}
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="flex items-center gap-16"
            >
              {BRANDS.map((brand) => (
                <li
                  key={brand.name}
                  className="text-muted-foreground/60 transition-colors duration-300 hover:text-foreground"
                >
                  {brand.logo}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
