type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  tone = "light",
  as = "h2",
}: SectionHeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";
  const Heading = as;

  return (
    <div className={centered ? "mx-auto max-w-4xl text-center" : "max-w-4xl"}>
      <p
        className={`eyebrow ${centered ? "justify-center before:hidden" : ""} ${
          dark ? "text-[#f1bd69]!" : ""
        }`}
      >
        {eyebrow}
      </p>
      <Heading
        className={`font-display mt-6 text-5xl font-semibold leading-none text-pretty sm:text-6xl lg:text-7xl ${
          dark ? "text-[#fbfcfa]" : "text-[#11171a]"
        }`}
      >
        {title}
      </Heading>
      {body ? (
        <p
          className={`mt-7 max-w-2xl text-base leading-8 sm:text-lg ${
            centered ? "mx-auto" : ""
          } ${dark ? "text-white/62" : "text-[#5b6768]"}`}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}
