"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Inicio" },
  { href: "/producto", label: "Producto" },
  { href: "/demo", label: "Demo en vivo" },
  { href: "/equipo", label: "Equipo" },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 backdrop-blur-md transition-colors duration-300 ${
        scrolled
          ? "border-b border-[rgba(49,38,59,0.10)] bg-[rgba(255,252,252,0.88)]"
          : "border-b border-transparent bg-[rgba(255,252,252,0.72)]"
      }`}
    >
      <div className="container-page flex items-center justify-between py-3.5">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/escudo.png"
            alt="Escudo de Colombia"
            width={32}
            height={32}
            className="object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-display text-[22px] font-medium tracking-tight">CLARA</span>
          <span className="hidden border-l border-slate-300 pl-3 ml-1 font-meta text-[10px] uppercase tracking-[0.18em] text-[var(--color-cement)] md:inline">
            Contratos en Lenguaje Real y Abierto
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium transition-colors ${
                  active ? "text-[var(--color-violet)]" : "text-[var(--color-eggplant)] hover:text-[var(--color-violet)]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-1.5 left-0 right-0 h-px bg-[var(--color-violet)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
          <Link
            href="/demo"
            className="rounded-[3px] border border-[var(--color-eggplant)] px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            Probar demo →
          </Link>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md p-2 lg:hidden"
          aria-label="Abrir menú"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-b border-[rgba(49,38,59,0.10)] bg-background lg:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-3">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-md px-3 py-3 text-sm font-medium ${
                    pathname === item.href
                      ? "bg-[var(--color-platinum)] text-[var(--color-violet)]"
                      : "text-[var(--color-eggplant)] hover:bg-[var(--color-platinum)]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
