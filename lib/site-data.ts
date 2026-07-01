import {
  BrainIcon,
  ClipboardTextIcon,
  EnvelopeSimpleIcon,
  FileMagnifyingGlassIcon,
  FingerprintIcon,
  FlowArrowIcon,
  LinkedinLogoIcon,
  LockKeyIcon,
  PhoneIcon,
  SealCheckIcon,
  ShieldCheckIcon,
  StrategyIcon,
} from "@phosphor-icons/react/dist/ssr";

export const siteName = "Glory Okonofua";
export const linkedinUrl = "https://www.linkedin.com/in/glory-okonofua/";
export const emailAddress = "gloryokonofua@gmail.com";
export const emailUrl = `mailto:${emailAddress}`;
export const phoneNumber = "+351920709560";
export const phoneUrl = `tel:${phoneNumber}`;
export const location = "Lisbon, Portugal";
export const experienceStartYear = 2022;
export const currentWorkplace = "Defined.ai";
export const cvFileId = "1TlX4ci4Cf8DLv_q_zDQfqroeDDymEpe5";
export const cvViewUrl = `https://drive.google.com/file/d/${cvFileId}/view?usp=drive_link`;
export const cvPreviewUrl = `https://drive.google.com/file/d/${cvFileId}/preview`;
export const cvDownloadUrl = `https://drive.google.com/uc?export=download&id=${cvFileId}`;

export const navItems = [
  { label: "Profile", href: "/#profile" },
  { label: "Experience", href: "/#experience" },
  { label: "Approach", href: "/#model" },
  { label: "Work", href: "/#work" },
  { label: "CV", href: "/#cv" },
  { label: "Contact", href: "/#contact" },
];

export const profileSignals = [
  { label: "Focus", value: "Information Security Governance" },
  { label: "Experience", value: "dynamic-experience" },
  { label: "Current work", value: currentWorkplace },
  { label: "Frameworks", value: "ISO 27001 / 27701 / 42001, SOC 2" },
];

export const assuranceStats = [
  {
    label: "Where I work",
    value: "ISO, SOC 2, privacy, AI",
    body: "I spend most of my time around security governance, audit readiness, and responsible AI.",
  },
  {
    label: "How I work",
    value: "Clear, evidence-led",
    body: "I like controls to have owners, a rhythm, and evidence that is easy to explain.",
  },
  {
    label: "What I care about",
    value: "Trust that holds up",
    body: "I care about making governance practical enough for teams to actually use.",
  },
];

export const principles = [
  {
    title: "Assurance",
    body: "I turn control requirements into evidence, ownership, and review habits that teams can keep up with.",
    Icon: ShieldCheckIcon,
  },
  {
    title: "Clarity",
    body: "I make risk and control work easier to follow through clear documentation, mapping, and reporting.",
    Icon: FileMagnifyingGlassIcon,
  },
  {
    title: "Alignment",
    body: "I look for ways to keep security, privacy, AI governance, and business needs moving in the same direction.",
    Icon: FlowArrowIcon,
  },
];

export const expertiseAreas = [
  {
    title: "GRC Program Support",
    body: "My work includes policies, control mapping, risk registers, audit evidence, and ownership models that teams can maintain.",
    Icon: ClipboardTextIcon,
  },
  {
    title: "ISO Management Systems",
    body: "I support ISO 27001, ISO 27701, and ISO 42001 work across information security, privacy, and AI management.",
    Icon: SealCheckIcon,
  },
  {
    title: "SOC 2 Readiness",
    body: "I organize evidence, map trust services criteria, support customer and vendor responses, and work with control owners.",
    Icon: LockKeyIcon,
  },
  {
    title: "AI Governance",
    body: "I work on responsible AI governance with attention to data handling, transparency, and regulatory expectations.",
    Icon: BrainIcon,
  },
];

export const operatingModel = [
  {
    step: "01",
    title: "Understand the setup",
    body: "I start by getting clear on scope, owners, business context, evidence gaps, and the risks that need attention.",
  },
  {
    step: "02",
    title: "Map what matters",
    body: "I connect ISO, SOC 2, privacy, and AI governance requirements to the work teams already do.",
  },
  {
    step: "03",
    title: "Get the evidence in order",
    body: "I work on documentation, review routines, exception handling, and evidence libraries that are easy to use.",
  },
  {
    step: "04",
    title: "Keep improving",
    body: "I turn findings into clear reporting, remediation plans, and habits that improve the program over time.",
  },
];

