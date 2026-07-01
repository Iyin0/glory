import Link from "next/link";
import {
  ArrowUpRightIcon,
  EnvelopeSimpleIcon,
  LinkedinLogoIcon,
  PhoneIcon,
} from "@phosphor-icons/react/dist/ssr";
import { CurrentYear } from "@/components/current-year";
import {
  emailAddress,
  emailUrl,
  linkedinUrl,
  navItems,
  phoneNumber,
  phoneUrl,
  siteName,
} from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="bg-[#101416] text-[#fbfcfa]">
      <div className="editorial-grid">
        <div className="grid gap-10 border-b border-white/10 py-10 md:grid-cols-[1.2fr_0.8fr_0.6fr]">
          <div>
            <Link href="/" className="text-lg font-black text-[#fbfcfa]">
              {siteName}
            </Link>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/52">
              A closer look at the security, GRC, privacy, and responsible AI
              work I care about.
            </p>
            <div className="mt-5 grid gap-3 text-sm text-white/60">
              <a href={emailUrl} className="inline-flex w-fit items-center gap-2 hover:text-white">
                <EnvelopeSimpleIcon size={16} />
                {emailAddress}
              </a>
              <a href={phoneUrl} className="inline-flex w-fit items-center gap-2 hover:text-white">
                <PhoneIcon size={16} />
                {phoneNumber}
              </a>
            </div>
          </div>
          <div>
            <p className="font-mono text-xs font-extrabold uppercase text-[#f1bd69]">
              Direct
            </p>
            <div className="mt-5 grid gap-3 text-sm text-white/62">
              <Link
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-2 hover:text-white"
              >
                <LinkedinLogoIcon size={16} />
                LinkedIn
                <ArrowUpRightIcon size={14} />
              </Link>
              <Link href={emailUrl} className="inline-flex w-fit items-center gap-2 hover:text-white">
                <EnvelopeSimpleIcon size={16} />
                Email
              </Link>
              <Link href={phoneUrl} className="inline-flex w-fit items-center gap-2 hover:text-white">
                <PhoneIcon size={16} />
                Phone
              </Link>
            </div>
          </div>
          <div>
            <p className="font-mono text-xs font-extrabold uppercase text-[#f1bd69]">Explore</p>
            <div className="mt-4 grid gap-3 text-sm text-white/62">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-5 text-xs text-white/38 sm:flex-row sm:justify-between">
          <p>
            Copyright <CurrentYear /> {siteName}
          </p>
          <p>Information security, GRC, privacy, and AI governance</p>
        </div>
      </div>
    </footer>
  );
}
