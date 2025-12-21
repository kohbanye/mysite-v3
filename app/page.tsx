import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { SocialIconLink } from "@/components/ui/social-icon-link";
import { getAllPosts } from "@/lib/blog";
import { socialLinks } from "@const/urls";
import Link from "next/link";
import {
  FaArrowRight,
  FaGithub,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";
import {
  SiDocker,
  SiGo,
  SiNextdotjs,
  SiPython,
  SiPytorch,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const skills = [
  { label: "TypeScript", icon: SiTypescript },
  { label: "Next.js", icon: SiNextdotjs },
  { label: "React", icon: SiReact },
  { label: "Tailwind CSS", icon: SiTailwindcss },
  { label: "Python", icon: SiPython },
  { label: "PyTorch", icon: SiPytorch },
  { label: "Golang", icon: SiGo },
  { label: "Docker", icon: SiDocker },
] as const;

const Home = () => {
  const latestPosts = getAllPosts().slice(0, 2);

  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 space-y-24 py-12 sm:py-16 md:py-24">
      {/* Hero */}
      <section>
        <Reveal className="max-w-3xl flex flex-col gap-2 sm:gap-4">
          <div className="flex flex-col gap-1">
            <Badge variant="secondary">Researcher • Software Engineer</Badge>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
              Hi, I'm Koh.
            </h1>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-lg">
              A bio/cheminformatics researcher and full-stack software engineer.
              <br />I enjoy coding, watching movies, and photography.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <SocialIconLink
                href={socialLinks.github}
                label="GitHub"
                icon={<FaGithub size={20} aria-hidden="true" />}
              />
              <SocialIconLink
                href={socialLinks.x}
                label="X"
                icon={<FaXTwitter size={20} aria-hidden="true" />}
              />
              <SocialIconLink
                href={socialLinks.instagram}
                label="Instagram"
                icon={<FaInstagram size={20} aria-hidden="true" />}
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ring-offset-background bg-foreground text-background hover:bg-foreground/90 h-10 px-4"
              >
                About Me
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ring-offset-background border border-border bg-background hover:bg-foreground/5 h-10 px-4"
              >
                Read Blog
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Skills */}
      <section id="skills">
        <Reveal className="flex flex-col gap-4">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Skills
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {skills.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="rounded-md border border-border p-4 text-sm flex items-center gap-3 text-nowrap"
              >
                <Icon size={20} className="shrink-0" />
                <span className="leading-none">{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Blog Preview */}
      <section id="blog">
        <Reveal className="flex flex-col gap-4">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Latest Posts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {latestPosts.map((post) => (
              <article
                key={post.slug}
                className="rounded-md border border-border p-6 hover:bg-foreground/2 transition-colors flex flex-col gap-4 cursor-pointer group"
              >
                <h3 className="text-lg font-medium group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {post.description}
                </p>
                <div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-foreground inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    Read post
                    <FaArrowRight
                      size={12}
                      className="-rotate-45 group-hover:rotate-0 transition-transform duration-300"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Home;
