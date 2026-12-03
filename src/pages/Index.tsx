import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Clock,
  FlaskConical,
  Hand,
  MessagesSquare,
  ScanEye,
  Server,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import FadeIn from "@/components/FadeIn";
import Seo from "@/components/Seo";
import GithubActivity from "@/components/GithubActivity";
import GlassCard from "@/components/home/GlassCard";
import Magnetic from "@/components/home/Magnetic";
import StatusDot from "@/components/home/StatusDot";
import { personalInfo, projects } from "@/data/portfolio";
import { getAllPosts, formatDate } from "@/lib/posts";

// What I work on, each with a one-line proof instead of a generic slogan.
const focusAreas: { icon: LucideIcon; label: string; desc: string }[] = [
  {
    icon: ScanEye,
    label: "Computer Vision",
    desc: "Pose models, calibration and tracking, live on a factory line",
  },
  {
    icon: MessagesSquare,
    label: "LLM & RAG Systems",
    desc: "Agents, retrieval and structured outputs, tested end to end",
  },
  {
    icon: Server,
    label: "Backend & APIs",
    desc: "FastAPI, PostgreSQL and Docker, built to run 24/7",
  },
  {
    icon: FlaskConical,
    label: "Research & Evaluation",
    desc: "Fair baselines, sealed test sets, honest results",
  },
];

// Keep the writing grid from looking empty when there are only one or two posts.
const postGridCols: Record<number, string> = {
  1: "md:grid-cols-1 md:max-w-md",
  2: "md:grid-cols-2",
};

