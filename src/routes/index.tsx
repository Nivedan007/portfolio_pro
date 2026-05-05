import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useSpring, useTransform, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Phone,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Award,
  Code2,
  Database,
  Cpu,
  Star,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mohanaprabha R — Full Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Mohanaprabha R, a Full Stack Developer crafting responsive, scalable web applications with clean architecture and thoughtful design.",
      },
      { property: "og:title", content: "Mohanaprabha R — Full Stack Developer" },
      {
        property: "og:description",
        content:
          "Building responsive, scalable web applications with JavaScript, React, Node.js and a love for clean architecture.",
      },
    ],
  }),
  component: Portfolio,
});

const EASE = [0.22, 1, 0.36, 1] as const;
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

function SplitWords({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="reveal-line mr-[0.25em]">
          <span style={{ animationDelay: `${delay + i * 0.06}s` }}>{w}</span>
        </span>
      ))}
    </span>
  );
}

function CursorFollower() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 50, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 500, damping: 50, mass: 0.3 });
  const rx = useSpring(x, { stiffness: 150, damping: 25 });
  const ry = useSpring(y, { stiffness: 150, damping: 25 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHover(!!t.closest("a, button, [data-cursor-hover]"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed top-0 left-0 z-[100] hidden md:block"
      >
        <motion.div
          animate={{ scale: hover ? 0.4 : 1 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber"
        />
      </motion.div>
      <motion.div
        style={{ x: rx, y: ry }}
        className="pointer-events-none fixed top-0 left-0 z-[99] hidden md:block mix-blend-difference"
      >
        <motion.div
          animate={{ scale: hover ? 2.5 : 1, opacity: hover ? 0.6 : 0.3 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="w-10 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber"
        />
      </motion.div>
    </>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0%" }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-amber z-[101]"
    />
  );
}

function Magnetic({ children, strength = 0.3 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });
  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

function Marquee() {
  const items = [
    "Full Stack",
    "React",
    "Node.js",
    "JavaScript",
    "MongoDB",
    "Python",
    "Clean Code",
    "IoT",
    "AI / ML",
  ];
  const row = (
    <div className="flex shrink-0 items-center gap-12 pr-12">
      {items.map((t, i) => (
        <div key={i} className="flex items-center gap-12">
          <span className="font-display text-5xl md:text-7xl font-light italic text-cream/30 hover:text-amber transition-colors duration-500">
            {t}
          </span>
          <Star className="w-5 h-5 text-amber shrink-0" />
        </div>
      ))}
    </div>
  );
  return (
    <div className="py-16 border-y border-border/40 overflow-hidden">
      <div className="flex animate-marquee">
        {row}
        {row}
      </div>
    </div>
  );
}

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden cursor-hide">
      <CursorFollower />
      <ScrollProgress />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Awards />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => scrollY.on("change", (v) => setScrolled(v > 30)), [scrollY]);
  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "backdrop-blur-xl bg-background/70 border-b border-border/40" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        <Magnetic strength={0.4}>
          <a href="#top" className="font-display text-lg md:text-xl tracking-tight">
            Mohanaprabha R
          </a>
        </Magnetic>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          {[
            ["About", "#about"],
            ["Work", "#work"],
            ["Projects", "#projects"],
            ["Contact", "#contact"],
          ].map(([l, h]) => (
            <a key={l} href={h} className="relative group hover:text-foreground transition">
              {l}
              <span className="absolute -bottom-1 left-0 w-full h-px bg-amber origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100 transition-transform duration-500" />
            </a>
          ))}
        </nav>
        <Magnetic>
          <a
            href="mailto:mohanaprabharamalingam@gmail.com"
            className="hidden md:inline-flex items-center gap-2 text-sm border border-border rounded-full px-4 py-2 hover:bg-amber hover:text-amber-foreground hover:border-amber transition"
          >
            Get in touch <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </Magnetic>
      </div>
    </motion.header>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const blob1Y = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative pt-40 pb-32 px-6 lg:px-12 grain min-h-screen flex items-center"
    >
      <div className="absolute inset-0 -z-10">
        <motion.div
          style={{ y: blob1Y }}
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-amber/15 blur-3xl animate-blob"
        />
        <motion.div
          style={{ y: blob2Y }}
          className="absolute bottom-0 right-0 w-[40rem] h-[40rem] rounded-full bg-amber/8 blur-3xl animate-blob"
        />
      </div>
      <motion.div style={{ y, opacity }} className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground mb-8"
        >
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
            className="w-8 h-px bg-amber origin-left block"
          />
          Portfolio · 2026
        </motion.div>

        <h1 className="font-display font-light text-[clamp(3rem,10vw,9rem)] leading-[0.95] tracking-tight text-balance">
          <SplitWords text="Mohana" />
          <span className="reveal-line">
            <span style={{ animationDelay: "0.06s" }} className="italic text-amber">
              prabha
            </span>
          </span>
          <br />
          <SplitWords text="Ramalingam" delay={0.2} />
          <span className="reveal-line">
            <span style={{ animationDelay: "0.5s" }} className="text-amber">
              .
            </span>
          </span>
        </h1>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 0.9, duration: 0.8, ease: EASE }}
          className="mt-12 grid md:grid-cols-3 gap-8 items-end"
        >
          <div className="md:col-span-2">
            <p className="text-xl md:text-2xl font-light text-cream/90 leading-relaxed max-w-2xl text-balance">
              Full Stack Developer crafting responsive, scalable web experiences with clean
              architecture and thoughtful attention to detail.
            </p>
          </div>
          <div className="space-y-3 text-sm font-mono">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-3.5 h-3.5 text-amber" /> Coimbatore, India
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <motion.span
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block w-2 h-2 rounded-full bg-amber"
              />
              Available for opportunities
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8, ease: EASE }}
          className="mt-20 flex flex-wrap gap-4"
        >
          <Magnetic>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 bg-amber text-amber-foreground px-6 py-3 rounded-full text-sm font-medium hover:bg-amber/90 transition relative overflow-hidden"
            >
              <span className="relative z-10">View selected work</span>
              <ArrowUpRight className="w-4 h-4 relative z-10 group-hover:rotate-45 group-hover:translate-x-1 transition duration-300" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-border px-6 py-3 rounded-full text-sm hover:bg-secondary hover:border-amber/50 transition"
            >
              Let's talk
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs font-mono text-muted-foreground"
        >
          <span>Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-amber"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

function SectionHeader({ label, title }: { label: string; title: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: EASE }}
      className="mb-16"
    >
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-amber mb-6 font-mono">
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="w-6 h-px bg-amber origin-left block"
        />
        {label}
      </div>
      <h2 className="font-display font-light text-4xl md:text-6xl tracking-tight text-balance max-w-3xl">
        {title}
      </h2>
    </motion.div>
  );
}

