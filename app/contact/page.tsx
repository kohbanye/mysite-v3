import { ObfuscatedEmail } from "@/components/ui/obfuscated-email";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Contact — ${siteConfig.name}`,
  description: "Get in touch with me.",
};

const ContactPage = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 space-y-8 py-12 sm:py-16 md:py-24">
      {/* Hero */}
      <section>
        <Reveal className="max-w-3xl flex flex-col gap-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
            Contact
          </h1>
        </Reveal>
      </section>

      {/* Contact Info */}
      <section>
        <Reveal className="flex flex-col gap-4 max-w-3xl">
          <div className="grid gap-6 text-base leading-relaxed pl-1">
            <div className="flex flex-col gap-1.5">
              <span className="font-medium text-muted-foreground text-sm tracking-wider">
                Name
              </span>
              <span className="text-lg">Koh Sakano</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-medium text-muted-foreground text-sm tracking-wider">
                E-mail
              </span>
              <ObfuscatedEmail
                username="kohbanye"
                domain="gmail.com"
                className="text-lg"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-medium text-muted-foreground text-sm tracking-wider">
                Lab E-mail
              </span>
              <ObfuscatedEmail
                username="sakano"
                domain="li.comp.isct.ac.jp"
                className="text-lg"
              />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default ContactPage;
