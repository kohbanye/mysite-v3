import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";
import { aboutContent } from "@/content/about";
import type { Metadata } from "next";
import { FaBook, FaClock, FaCode, FaFlask, FaUser } from "react-icons/fa6";

export const metadata: Metadata = {
  title: `About — ${siteConfig.name}`,
  description:
    "About me. Background, research interests, and engineering focus.",
};

const AboutPage = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 space-y-16 py-12 sm:py-16 md:py-24">
      {/* Hero */}
      <section>
        <Reveal className="max-w-3xl flex flex-col gap-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
            {aboutContent.hero.title}
          </h1>
        </Reveal>
      </section>

      {/* Bio */}
      <section>
        <Reveal className="flex flex-col gap-4 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight flex items-center gap-3">
            <FaUser size={28} />
            {aboutContent.bio.title}
          </h2>
          <div className="space-y-4 text-base leading-relaxed pl-1">
            {aboutContent.bio.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Publications */}
      <section>
        <Reveal className="flex flex-col gap-4 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight flex items-center gap-3">
            <FaBook size={28} />
            {aboutContent.publications.title}
          </h2>
          <div className="space-y-6 pl-1">
            {aboutContent.publications.items.map((section) => (
              <div key={section.category} className="space-y-3">
                <h3 className="text-lg font-medium text-muted-foreground">
                  {section.category}
                </h3>
                <ul className="space-y-3">
                  {section.list.map((item) => (
                    <li key={item} className="flex gap-3 items-start">
                      <span className="mt-2.5 text-primary shrink-0">
                        <div className="size-1.5 rounded-full bg-foreground" />
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Timeline */}
      <section>
        <Reveal className="flex flex-col gap-4">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight flex items-center gap-3">
            <FaClock size={28} />
            {aboutContent.timeline.title}
          </h2>
          <ol className="flex flex-col pl-1">
            {aboutContent.timeline.items.map((item) => (
              <li
                key={`${item.date}-${item.title}`}
                className="grid grid-cols-[1.5rem_1fr] gap-4"
              >
                <div className="grid grid-rows-[1.25rem_1fr] justify-items-center">
                  <span className="mt-1.5 size-3 rounded-full border border-foreground/40 bg-background" />
                  <span className="w-px bg-foreground/25" />
                </div>
                <div className="flex flex-col gap-1 pb-6">
                  <time className="text-sm text-muted-foreground">
                    {item.date}
                  </time>
                  <p className="text-base leading-relaxed">{item.title}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* Research */}
      <section>
        <Reveal className="flex flex-col gap-4">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight flex items-center gap-3">
            <FaFlask size={28} />
            {aboutContent.research.title}
          </h2>
          <ul className="space-y-3">
            {aboutContent.research.interests.map((item) => (
              <li key={item} className="flex gap-3 items-start">
                <span className="mt-2.5 text-primary shrink-0">
                  <div className="size-1.5 rounded-full bg-foreground" />
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Engineering */}
      <section>
        <Reveal className="flex flex-col gap-4 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight flex items-center gap-3">
            <FaCode size={28} />
            {aboutContent.engineering.title}
          </h2>
          <ul className="space-y-3">
            {aboutContent.engineering.bullets.map((item) => (
              <li key={item} className="flex gap-3 items-start">
                <span className="mt-2.5 text-primary shrink-0">
                  <div className="size-1.5 rounded-full bg-foreground" />
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </div>
  );
};

export default AboutPage;
