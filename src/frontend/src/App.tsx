import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowDown,
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { AnimatePresence, type Variants, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useProfile, useProjects } from "./hooks/useQueries";

/* ─── Smooth-scroll helper ─────────────────────────────────── */
function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

/* ─── Stagger animation variants ───────────────────────────── */
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

/* ─── Nav ───────────────────────────────────────────────────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "About", target: "about" },
    { label: "Projects", target: "projects" },
    { label: "Contact", target: "contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border/60 shadow-[0_1px_32px_oklch(0_0_0/0.4)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          className="font-display font-semibold text-lg text-foreground tracking-tight hover:text-primary transition-colors"
        >
          <span className="text-primary">{"{"}</span>
          <span className="mx-1">portfolio</span>
          <span className="text-primary">{"}"}</span>
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link, i) => (
            <li key={link.target}>
              <button
                type="button"
                data-ocid={`nav.link.${i + 1}`}
                onClick={() => scrollTo(link.target)}
                className="nav-link text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <Button
              size="sm"
              onClick={() => scrollTo("contact")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium"
            >
              Hire me
            </Button>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-background/95 backdrop-blur-md border-b border-border/60"
          >
            <ul className="px-6 py-4 flex flex-col gap-4">
              {links.map((link, i) => (
                <li key={link.target}>
                  <button
                    type="button"
                    data-ocid={`nav.link.${i + 1}`}
                    onClick={() => {
                      scrollTo(link.target);
                      setOpen(false);
                    }}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ─── Hero ──────────────────────────────────────────────────── */
function Hero({
  profile,
}: { profile: { name: string; title: string; bio: string } | undefined }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/portfolio-hero-bg.dim_1600x900.jpg"
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      </div>

      {/* Decorative amber orb */}
      <div
        className="absolute top-1/4 right-1/4 w-[480px] h-[480px] rounded-full opacity-10 blur-[120px] pointer-events-none"
        style={{ background: "oklch(0.78 0.16 78)" }}
      />
      <div
        className="absolute bottom-1/4 left-1/6 w-[320px] h-[320px] rounded-full opacity-8 blur-[100px] pointer-events-none"
        style={{ background: "oklch(0.65 0.12 200)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          {/* Eyebrow */}
          <motion.div variants={item} className="flex items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-primary tracking-widest uppercase">
              <MapPin size={12} />
              Available for work
            </span>
            <span className="h-px w-12 bg-primary/50" />
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={item}
            className="font-display text-6xl sm:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-tight text-foreground mb-4"
          >
            {profile ? (
              <>
                {profile.name.split(" ").map((word, i) => (
                  <span
                    key={word}
                    className={`block ${i === 1 ? "text-primary italic" : ""}`}
                  >
                    {word}
                  </span>
                ))}
              </>
            ) : (
              <Skeleton className="h-28 w-3/4 bg-muted" />
            )}
          </motion.h1>

          {/* Title */}
          <motion.p
            variants={item}
            className="text-lg sm:text-xl text-muted-foreground font-medium mt-6 mb-5 max-w-xl"
          >
            {profile ? (
              profile.title
            ) : (
              <Skeleton className="h-6 w-96 bg-muted" />
            )}
          </motion.p>

          {/* Bio */}
          <motion.p
            variants={item}
            className="text-base text-muted-foreground leading-relaxed max-w-lg mb-8"
          >
            {profile ? (
              profile.bio
            ) : (
              <span className="block space-y-2">
                <Skeleton className="h-4 w-full bg-muted" />
                <Skeleton className="h-4 w-5/6 bg-muted" />
                <Skeleton className="h-4 w-4/6 bg-muted" />
              </span>
            )}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex items-center gap-4 flex-wrap"
          >
            <Button
              data-ocid="hero.primary_button"
              size="lg"
              onClick={() => scrollTo("contact")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-[0_0_24px_oklch(0.78_0.16_78/0.3)] hover:shadow-[0_0_36px_oklch(0.78_0.16_78/0.5)] transition-shadow"
            >
              <Mail size={16} className="mr-2" />
              Get in touch
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollTo("projects")}
              className="border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/50"
            >
              View my work
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          onClick={() => scrollTo("about")}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
          aria-label="Scroll down"
        >
          <span className="text-xs font-mono tracking-widest uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 1.8,
              ease: "easeInOut",
            }}
          >
            <ArrowDown size={16} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}