const Index = () => {
  const latestPosts = getAllPosts().slice(0, 3);
  const featured = projects.filter((p) => p.featured);
  const airCanvas = projects.find((p) => p.demo === "/projects/air-canvas");

  return (
    <div>
      <Seo
        title="AI & Software Engineer"
        description={personalInfo.tagline}
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: personalInfo.name,
          jobTitle: personalInfo.title,
          url: "https://amanparganiha.github.io/",
          image: `https://amanparganiha.github.io${personalInfo.photo}`,
          email: `mailto:${personalInfo.email}`,
          worksFor: { "@type": "Organization", name: "Janyu Tech" },
          alumniOf: [
            { "@type": "CollegeOrUniversity", name: "IIIT Naya Raipur" },
            { "@type": "CollegeOrUniversity", name: "Shri Shankaracharya Technical Campus Bhilai" },
          ],
          knowsAbout: [
            "Computer Vision",
            "Machine Learning",
            "Large Language Models",
            "Retrieval-Augmented Generation",
            "Backend Engineering",
          ],
          sameAs: Object.values(personalInfo.social),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden pb-12 pt-16 md:pb-16 md:pt-32">
        {/* Soft indigo aurora, translucent so the starfield still reads through */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-[12%] top-[8%] h-80 w-80 rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute bottom-[6%] right-[14%] h-72 w-72 rounded-full bg-primary/10 blur-[120px]" />
        </div>

        <div className="mx-auto max-w-6xl px-6">
          {/* Text first on phones so the name and headline open the page */}
          <div className="flex flex-col items-center gap-10 md:flex-row md:gap-16">
            <div className="flex-1">
              <FadeIn>
                <span className="inline-flex max-w-full items-center gap-3 rounded-full border border-border/60 bg-card/40 px-4 py-1.5 backdrop-blur-xl">
                  <StatusDot label={personalInfo.status} />
                </span>
              </FadeIn>

              <FadeIn delay={0.05}>
                <p className="mt-6 font-mono text-xs uppercase tracking-[0.3em] text-primary/80">
                  [ AI · ML · SYSTEMS ]
                </p>
              </FadeIn>

              <FadeIn delay={0.1}>
                <h1 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
                  I'm{" "}
                  <span className="text-primary">{personalInfo.name}</span>
                  <span className="mt-3 block text-foreground/90">
                    {personalInfo.heroHeadline}
                  </span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.18}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  {personalInfo.heroSub}
                </p>
              </FadeIn>

              <FadeIn delay={0.25}>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <Button asChild size="lg">
                      <Link to="/projects">
                        View Projects <ArrowRight className="ml-1" size={16} />
                      </Link>
                    </Button>
                  </Magnetic>
                  <Magnetic>
                    <Button asChild variant="outline" size="lg">
                      <Link to="/resume">Resume</Link>
                    </Button>
                  </Magnetic>
                </div>
              </FadeIn>
            </div>

            {/* Profile photo: glass frame with an indigo glow ring */}
            <FadeIn delay={0.15} className="flex-shrink-0">
              <div className="group relative">
                <div className="absolute -inset-3 rounded-[1.75rem] bg-primary/20 blur-2xl transition-opacity duration-500 group-hover:opacity-80" />
                <div className="relative h-60 w-40 overflow-hidden rounded-3xl border border-border/60 bg-card/40 p-1.5 shadow-2xl backdrop-blur-xl md:h-96 md:w-60">
                  <div className="h-full w-full overflow-hidden rounded-[1.35rem] ring-1 ring-primary/30">
                    <img
                      src={personalInfo.photo}
                      alt={personalInfo.name}
                      width={480}
                      height={501}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
                {/* Coordinate-style caption */}
                <p className="mt-4 text-center font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {personalInfo.location} · M.Tech AI/ML
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Selected work: a short teaser; the full list lives on /projects */}
      {featured.length > 0 && (
        <section className="py-16">
          <div className="mx-auto max-w-6xl px-6">
            <FadeIn>
              <div className="mb-8 flex items-center justify-between">
                <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  Selected work
                </h2>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/projects">
                    All {projects.length} projects <ArrowRight size={14} className="ml-1" />
                  </Link>
                </Button>
              </div>
            </FadeIn>
            <div className="grid gap-6 md:grid-cols-3">
              {featured.map((project, i) => (
                <FadeIn key={project.id} delay={i * 0.08}>
                  <Link
                    to={project.caseStudy ?? `/projects?p=${project.id}`}
                    className="block h-full"
                  >
                    <GlassCard hover className="flex h-full flex-col p-6">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        {/* Primary label only, so the cards keep a one-row header */}
                        <Badge variant="secondary" className="text-xs">
                          {project.categories[0]}
                        </Badge>
                        {project.caseStudy && (
                          <Badge variant="outline" className="gap-1 text-xs">
                            <BookOpen size={11} /> Case study
                          </Badge>
                        )}
                        {project.demo && (
                          <Badge className="gap-1 text-xs">
                            <Sparkles size={11} /> Live
                          </Badge>
                        )}
                      </div>
                      <h3 className="mb-2 font-semibold tracking-tight">{project.title}</h3>
                      <p className="line-clamp-3 text-sm text-muted-foreground">
                        {project.description}
                      </p>
                      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                        {project.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded bg-muted/60 px-2 py-0.5 text-xs text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeIn>
            <h2 className="mb-10 text-2xl font-semibold tracking-tight md:text-3xl">
              About
            </h2>
          </FadeIn>
          <div className="grid items-start gap-12 md:grid-cols-2">
            <FadeIn delay={0.1}>
              <p className="text-lg leading-relaxed text-muted-foreground">
                {personalInfo.about}
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {focusAreas.map((item) => (
                  <GlassCard key={item.label} hover className="h-full p-5">
                    <item.icon size={20} strokeWidth={1.5} className="mb-3 text-primary" />
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm text-foreground/80">{item.desc}</p>
                  </GlassCard>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Live demo: Air Canvas */}
      {airCanvas && (
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <FadeIn>
              <GlassCard hover className="relative overflow-hidden p-8 md:p-10">
                {/* Soft glow accent in the card's corner */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/10 blur-[80px]" />
                <div className="flex flex-col gap-8 md:flex-row md:items-center">
                  <div className="flex-1">
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      <Badge className="gap-1 text-xs">
                        <Sparkles size={11} /> Live
                      </Badge>
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Runs in your browser · no install
                      </span>
                    </div>
                    <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                      Air Canvas
                    </h2>
                    <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted-foreground">
                      {airCanvas.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {airCanvas.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-muted/60 px-2 py-0.5 text-xs text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-7">
                      <Button asChild size="lg">
                        <Link to="/projects/air-canvas">
                          Try it live <ArrowRight className="ml-1" size={16} />
                        </Link>
                      </Button>
                    </div>
                  </div>
                  {/* Decorative panel, same icon language as the focus-area cards */}
                  <div className="hidden flex-shrink-0 md:block">
                    <div className="flex h-40 w-40 items-center justify-center rounded-3xl border border-border/60 bg-card/40 ring-1 ring-primary/20">
                      <Hand size={56} strokeWidth={1.25} className="text-primary" />
                    </div>
                  </div>
                </div>
              </GlassCard>
            </FadeIn>
          </div>
        </section>
      )}

      {/* Live GitHub activity */}
      <GithubActivity />

      {/* Latest writing */}
      {latestPosts.length > 0 && (
        <section className="border-t border-border/50 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <FadeIn>
              <div className="mb-8 flex items-center justify-between">
                <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  Latest writing
                </h2>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/blogs">
                    All posts <ArrowRight size={14} className="ml-1" />
                  </Link>
                </Button>
              </div>
            </FadeIn>
            <div className={`grid gap-6 ${postGridCols[latestPosts.length] ?? "md:grid-cols-3"}`}>
              {latestPosts.map((post, i) => (
                <FadeIn key={post.slug} delay={i * 0.08}>
                  <Link to={`/blogs/${post.slug}`} className="block h-full">
                    <GlassCard hover className="flex h-full flex-col p-6">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        {post.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock size={12} /> {post.readTime}
                        </span>
                      </div>
                      <h3 className="mb-2 font-semibold tracking-tight">{post.title}</h3>
                      <p className="line-clamp-3 text-sm text-muted-foreground">
                        {post.excerpt}
                      </p>
                      <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {formatDate(post.date)}
                      </p>
                    </GlassCard>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Index;
