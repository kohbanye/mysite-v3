import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";
import { aboutContent } from "@/content/about";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `About — ${siteConfig.name}`,
  description:
    "Background, research interests, and engineering focus. Learn what I do and how to work with me.",
};

const AboutPage = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 space-y-16 py-12 sm:py-16 md:py-24">
      {/* Hero */}
      <section>
        <Reveal className="max-w-3xl flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
              {aboutContent.hero.title}
            </h1>
            <p className="text-lg">{aboutContent.hero.subtitle}</p>
          </div>
        </Reveal>
      </section>

      {/* Bio */}
      <section>
        <Reveal className="flex flex-col gap-4 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            {aboutContent.bio.title}
          </h2>
          <div className="space-y-4 text-base leading-relaxed">
            {aboutContent.bio.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Timeline */}
      <section>
        <Reveal className="flex flex-col gap-4">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            {aboutContent.timeline.title}
          </h2>
          <ol className="flex flex-col">
            {aboutContent.timeline.items.map((item) => (
              <li
                key={`${item.date}-${item.title}`}
                className="grid grid-cols-[1.5rem_1fr] gap-4"
              >
                {/* Marker column (dot + vertical line) */}
                <div className="grid grid-rows-[1.25rem_1fr] justify-items-center">
                  <span className="mt-1.5 size-3 rounded-full border border-foreground/40 bg-background" />
                  <span className="w-px bg-foreground/25" />
                </div>

                {/* Content column */}
                <div className="flex flex-col gap-1 pb-4">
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
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            {aboutContent.research.title}
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            {aboutContent.research.interests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Engineering */}
      <section>
        <Reveal className="flex flex-col gap-4 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            {aboutContent.engineering.title}
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            {aboutContent.engineering.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </section>
    </div>
  );
};

export default AboutPage;