/* ─── About ─────────────────────────────────────────────────── */
function About({
  profile,
}: { profile: { bio: string; skills: string[] } | undefined }) {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Section heading */}
          <motion.div variants={item} className="flex items-center gap-4 mb-16">
            <span className="font-mono text-xs text-primary tracking-widest uppercase">
              02 / About
            </span>
            <span className="h-px flex-1 max-w-[80px] bg-border" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left — background text */}
            <motion.div variants={item}>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-tight text-foreground mb-6">
                Art drawn from
                <br />
                <em className="text-primary">the soul.</em>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Fashion illustration is where observation meets imagination.
                  Every line I draw captures movement, texture, and the quiet
                  drama of cloth in motion — a discipline that demands both
                  technical precision and an artist's intuitive eye.
                </p>
                <p>
                  My practice spans hand-rendered sketching and painting to
                  intricate embroidery work, always rooted in a deep respect for
                  the craft. I find beauty in the details most people overlook:
                  the fall of a sleeve, the rhythm of a pleated hem, the tension
                  of a thread pulled tight.
                </p>
                <p>
                  Whether creating original fashion plates, bespoke
                  illustrations for designers, or mixed-media textile art, I
                  bring the same patience and passion to every piece — work made
                  to endure.
                </p>
              </div>
            </motion.div>

            {/* Right — skills */}
            <motion.div variants={item}>
              <h3 className="font-display text-2xl font-medium text-foreground mb-6">
                Skills & tools
              </h3>
              {profile ? (
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04, duration: 0.3 }}
                      className="skill-tag px-3 py-1.5 rounded-full text-sm font-medium text-foreground border border-border/60 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {[
                    "s1",
                    "s2",
                    "s3",
                    "s4",
                    "s5",
                    "s6",
                    "s7",
                    "s8",
                    "s9",
                    "s10",
                  ].map((k) => (
                    <Skeleton
                      key={k}
                      className="h-8 w-20 rounded-full bg-muted"
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Project Card ──────────────────────────────────────────── */
function ProjectCard({
  project,
  index,
  imageSrc,
}: {
  project: { title: string; description: string; tags: string[]; url?: string };
  index: number;
  imageSrc?: string;
}) {
  return (
    <motion.div
      data-ocid={`projects.item.${index + 1}`}
      variants={item}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="group h-full bg-card border-border/50 hover:border-primary/40 transition-all duration-300 hover:shadow-[0_8px_32px_oklch(0.78_0.16_78/0.12)] overflow-hidden">
        {/* Top accent line on hover */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/0 to-transparent group-hover:via-primary/60 transition-all duration-500" />

        {/* Project image */}
        {imageSrc && (
          <div className="relative overflow-hidden w-full h-52">
            <img
              src={imageSrc}
              alt={project.title}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
          </div>
        )}

        <CardContent className="p-6 flex flex-col gap-4 h-full">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                aria-label={`Visit ${project.title}`}
              >
                <ExternalLink size={15} />
              </a>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground leading-relaxed flex-1">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs font-mono font-medium bg-secondary/70 text-muted-foreground border-none"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/* ─── Projects ──────────────────────────────────────────────── */
const FALLBACK_PROJECTS = [
  {
    title: "Couture Illustration",
    description:
      "A pen-and-ink fashion illustration series capturing the grandeur of haute couture — elaborate gowns rendered with expressive linework and delicate shading.",
    tags: ["Pen & Ink", "Fashion Illustration", "Couture"],
  },
  {
    title: "Botanical Embroidery",
    description:
      "Hand-embroidered botanical motifs on silk, combining satin stitch, French knots, and goldwork techniques to create richly textured textile art.",
    tags: ["Embroidery", "Textile Art", "Botanical"],
  },
  {
    title: "Figure Studies in Watercolour",
    description:
      "A series of loose, expressive watercolour figure studies exploring movement, drape, and the human form as seen through the lens of fashion.",
    tags: ["Watercolour", "Painting", "Figure Drawing"],
  },
  {
    title: "Editorial Sketches",
    description:
      "Fashion editorial sketches created for designers and stylists — rapid yet precise, capturing garment silhouette and attitude in a single confident stroke.",
    tags: ["Sketching", "Editorial", "Fashion Design"],
  },
  {
    title: "Mixed Media Portraits",
    description:
      "Portrait series blending graphite drawing with collage, paint, and stitch work — each piece a meditation on identity, adornment, and personal style.",
    tags: ["Mixed Media", "Portrait", "Drawing"],
  },
  {
    title: "Textile Surface Design",
    description:
      "Pattern and surface designs developed for fabric printing, merging hand-drawn motifs with repeat structure for fashion and interior applications.",
    tags: ["Surface Design", "Embroidery", "Painting"],
  },
];

function Projects() {
  const { data: projects, isLoading, isError } = useProjects();
  const displayProjects =
    projects && projects.length > 0 ? projects : FALLBACK_PROJECTS;

  return (
    <section
      id="projects"
      className="py-24 lg:py-32 bg-gradient-to-b from-transparent via-muted/20 to-transparent"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Section heading */}
          <motion.div variants={item} className="flex items-center gap-4 mb-4">
            <span className="font-mono text-xs text-primary tracking-widest uppercase">
              03 / Projects
            </span>
            <span className="h-px flex-1 max-w-[80px] bg-border" />
          </motion.div>
          <motion.h2
            variants={item}
            className="font-display text-4xl sm:text-5xl font-semibold text-foreground mb-4"
          >
            Selected work
          </motion.h2>
          <motion.p
            variants={item}
            className="text-muted-foreground max-w-lg mb-12"
          >
            A selection of original artwork spanning fashion illustration,
            embroidery, and fine art.
          </motion.p>

          {/* Loading */}
          {isLoading && (
            <div
              data-ocid="projects.loading_state"
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {["p1", "p2", "p3", "p4", "p5", "p6"].map((k) => (
                <Skeleton key={k} className="h-52 rounded-lg bg-muted" />
              ))}
            </div>
          )}

          {/* Error */}
          {isError && (
            <div
              data-ocid="projects.error_state"
              className="text-center py-16 text-muted-foreground"
            >
              <p className="font-medium text-destructive mb-1">
                Failed to load projects
              </p>
              <p className="text-sm">Please refresh the page to try again.</p>
            </div>
          )}

          {/* Grid */}
          {!isLoading && !isError && (
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {displayProjects.map((project, i) => (
                <ProjectCard
                  key={`${project.title}-${i}`}
                  project={project}
                  index={i}
                  imageSrc={
                    i === 0
                      ? "/assets/uploads/IMG_1756-1.JPEG"
                      : i === 1
                        ? "/assets/uploads/behance_project_1772172466486-1.jpg"
                        : undefined
                  }
                />
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Contact ───────────────────────────────────────────────── */
function Contact({ email }: { email: string | undefined }) {
  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Section heading */}
          <motion.div variants={item} className="flex items-center gap-4 mb-16">
            <span className="font-mono text-xs text-primary tracking-widest uppercase">
              04 / Contact
            </span>
            <span className="h-px flex-1 max-w-[80px] bg-border" />
          </motion.div>

          <div className="max-w-2xl mx-auto text-center">
            <motion.h2
              variants={item}
              className="font-display text-5xl sm:text-6xl font-semibold leading-tight text-foreground mb-6"
            >
              Let's build
              <br />
              <em className="text-primary">something great.</em>
            </motion.h2>

            <motion.p
              variants={item}
              className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-md mx-auto"
            >
              Open to commissions, collaborations, and creative projects. If
              you'd like a custom illustration or want to work together, I'd
              love to hear from you.
            </motion.p>

            <motion.div variants={item}>
              {email ? (
                <motion.a
                  href={`mailto:${email}`}
                  data-ocid="contact.primary_button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg shadow-[0_0_40px_oklch(0.78_0.16_78/0.35)] hover:shadow-[0_0_56px_oklch(0.78_0.16_78/0.55)] transition-shadow duration-300"
                >
                  <Mail size={20} />
                  {email}
                </motion.a>
              ) : (
                <Skeleton className="h-14 w-72 rounded-full bg-muted mx-auto" />
              )}
            </motion.div>

            {/* Social-proof note */}
            <motion.p
              variants={item}
              className="text-muted-foreground/60 text-sm mt-8 font-mono"
            >
              I respond within 24 hours.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Footer ────────────────────────────────────────────────── */
function Footer({ email }: { email: string | undefined }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border/40 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Github size={14} />
          {email && (
            <a
              href={`mailto:${email}`}
              className="hover:text-primary transition-colors"
            >
              {email}
            </a>
          )}
        </div>
        <p>
          © {year}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            Built with ♥ using caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

/* ─── App ───────────────────────────────────────────────────── */
export default function App() {
  const { data: profile } = useProfile();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Projects />
        <Contact email={profile?.workEmail} />
      </main>
      <Footer email={profile?.workEmail} />
    </div>
  );
}
