import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import Link from "next/link";

const skills = [
  "TypeScript",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Python",
  "PyTorch",
  "PostgreSQL",
  "Docker",
];

const projects = [
  {
    title: "Project 1",
    description: "Description of project 1",
    skills: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Node.js"],
  },
  {
    title: "Project 2",
    description: "Description of project 2",
    skills: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Node.js"],
  },
];

const Home = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 space-y-24 py-12 sm:py-16 md:py-24">
      {/* Hero */}
      <section>
        <Reveal className="max-w-3xl flex flex-col gap-2 sm:gap-4">
          <div className="flex flex-col gap-1">
            <Badge variant="secondary">Software Engineer • Researcher</Badge>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
              Hi, I'm Koh.
            </h1>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-lg">
              Full-stack software engineer and bio/cheminformatics researcher. I
              craft performant web apps and research tools. Expertise in
              TypeScript and Python.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="#projects"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ring-offset-background bg-foreground text-background hover:bg-foreground/90 h-10 px-4"
            >
              View Projects
            </Link>
            <Link
              href="#blog"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ring-offset-background bg-card text-foreground border border-border hover:bg-card/80 h-10 px-4"
            >
              Read Blog
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Skills */}
      <section id="skills">
        <Reveal className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Skills
            </h2>
            <p className="text-muted-foreground">
              Primary tools and technologies.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {skills.map((skill) => (
              <div
                key={skill}
                className="rounded-md border border-border p-4 text-sm"
              >
                {skill}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Projects Preview */}
      <section id="projects">
        <Reveal className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Featured Projects
            </h2>
            <p className="text-muted-foreground">
              Highlights from recent work.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {projects.map((project) => (
              <article
                key={project.title}
                className="rounded-lg border border-border p-6 hover:bg-foreground/5 transition-colors flex flex-col gap-4"
              >
                <h3 className="text-lg font-medium">{project.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.skills.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div>
                  <Link
                    href="/projects"
                    className="text-foreground underline-offset-4 hover:underline"
                  >
                    Learn more →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Blog Preview */}
      <section id="blog">
        <Reveal className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Latest Posts
            </h2>
            <p className="text-muted-foreground">
              Recent writing on engineering and research.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* TODO: display actual blog posts */}
            {[1, 2].map((i) => (
              <article
                key={i}
                className="rounded-lg border border-border p-6 hover:bg-foreground/5 transition-colors flex flex-col gap-4"
              >
                <h3 className="text-lg font-medium">Post title {i}</h3>
                <p className="text-sm text-muted-foreground">
                  Brief summary of the post.
                </p>
                <div>
                  <Link
                    href="/blog"
                    className="text-foreground underline-offset-4 hover:underline"
                  >
                    Read post →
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
