"use client";

import Link from "next/link";
import { useState } from "react";
import { EnvelopeSimpleIcon, ListIcon, XIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { emailUrl, linkedinUrl, navItems, siteName } from "@/lib/site-data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#fcfdf9]/94 backdrop-blur-xl">
      <div className="page-gutter mx-auto flex h-[4.25rem] max-w-[90rem] items-center justify-between gap-5">
        <Link
          href="/"
          className="focus-ring min-w-0 truncate text-base font-black text-[#101416] sm:text-lg"
          onClick={() => setOpen(false)}
        >
          {siteName}
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono focus-ring link-underline text-xs font-extrabold uppercase text-[#303a3c] transition hover:text-[#0b746c]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href={emailUrl}
            className="focus-ring inline-flex h-10 items-center gap-2 rounded-md border border-black/10 bg-white px-4 text-xs font-extrabold text-[#101416] transition hover:border-[#0b746c]/40 hover:text-[#0b746c]"
          >
            <EnvelopeSimpleIcon size={16} />
            Email
          </Link>
          <Link
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="focus-ring inline-flex h-10 items-center rounded-md bg-[#101416] px-4 text-xs font-extrabold text-white transition hover:bg-[#0b746c]"
          >
            LinkedIn
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="focus-ring grid h-11 w-11 place-items-center rounded-lg border border-black/15 text-[#11171a] lg:hidden"
        >
          {open ? <XIcon size={21} /> : <ListIcon size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-black/10 bg-[#f5f8f7] lg:hidden"
          >
            <nav className="page-gutter grid gap-1 py-5" aria-label="Mobile navigation">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                  className="focus-ring block border-b border-black/10 py-4 text-3xl font-black text-[#101416]"
                >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href={emailUrl}
                onClick={() => setOpen(false)}
                className="focus-ring mt-4 inline-flex h-12 items-center justify-center rounded-lg bg-[#101416] px-5 text-sm font-extrabold text-white"
              >
                Send email
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
