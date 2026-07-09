"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { Menu, X, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

function Logo() {
  return (
    <Link
      href="#"
      aria-label="NexusAI home"
      className="group flex items-center gap-2.5"
    >
      <span className="relative flex h-8 w-8 items-center justify-center">
        <span className="absolute inset-0 rounded-[10px] bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-400 opacity-90 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105" />
        <span className="absolute inset-0 rounded-[10px] bg-gradient-to-br from-indigo-500 to-violet-500 opacity-40 blur-md transition-opacity duration-300 group-hover:opacity-70" />
        <Sparkles className="relative h-4 w-4 text-white" strokeWidth={2.2} />
      </span>
      <span className="text-[17px] font-semibold tracking-tight text-foreground">
        Nexus<span className="gradient-text-accent">AI</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(
    () => scrollY.on("change", (v) => setScrolled(v > 24)),
    [scrollY]
  );

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={cn(
          "mx-auto flex h-16 max-w-7xl items-center justify-between px-6 transition-all duration-300 lg:px-8",
          scrolled &&
            "border-b border-white/[0.06] bg-[#050507]/70 backdrop-blur-xl"
        )}
      >
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative rounded-lg px-4 py-2 text-sm text-muted transition-colors duration-200 hover:text-foreground"
            >
              {link.label}
              <span className="absolute inset-x-4 -bottom-px h-px scale-x-0 bg-gradient-to-r from-indigo-400 to-violet-400 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#"
            className="rounded-lg px-4 py-2 text-sm text-muted transition-colors duration-200 hover:text-foreground"
          >
            Sign in
          </a>
          <a href="#pricing" className="btn-primary !px-5 !py-2.5 text-sm">
            <span>Get started</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-foreground transition-colors duration-200 hover:bg-white/[0.08] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-white/[0.06] bg-[#050507]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.25 }}
                  className="rounded-lg px-3 py-3 text-[15px] text-muted transition-colors duration-200 hover:bg-white/[0.04] hover:text-foreground"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.25 }}
                className="mt-3 flex flex-col gap-2 border-t border-white/[0.06] pt-4"
              >
                <a href="#" className="btn-secondary w-full">
                  Sign in
                </a>
                <a
                  href="#pricing"
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full"
                >
                  <span>Get started</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