export const frameworkMap = [
  {
    framework: "ISO 27001",
    purpose: "Information security management",
    evidence: "Risk treatment, controls, policies, internal audit, management review",
  },
  {
    framework: "ISO 27701",
    purpose: "Privacy information management",
    evidence: "PII processing, privacy controls, roles, retention, supplier handling",
  },
  {
    framework: "ISO 42001",
    purpose: "AI management system governance",
    evidence: "AI risk checkpoints, accountability, transparency, lifecycle documentation",
  },
  {
    framework: "SOC 2",
    purpose: "Trust services control readiness",
    evidence: "Control narratives, owner evidence, exception tracking, audit response",
  },
];

export const proofPoints = [
  "Practical security governance",
  "Clear audit evidence",
  "Privacy and AI governance that line up",
  "Documentation people can use",
  "Risk registers and control mapping",
  "Control ownership across teams",
];

export const experienceItems = [
  {
    role: "Information Security Specialist - GRC",
    company: currentWorkplace,
    period: "June 2025 - Present",
    summary:
      "My current role sits across GRC program management, audit support, vendor risk, and risk ownership.",
    details: [
      "Manage GRC work across ISO 27001, ISO 27701, SOC 2, and DORA, including audit support and core documentation.",
      "Lead vendor risk assessments and review third-party evidence across ISO/SOC reports, IAM, backups, encryption, and endpoint protection.",
      "Maintain the enterprise risk register, support risk assessments, and work with risk owners on treatment actions.",
      "Review new tools and vendors for data handling, architecture, and compliance risks.",
      "Support business continuity and crisis communication documentation, including activation workflows and escalation processes.",
      "Collaborate with Engineering, Legal, People, and Ops teams to strengthen controls and compliance across the organization.",
    ],
    tags: ["GRC", "Vendor risk", "DORA", "Business continuity"],
  },
  {
    role: "IT Specialist",
    company: "Strolid",
    period: "May 2022 - May 2025",
    summary:
      "This role built the foundation for my security and compliance work across policies, audits, incidents, and IT controls.",
    details: [
      "Implemented and maintained IT security policies across ISO 27001, PCI DSS, NIST, GDPR, and related requirements.",
      "Conducted risk assessments, managed IT risk registers, and supported audits.",
      "Monitored security incidents, assessed vulnerabilities, and supported compliance activities.",
      "Worked with IT security tools, access controls, and business continuity planning.",
      "Collaborated with stakeholders on security awareness and vendor compliance.",
    ],
    tags: ["IT security", "Risk assessments", "Access controls", "Security awareness"],
  },
];

export const workHighlights = [
  {
    title: "Keeping audit evidence usable",
    body: "I work on control performance, ownership, exceptions, and review cadence without turning evidence into busywork.",
    tags: ["Control narratives", "Evidence libraries", "Audit responses"],
    Icon: FileMagnifyingGlassIcon,
  },
  {
    title: "Connecting privacy and security",
    body: "I bring privacy expectations into security control work so policies, assessments, and procedures support each other.",
    tags: ["PII controls", "Risk documentation", "Clear reporting"],
    Icon: FingerprintIcon,
  },
  {
    title: "Making AI governance practical",
    body: "I support AI governance with controls for accountability, data provenance, risk review, and management documentation.",
    tags: ["ISO 42001 alignment", "AI risk reviews", "Governance documents"],
    Icon: StrategyIcon,
  },
];

export const credentials = [
  "ISO 27001",
  "ISO 27701",
  "ISO 42001",
  "SOC 2",
  "DORA",
  "PCI DSS",
  "NIST",
  "GDPR",
  "Information Security",
  "Privacy",
  "AI Governance",
  "Vendor Risk",
  "Business Continuity",
  "Risk Management",
  "MSc Information Systems Management",
];

export const contactLinks = [
  {
    label: emailAddress,
    href: emailUrl,
    Icon: EnvelopeSimpleIcon,
  },
  {
    label: phoneNumber,
    href: phoneUrl,
    Icon: PhoneIcon,
  },
  {
    label: "Connect on LinkedIn",
    href: linkedinUrl,
    Icon: LinkedinLogoIcon,
    external: true,
  },
];
