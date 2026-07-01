import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  EnvelopeSimpleIcon,
  LinkedinLogoIcon,
  MapPinIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/reveal";
import {
  assuranceStats,
  contactLinks,
  credentials,
  cvDownloadUrl,
  cvPreviewUrl,
  cvViewUrl,
  emailAddress,
  emailUrl,
  experienceItems,
  expertiseAreas,
  experienceStartYear,
  frameworkMap,
  linkedinUrl,
  location,
  operatingModel,
  profileSignals,
  proofPoints,
  siteName,
  workHighlights,
} from "@/lib/site-data";
import {
  AnimatedPanel,
  EvidenceTicker,
  MeterFill,
  MotionCard,
  Scanline,
  StatusCell,
  YearsExperience,
} from "@/components/motion-ui";

export default function Home() {
  return (
    <div className="bg-[#f7f8f5]">
      <section id="top" className="border-b border-black/10 bg-[#fcfdf9]">
        <div className="editorial-grid">
          <div className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-20">
            <Reveal>
              <div className="max-w-3xl">
                <p className="font-mono inline-flex rounded-md border border-[#0b746c]/25 bg-[#0b746c]/8 px-3 py-2 text-xs font-extrabold uppercase text-[#0b746c]">
                  Information Security / GRC / AI Governance
                </p>
                <h1 className="mt-8 max-w-3xl text-5xl font-black leading-[0.95] text-balance text-[#101416] sm:text-6xl lg:text-7xl">
                  {siteName}
                </h1>
                <p className="mt-6 max-w-2xl text-xl font-semibold leading-8 text-[#2d3638]">
                  My work focuses on making security governance, audit
                  readiness, privacy, and responsible AI easier to understand,
                  document, and defend.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={emailUrl}
                    className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#101416] px-5 text-sm font-extrabold text-white transition hover:bg-[#0b746c]"
                  >
                    <EnvelopeSimpleIcon size={18} />
                    {emailAddress}
                  </Link>
                  <Link
                    href={linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-black/12 bg-white px-5 text-sm font-extrabold text-[#101416] transition hover:border-[#0b746c]/40 hover:text-[#0b746c]"
                  >
                    <LinkedinLogoIcon size={18} />
                    LinkedIn
                  </Link>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 text-sm text-[#647073]">
                  <span className="inline-flex items-center gap-2 rounded-md border border-black/10 bg-white px-3 py-2 font-bold text-[#2d3638]">
                    <MapPinIcon size={17} className="text-[#0b746c]" />
                    {location}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-md border border-black/10 bg-white px-3 py-2 font-bold text-[#2d3638]">
                    <ShieldCheckIcon size={17} className="text-[#0b746c]" />
                    ISO 27001 / 27701 / 42001 / SOC 2 / DORA
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <AnimatedPanel className="relative overflow-hidden rounded-lg border border-black/12 bg-[#101416] text-white shadow-[0_24px_70px_rgba(16,20,22,0.16)]">
                <Scanline className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-[#29c7b8]/26 to-transparent" />
                <div className="assurance-grid relative p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-5 border-b border-white/12 pb-5">
                    <div>
                      <p className="font-mono text-xs font-extrabold uppercase text-[#f1bd69]">
                        At a glance
                      </p>
                      <h2 className="mt-2 text-2xl font-black">Controls, owners, evidence</h2>
                    </div>
                    <span className="font-mono rounded-md border border-[#29c7b8]/35 bg-[#29c7b8]/12 px-2.5 py-1.5 text-xs font-extrabold text-[#9ff3eb]">
                      Current focus
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-4 gap-2 text-center">
                    {["Risk", "Policy", "Owner", "Evidence"].map((item) => (
                      <div
                        key={item}
                        className="matrix-cell grid place-items-center rounded-md border border-white/12 bg-white/7 px-2 text-xs font-extrabold uppercase text-white/72"
                      >
                        {item}
                      </div>
                    ))}
                    {["ISO", "SOC 2", "Privacy", "AI"].map((item, index) => (
                      <StatusCell
                        key={item}
                        delay={index * 0.35}
                        className={`matrix-cell grid place-items-center rounded-md px-2 text-sm font-black ${
                          index === 0 || index === 3
                            ? "bg-[#29c7b8] text-[#062b29]"
                            : "border border-white/12 bg-white/10 text-white"
                        }`}
                      >
                        {item}
                      </StatusCell>
                    ))}
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {assuranceStats.map((stat, index) => (
                      <MotionCard
                        key={stat.label}
                        className="motion-card rounded-md border border-white/12 bg-white/8 p-4"
                      >
                        <p className="font-mono text-[0.68rem] font-extrabold uppercase text-white/48">
                          {stat.label}
                        </p>
                        <p className="mt-2 text-lg font-black">{stat.value}</p>
                        <p className="mt-2 text-xs leading-5 text-white/58">{stat.body}</p>
                        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                          <MeterFill delay={index * 0.45} />
                        </div>
                      </MotionCard>
                    ))}
                  </div>

                  <div className="relative mt-5 h-40 overflow-hidden rounded-md border border-white/12 bg-white/5">
                    <Image
                      src="/images/hero-governance.png"
                      alt="Governance dashboard illustration"
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover object-center opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#101416]/35 to-transparent" />
                    <Scanline className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#f1bd69]/24 to-transparent" />
                  </div>
                </div>
              </AnimatedPanel>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-white">
        <div className="editorial-grid">
          <div className="grid divide-y divide-black/10 md:grid-cols-4 md:divide-x md:divide-y-0">
            {profileSignals.map(({ label, value }) => (
              <article key={label} className="min-h-28 py-6 md:px-6">
                <p className="font-mono text-xs font-extrabold uppercase text-[#0b746c]">
                  {label}
                </p>
                <p className="mt-3 max-w-72 text-sm font-black leading-6 text-[#101416]">
                  {value === "dynamic-experience" ? (
                    <YearsExperience startYear={experienceStartYear} />
                  ) : (
                    value
                  )}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-[#fcfdf9] py-4" aria-label="Things I focus on">
        <EvidenceTicker items={proofPoints} />
      </section>

      <section id="profile" className="editorial-grid py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.45fr_0.55fr] lg:items-start">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Profile</p>
              <h2 className="mt-5 max-w-xl text-4xl font-black leading-tight text-balance text-[#101416] sm:text-5xl">
                I care about trust that can be explained.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-8 text-[#647073]">
                This site is here to make the practical parts of my work easy
                to understand: the frameworks I work with, the evidence I care
                about, and how I think about keeping governance usable inside
                real teams.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-lg border border-black/10 bg-white p-6 sm:p-8">
              <div className="grid gap-5 text-base leading-8 text-[#4e5b5e]">
                <p>
                  I work across information security, governance, risk, and
                  compliance, with a focus on ISO management systems, SOC 2
                  controls, privacy, and strategic IT management.
                </p>
                <p>
                  I am especially interested in work where security, privacy,
                  and responsible AI need to be clear enough for real teams,
                  real reviews, and real decisions.
                </p>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {proofPoints.map((point) => (
                    <MotionCard
                      key={point}
                      className="motion-card flex items-start gap-3 rounded-md border border-black/10 bg-[#f7f8f5] p-4"
                    >
                      <ShieldCheckIcon size={18} className="mt-1 shrink-0 text-[#0b746c]" />
                      <span className="text-sm font-bold leading-6 text-[#2d3638]">{point}</span>
                    </MotionCard>
                  ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="experience" className="border-y border-black/10 bg-white py-16 sm:py-24">
        <div className="editorial-grid">
          <div className="grid gap-10 lg:grid-cols-[0.35fr_0.65fr] lg:items-start">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow">Experience</p>
                <h2 className="mt-5 max-w-xl text-4xl font-black leading-tight text-balance text-[#101416] sm:text-5xl">
                  My recent full-time roles.
                </h2>
                <p className="mt-5 max-w-lg text-base leading-8 text-[#647073]">
                  A shorter view of the work covered in my CV, focused on the
                  security, GRC, risk, and compliance responsibilities that have
                  shaped my career so far.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-5">
              {experienceItems.map((item, index) => (
                <Reveal key={`${item.company}-${item.role}`} delay={index * 0.06}>
                  <MotionCard className="motion-card rounded-lg border border-black/10 bg-[#fcfdf9] p-6 sm:p-7">
                    <div className="flex flex-col gap-4 border-b border-black/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="font-mono text-xs font-extrabold uppercase text-[#0b746c]">
                          {item.period}
                        </p>
                        <h3 className="mt-3 text-2xl font-black leading-tight text-[#101416]">
                          {item.role}
                        </h3>
                        <p className="mt-2 text-base font-extrabold text-[#4e5b5e]">
                          {item.company}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 sm:max-w-xs sm:justify-end">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono rounded-md bg-[#e9eeeb] px-2.5 py-1.5 text-[0.68rem] font-extrabold uppercase text-[#064b47]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="mt-5 text-sm leading-7 text-[#647073]">{item.summary}</p>
                    <ul className="mt-5 grid gap-3">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex gap-3 text-sm leading-7 text-[#2d3638]">
                          <ShieldCheckIcon
                            size={17}
                            className="mt-1.5 shrink-0 text-[#0b746c]"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </MotionCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-white py-14">
        <div className="editorial-grid">
          <div>
            <Reveal>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow">What I Work On</p>
                  <h2 className="mt-5 max-w-3xl text-3xl font-black leading-tight text-balance text-[#101416] sm:text-4xl">
                    The areas I keep building experience in.
                  </h2>
                </div>
              </div>
            </Reveal>
            <div className="mt-8 grid gap-3 lg:grid-cols-4">
              {expertiseAreas.map(({ title, body, Icon }, index) => (
                <Reveal key={title} delay={index * 0.04}>
                  <MotionCard className="motion-card h-full rounded-lg border border-black/10 bg-[#fcfdf9] p-5">
                    <div className="flex items-center justify-between gap-4">
                      <Icon size={26} className="text-[#0b746c]" />
                      <span className="font-mono text-xs font-extrabold text-[#b78b33]">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-black text-[#101416]">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#647073]">{body}</p>
                  </MotionCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="model" className="bg-[#101416] py-16 text-white sm:py-24">
        <div className="editorial-grid">
          <div>
            <Reveal>
              <div className="max-w-3xl">
                <p className="eyebrow text-[#f1bd69]!">How I Work</p>
                <h2 className="mt-5 text-4xl font-black leading-tight text-balance sm:text-5xl">
                  From unclear requirements to evidence people can stand behind.
                </h2>
                <p className="mt-5 text-base leading-8 text-white/62">
                  I start by understanding the current setup, then connect the
                  requirements to practical controls, evidence, and reporting
                  that people can actually use.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-4 lg:grid-cols-4">
              {operatingModel.map((item, index) => (
                <Reveal key={item.step} delay={index * 0.05}>
                  <MotionCard className="motion-card h-full rounded-lg border border-white/12 bg-white/7 p-5">
                    <p className="font-mono text-xs font-extrabold text-[#f1bd69]">{item.step}</p>
                    <h3 className="mt-5 text-xl font-black">{item.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-white/58">{item.body}</p>
                  </MotionCard>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="mt-10 overflow-hidden rounded-lg border border-white/12 bg-[#151d1f]">
                <div className="grid border-b border-white/12 px-5 py-4 sm:grid-cols-[0.8fr_1fr_1.4fr]">
                  <p className="font-mono text-xs font-extrabold uppercase text-[#f1bd69]">Framework</p>
                  <p className="font-mono hidden text-xs font-extrabold uppercase text-white/48 sm:block">
                    Purpose
                  </p>
                  <p className="font-mono hidden text-xs font-extrabold uppercase text-white/48 sm:block">
                    What I look for
                  </p>
                </div>
                {frameworkMap.map((item) => (
                  <article
                    key={item.framework}
                    className="grid gap-3 border-b border-white/8 px-5 py-5 transition-colors hover:bg-white/5 last:border-b-0 sm:grid-cols-[0.8fr_1fr_1.4fr]"
                  >
                    <h3 className="text-base font-black text-white">{item.framework}</h3>
                    <p className="text-sm leading-6 text-white/64">{item.purpose}</p>
                    <p className="text-sm leading-6 text-white/64">{item.evidence}</p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="work" className="editorial-grid bg-[#f7f8f5] py-16 sm:py-24">
        <div>
          <Reveal>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">Work Themes</p>
                <h2 className="mt-5 max-w-3xl text-4xl font-black leading-tight text-balance text-[#101416] sm:text-5xl">
                  The work I keep coming back to.
                </h2>
              </div>
              <Link
                href="#cv"
                className="focus-ring inline-flex min-h-11 w-fit items-center gap-2 rounded-md border border-black/12 bg-white px-4 text-sm font-extrabold text-[#101416] transition hover:border-[#0b746c]/40 hover:text-[#0b746c]"
              >
                View my CV
                <ArrowRightIcon size={16} />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {workHighlights.map(({ title, body, tags, Icon }, index) => (
                <Reveal key={title} delay={index * 0.05}>
                <MotionCard className="motion-card h-full rounded-lg border border-black/10 bg-white p-6">
                  <Icon size={30} className="text-[#0b746c]" />
                  <h3 className="mt-6 text-xl font-black text-[#101416]">{title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#647073]">{body}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <li
                        key={tag}
                        className="font-mono rounded-md bg-[#e9eeeb] px-2.5 py-1.5 text-[0.68rem] font-extrabold uppercase text-[#064b47]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </MotionCard>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 rounded-lg border border-black/10 bg-white p-6">
            <p className="font-mono text-xs font-extrabold uppercase text-[#0b746c]">
              Frameworks and background
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {credentials.map((credential) => (
                <span
                  key={credential}
                  className="rounded-md border border-black/10 bg-[#f7f8f5] px-3 py-2 text-sm font-bold text-[#2d3638]"
                >
                  {credential}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="cv" className="border-y border-black/10 bg-[#fcfdf9] py-16 sm:py-24">
        <div className="editorial-grid">
          <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:items-start">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow">CV</p>
                <h2 className="mt-5 max-w-xl text-4xl font-black leading-tight text-balance text-[#101416] sm:text-5xl">
                  You can read my CV here.
                </h2>
                <p className="mt-5 max-w-lg text-base leading-8 text-[#647073]">
                  It gives a fuller view of my experience, education, and the
                  security and governance work I have been building.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                  <Link
                    href={cvViewUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#101416] px-4 text-sm font-extrabold text-white transition hover:bg-[#0b746c]"
                  >
                    Open CV
                    <ArrowRightIcon size={16} />
                  </Link>
                  <Link
                    href={cvDownloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-black/12 bg-white px-4 text-sm font-extrabold text-[#101416] transition hover:border-[#0b746c]/40 hover:text-[#0b746c]"
                  >
                    Download PDF
                    <ArrowRightIcon size={16} />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <MotionCard className="motion-card overflow-hidden rounded-lg border border-black/10 bg-white shadow-[0_24px_70px_rgba(16,20,22,0.1)]">
                <div className="flex flex-col gap-3 border-b border-black/10 bg-[#101416] px-4 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-mono text-xs font-extrabold uppercase text-[#f1bd69]">
                      CV preview
                    </p>
                    <h3 className="mt-1 text-base font-black">Glory Okonofua CV.pdf</h3>
                  </div>
                  <span className="font-mono w-fit rounded-md border border-[#29c7b8]/35 bg-[#29c7b8]/12 px-2.5 py-1.5 text-[0.68rem] font-extrabold uppercase text-[#9ff3eb]">
                    PDF
                  </span>
                </div>
                <iframe
                  src={cvPreviewUrl}
                  title="Glory Okonofua CV PDF"
                  loading="lazy"
                  allow="autoplay"
                  className="h-[34rem] w-full border-0 bg-[#e9eeeb] sm:h-[44rem] lg:h-[52rem]"
                />
              </MotionCard>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="contact" className="border-y border-black/10 bg-white py-14">
        <div className="editorial-grid">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <Reveal>
              <div>
                <p className="eyebrow">Contact</p>
                <h2 className="mt-5 max-w-2xl text-4xl font-black leading-tight text-balance text-[#101416] sm:text-5xl">
                  For professional conversations, this is the easiest way to reach me.
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="grid gap-3 sm:grid-cols-3">
                {contactLinks.map(({ label, href, Icon, external }) => (
                  <MotionCard
                    key={label}
                    className="motion-card rounded-lg border border-black/10 bg-[#f7f8f5] text-[#101416] transition hover:border-[#0b746c]/40 hover:bg-white"
                  >
                    <Link
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                      className="focus-ring flex min-h-24 flex-col justify-between p-4"
                    >
                      <Icon size={22} className="text-[#0b746c]" />
                      <span className="mt-5 break-words text-sm font-black leading-6">{label}</span>
                    </Link>
                  </MotionCard>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