function About() {
  return (
    <section id="about" className="py-32 px-6 lg:px-12 border-t border-border/40">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <SectionHeader
            label="01 / About"
            title={
              <>
                Profile<span className="text-amber">.</span>
              </>
            }
          />
        </div>
        <div className="md:col-span-7 space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            I'm a Full Stack Developer with strong expertise in{" "}
            <span className="text-foreground">
              JavaScript, database design, and system integration
            </span>
            . I enjoy building things that are fast, accessible, and a pleasure to use.
          </p>
          <p>
            Currently pursuing a{" "}
            <span className="text-foreground">B.E. in Computer Science and Engineering</span> at KPR
            Institute of Engineering and Technology — committed to clean architecture, efficient
            problem-solving, and continuous technical growth.
          </p>
          <div className="pt-8 grid grid-cols-2 gap-8 border-t border-border/40">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-amber mb-2">
                Education
              </div>
              <div className="font-display text-xl">B.E. CSE</div>
              <div className="text-sm text-muted-foreground">KPRIET · CGPA 7.90</div>
            </div>
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-amber mb-2">
                Timeline
              </div>
              <div className="font-display text-xl">2023 — Present</div>
              <div className="text-sm text-muted-foreground">Final-year student</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const skillGroups = [
  { icon: Code2, label: "Languages", items: ["Java", "Python", "C", "JavaScript", "HTML", "CSS"] },
  { icon: Cpu, label: "Frameworks & Libraries", items: ["React", "Node.js", "NumPy", "Pandas"] },
  { icon: Database, label: "Databases", items: ["MySQL", "MongoDB"] },
];

function Skills() {
  return (
    <section className="py-32 px-6 lg:px-12 border-t border-border/40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="02 / Toolkit"
          title={
            <>
              The tools I reach for<span className="text-amber">.</span>
            </>
          }
        />
        <div className="grid md:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {skillGroups.map((g, i) => (
            <motion.div
              key={g.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
              whileHover={{ y: -4 }}
              className="bg-card p-8 hover:bg-secondary transition group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber/0 via-amber/0 to-amber/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <motion.div
                whileHover={{ rotate: 12, scale: 1.1 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="relative"
              >
                <g.icon className="w-6 h-6 text-amber mb-6" />
              </motion.div>
              <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3 relative">
                {g.label}
              </div>
              <div className="flex flex-wrap gap-2 relative">
                {g.items.map((s, j) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.12 + j * 0.04 }}
                    whileHover={{
                      scale: 1.08,
                      backgroundColor: "var(--amber)",
                      color: "var(--background)",
                    }}
                    className="text-sm border border-border rounded-full px-3 py-1 cursor-default"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="work" className="py-32 px-6 lg:px-12 border-t border-border/40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="03 / Experience"
          title={
            <>
              Where I've worked<span className="text-amber">.</span>
            </>
          }
        />
        <div className="border-t border-border">
          <div className="grid md:grid-cols-12 gap-8 py-12 border-b border-border group hover:bg-card/30 transition px-4 -mx-4 rounded-lg">
            <div className="md:col-span-2 font-mono text-sm text-muted-foreground">
              05/2025 — 08/2025
            </div>
            <div className="md:col-span-4">
              <div className="font-display text-2xl">Full Stack Developer Intern</div>
              <div className="text-amber font-mono text-sm mt-1">Learnflu</div>
            </div>
            <div className="md:col-span-6 space-y-3 text-muted-foreground">
              <p>
                Developed responsive and interactive web applications, integrating frontend and
                backend components to deliver seamless user experiences.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {["HTML", "CSS", "JavaScript"].map((t) => (
                  <span key={t} className="text-xs font-mono px-2 py-1 bg-secondary rounded">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const projects = [
  {
    n: "01",
    title: "Autonomous AI-Powered Atmospheric Water Generator",
    blurb:
      "An IoT-based atmospheric water generator using a Peltier system — produces 1–2 liters per day from air with real-time sensor monitoring and predictive analytics for performance optimization.",
    tags: ["IoT", "Python", "Predictive Analytics", "Hardware"],
  },
  {
    n: "02",
    title: "PII Detection and Encryption for Secure Data Handling",
    blurb:
      "An AI-based system that detects sensitive personal information across text and image data, applies encryption to ensure privacy compliance, and is optimized for scalability and performance.",
    tags: ["AI / ML", "Security", "Encryption", "Python"],
  },
  {
    n: "03",
    title: "Smart Academic Organizer",
    blurb:
      "An academic management system for schedules, tasks, and deadlines — with integrated reminders, notifications, and tracking features that improve productivity and time management.",
    tags: ["Full Stack", "React", "Node.js", "MongoDB"],
  },
];

function Projects() {
  return (
    <section id="projects" className="py-32 px-6 lg:px-12 border-t border-border/40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="04 / Selected Work"
          title={
            <>
              Projects I'm proud of<span className="text-amber">.</span>
            </>
          }
        />
        <div className="space-y-px bg-border rounded-2xl overflow-hidden border border-border">
          {projects.map((p, i) => (
            <motion.article
              key={p.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
              data-cursor-hover
              className="group relative bg-card p-8 md:p-12 cursor-default overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-amber/5 via-amber/10 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
              />
              <div className="relative grid md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-1 font-mono text-sm text-amber">{p.n}</div>
                <div className="md:col-span-7">
                  <h3 className="font-display text-2xl md:text-3xl font-light leading-tight text-balance transition-all duration-500 group-hover:text-amber group-hover:translate-x-2">
                    {p.title}
                  </h3>
                  <p className="mt-4 text-muted-foreground leading-relaxed max-w-2xl">{p.blurb}</p>
                </div>
                <div className="md:col-span-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono border border-border rounded-full px-3 py-1 transition group-hover:border-amber/50"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="md:col-span-1 flex md:justify-end">
                  <motion.div
                    whileHover={{ rotate: 45, scale: 1.2 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <ArrowUpRight className="w-6 h-6 text-muted-foreground group-hover:text-amber transition" />
                  </motion.div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

const awards = [
  { title: "Ignitron Trophy", sub: "Internal Hackathon — KPRIET" },
  { title: "Smart India Hackathon", sub: "Shortlisted · Top 50 teams (Institute Level)" },
  { title: "KPR Innovsense 2026", sub: "2nd Prize" },
  { title: "Web Development", sub: "Certified" },
];

function Awards() {
  return (
    <section className="py-32 px-6 lg:px-12 border-t border-border/40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="05 / Recognition"
          title={
            <>
              Awards & certificates<span className="text-amber">.</span>
            </>
          }
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {awards.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 30, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="border border-border rounded-2xl p-6 hover:border-amber/50 hover:bg-card transition-colors group"
            >
              <motion.div whileHover={{ rotate: -12, scale: 1.15 }} transition={{ duration: 0.4 }}>
                <Award className="w-5 h-5 text-amber mb-4" />
              </motion.div>
              <div className="font-display text-lg leading-tight group-hover:text-amber transition">
                {a.title}
              </div>
              <div className="text-sm text-muted-foreground mt-2">{a.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="py-32 px-6 lg:px-12 border-t border-border/40 grain relative overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] rounded-full bg-amber/5 blur-3xl" />
      </div>
      <div className="max-w-5xl mx-auto text-center">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-amber mb-6">
          06 / Contact
        </div>
        <h2 className="font-display font-light text-5xl md:text-7xl lg:text-8xl tracking-tight text-balance leading-[0.95]">
          Have a project in mind<span className="text-amber">?</span>
          <br />
          <span className="italic text-amber">Let's build it.</span>
        </h2>
        <p className="mt-8 text-lg text-muted-foreground max-w-xl mx-auto">
          Whether it's an internship, freelance work, or a long-term role — I'd love to hear about
          it.
        </p>
        <ContactForm />
      </div>
    </section>
  );
}

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const to = "mohanaprabharamalingam@gmail.com";
    const subject = `Portfolio contact from ${name || email || "visitor"}`;
    const bodyLines = [] as string[];
    if (name) bodyLines.push(`Name: ${name}`);
    if (email) bodyLines.push(`Email: ${email}`);
    if (message) bodyLines.push(`\n${message}`);
    const body = encodeURIComponent(bodyLines.join("\n"));
    const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = href;
    setSent(true);
  };

  return (
    <div className="mt-12 max-w-xl mx-auto">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <input
          aria-label="Your name"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-md border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground"
        />
        <input
          aria-label="Your email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-md border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground"
        />
        <textarea
          aria-label="Message"
          placeholder="Write your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={6}
          className="w-full rounded-md border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground resize-none"
        />
        <div className="flex items-center justify-center gap-4">
          <button
            type="submit"
            className="inline-flex items-center gap-3 bg-amber text-amber-foreground px-6 py-3 rounded-full font-medium hover:bg-amber/90 transition"
          >
            Send message
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <a
            href="mailto:mohanaprabharamalingam@gmail.com"
            className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-3 hover:bg-secondary transition"
          >
            <Mail className="w-4 h-4" /> or open mail app
          </a>
        </div>
        {sent && (
          <div className="text-center text-sm text-muted-foreground mt-2">
            Your mail client should open — complete the email to send.
          </div>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-muted-foreground">
          <a
            href="tel:9345641624"
            className="flex items-center gap-2 hover:text-foreground transition"
          >
            <Phone className="w-4 h-4" /> +91 93456 41624
          </a>
          <a
            href="https://www.linkedin.com/in/mohanaprabha-r-8a9060299/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-foreground transition"
          >
            <Linkedin className="w-4 h-4" /> LinkedIn
          </a>
          <a
            href="https://github.com/Mohanaprabha28"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-foreground transition"
          >
            <Github className="w-4 h-4" /> GitHub
          </a>
        </div>
      </form>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/40 px-6 lg:px-12 py-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground font-mono">
        <div>© 2026 Mohanaprabha R</div>
        <div>Designed & built with care.</div>
      </div>
    </footer>
  );
}
