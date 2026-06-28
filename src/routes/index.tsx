import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  ArrowUpRight, Mail, MapPin, Linkedin, Github, Instagram, Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ChatbotFab } from "@/components/ChatbotFab";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { MagneticTitle } from "@/components/MagneticTitle";
import aboutInfra from "@/assets/about-infrastructure.jpg";
import projChatbot from "@/assets/project-chatbot.jpg";
import projIot from "@/assets/project-iot.jpg";
import projWebsite from "@/assets/project-website.jpg";
import ceoPortrait from "@/assets/ceo-portrait.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Purple Hands Technology — Digital Solutions, Engineering Projects & IoT" },
      { name: "description", content: "Editorial-grade technology studio. Modern websites, engineering projects, and IoT solutions crafted by Purple Hands Technology." },
      { property: "og:title", content: "Purple Hands Technology" },
      { property: "og:description", content: "Modern websites, engineering projects, and IoT solutions built for businesses and innovators." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div id="top" className="relative min-h-screen overflow-x-hidden bg-[color:var(--paper)] text-foreground">
      <Navbar />
      <Hero />
      <StatsMarquee />
      <About />
      <Services />
      <Technologies />
      <Projects />
      <WhyChoose />
      <Ceo />
      <Process />
      <Testimonials />
      <Contact />
      <Footer />
      <ChatbotFab />
    </div>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  const [magneticEnabled, setMagneticEnabled] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mql.matches);
    setMagneticEnabled(!mql.matches);
    const handler = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      setMagneticEnabled(!e.matches);
    };
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  return (
    <section className="relative min-h-screen px-6 md:px-10 flex flex-col items-center justify-center text-center">
      <div className="w-full max-w-[1600px] mx-auto animate-fade-up flex flex-col items-center">
        <h1 className="font-sans font-bold tracking-tight leading-[0.95] text-foreground text-[14vw] md:text-[9vw]">
          <MagneticTitle
            text="Purple Hands Technology"
            className="justify-center"
            letterClassName="font-sans font-bold tracking-tight leading-[0.95] text-foreground"
            enabled={magneticEnabled}
          />
        </h1>
        <span
          aria-hidden="true"
          className="mt-8 block h-[2px] w-24 md:w-28"
          style={{ background: "var(--primary-glow, var(--primary))" }}
        />
        <p className="mt-10 max-w-xl text-sm md:text-base text-muted-foreground tracking-wide">
          Modern websites, engineering projects & IoT solutions — Tamil Nadu, India.
        </p>

        <button
          type="button"
          onClick={() => setMagneticEnabled((v) => !v)}
          disabled={reducedMotion}
          aria-pressed={magneticEnabled}
          aria-label={reducedMotion ? "Animation disabled by reduced motion preference" : (magneticEnabled ? "Disable magnetic title animation" : "Enable magnetic title animation")}
          title={reducedMotion ? "Reduced motion enabled in system settings" : (magneticEnabled ? "Magnetic title on" : "Magnetic title off")}
          className="mt-10 inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-border bg-card/60 backdrop-blur-sm text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground hover:border-primary/60 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-border"
        >
          <Sparkles className={`size-3.5 ${magneticEnabled ? "text-primary" : "text-muted-foreground"}`} aria-hidden="true" />
          <span>{reducedMotion ? "Motion Reduced" : (magneticEnabled ? "Motion On" : "Motion Off")}</span>
          <span
            aria-hidden="true"
            className={`ml-1 h-2 w-2 rounded-full transition-colors ${magneticEnabled && !reducedMotion ? "bg-primary" : "bg-muted-foreground/40"}`}
          />
        </button>
      </div>
    </section>
  );
}

/* ---------- STATS MARQUEE ---------- */
function StatsMarquee() {
  const items = [
    "150+ Projects Delivered", "99% Client Satisfaction", "24/7 Support",
    "45+ Happy Clients", "15+ Industry Verticals", "Global Infrastructure",
  ];
  return (
    <section className="py-10 md:py-12 border-y border-border overflow-hidden">
      <div className="flex whitespace-nowrap gap-16 items-center animate-marquee w-max">
        {[...items, ...items, ...items].map((s, i) => (
          <span key={i} className="flex items-center gap-16">
            <span className="serif text-3xl md:text-5xl text-foreground">{s}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  const stats = [
    { value: 150, suffix: "+", label: "Projects" },
    { value: 45, suffix: "+", label: "Clients" },
    { value: 12, suffix: "k+", label: "LoC Shipped" },
    { value: 99, suffix: "%", label: "Satisfaction" },
  ];
  return (
    <section id="about" className="px-6 md:px-10 py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-8 md:gap-16">
        <div className="col-span-12 lg:col-span-4">
          <p className="eyebrow mb-6">01 — The Manifesto</p>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground leading-loose">
            A technology studio<br />
            building the practical<br />
            and the impractical alike.
          </p>
        </div>
        <div className="col-span-12 lg:col-span-8">
          <h2 className="serif text-5xl md:text-7xl leading-[1] mb-12">
            We believe in tangible progress.<br />
            Not just code, but <span className="underline decoration-primary decoration-2 underline-offset-8">craft</span>.
          </h2>
          <div className="grid sm:grid-cols-2 gap-10 text-muted-foreground leading-relaxed mb-16">
            <p>
              Purple Hands Technology is a technology-driven company delivering innovative software solutions, websites, engineering projects, and IoT-based products. Founded in 2024 by Maharaja M, we help businesses and innovators turn ambitious ideas into real-world technology.
            </p>
            <p>
              Our approach integrates complex backend architecture with high-fidelity visual storytelling. We treat every brief as a publication — researched, edited, set in type.
            </p>
          </div>

          <div className="aspect-[16/9] border border-border overflow-hidden mb-16 group">
            <img
              src={aboutInfra}
              alt="Modern technology infrastructure"
              loading="lazy"
              width={1600}
              height={900}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border">
            {stats.map((s) => (
              <div key={s.label} className="bg-[color:var(--paper)] p-6 md:p-8">
                <div className="serif text-4xl md:text-5xl text-foreground mb-2">
                  <AnimatedCounter to={s.value} suffix={s.suffix} />
                </div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SERVICES ---------- */
function Services() {
  const services = [
    {
      n: "01",
      title: "Website Development",
      desc: "Modern, responsive, business-focused websites built with current frameworks and editorial typography. From marketing sites to full e-commerce systems.",
      points: ["Business sites", "Portfolios", "E-commerce", "Web apps"],
    },
    {
      n: "02",
      title: "Final Year Projects",
      desc: "We help engineering students convert ideas into real, working, viva-ready projects with documentation, source, and live demos.",
      points: ["AI & ML", "Data analytics", "Research apps", "Web systems"],
    },
    {
      n: "03",
      title: "IoT Solutions",
      desc: "Smart IoT systems connecting hardware and software to solve real-world automation and monitoring problems with embedded firmware.",
      points: ["Smart devices", "Sensor systems", "Automation", "Firmware"],
    },
  ];
  return (
    <section id="services" className="px-6 md:px-10 py-28 md:py-40 border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-20">
          <div>
            <p className="eyebrow mb-6">02 — Selected Capabilities</p>
            <h2 className="serif text-6xl md:text-8xl leading-[0.9]">Services</h2>
          </div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground max-w-[240px] md:text-right">
            Holistic technological solutions tailored for the modern landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-border border border-border">
          {services.map((s) => (
            <article key={s.title} className="bg-[color:var(--paper)] p-10 md:p-12 hover:bg-card transition-colors duration-500 group flex flex-col">
              <span className="serif text-5xl text-primary mb-10 block">{s.n}</span>
              <h3 className="text-xl md:text-2xl font-semibold uppercase tracking-tight mb-4">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-8 font-light">{s.desc}</p>
              <ul className="space-y-2 mb-10 text-sm text-foreground/80 font-light">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-3">
                    <span className="h-px w-4 bg-primary" /> {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto h-px w-0 bg-primary group-hover:w-full transition-all duration-700" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TECHNOLOGIES ---------- */
function Technologies() {
  const groups = [
    { title: "Frontend", items: ["React", "TypeScript", "HTML/CSS", "JavaScript"] },
    { title: "Backend", items: ["Node.js", "Python", "Flask", "Express"] },
    { title: "Database", items: ["MongoDB", "MySQL", "PostgreSQL"] },
    { title: "AI & Data", items: ["Machine Learning", "Analytics", "NLP", "TensorFlow"] },
    { title: "IoT", items: ["Arduino", "ESP32", "Raspberry Pi", "Sensors"] },
  ];
  const marquee = ["React", "Python", "Node.js", "Arduino", "MongoDB", "ESP32", "Flask", "TensorFlow", "MySQL", "NLP", "TypeScript", "Raspberry Pi"];
  return (
    <section id="tech" className="px-6 md:px-10 py-28 md:py-40 border-t border-border bg-card/20">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-12 gap-8 mb-20">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow mb-6">03 — The Stack</p>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <h2 className="serif text-5xl md:text-7xl leading-[0.95]">
              Built on a modern,<br />
              <span className="italic text-primary">composable</span> foundation.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-px bg-border border border-border mb-20">
          {groups.map((g) => (
            <div key={g.title} className="bg-[color:var(--paper)] p-6 md:p-8">
              <div className="text-[10px] uppercase tracking-[0.3em] text-primary font-semibold mb-6">{g.title}</div>
              <ul className="space-y-2 text-sm font-light text-foreground/85">
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="relative overflow-hidden mask-edges border-y border-border py-6">
          <div className="flex gap-16 whitespace-nowrap animate-marquee-slow w-max">
            {[...marquee, ...marquee, ...marquee].map((m, i) => (
              <span key={i} className="serif text-4xl md:text-6xl text-foreground/30 hover:text-primary transition-colors cursor-default">
                {m} <span className="text-primary/40 not-italic">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- PROJECTS ---------- */
function Projects() {
  const projects = [
    { img: projChatbot, n: "01", title: "AI Customer Support Chatbot", tag: "AI / ML", year: "2024", role: "Engineering" },
    { img: projIot, n: "02", title: "Smart IoT Automation System", tag: "IoT", year: "2024", role: "Hardware + Software" },
    { img: projWebsite, n: "03", title: "Client Website Solutions", tag: "Web", year: "2024", role: "Design + Build" },
  ];
  return (
    <section id="projects" className="px-6 md:px-10 py-28 md:py-40 border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-20">
          <div>
            <p className="eyebrow mb-6">04 — Selected Work</p>
            <h2 className="serif text-6xl md:text-8xl leading-[0.9]">Projects.</h2>
          </div>
          <a href="#contact" className="inline-flex items-center gap-3 text-primary text-sm uppercase tracking-[0.25em] font-semibold hairline-link self-start md:self-end">
            Start your project <ArrowUpRight className="size-4" />
          </a>
        </div>

        {/* Featured project — magazine hero */}
        <article className="group grid grid-cols-12 gap-8 mb-20 pb-20 border-b border-border">
          <div className="col-span-12 lg:col-span-8 aspect-[16/10] overflow-hidden border border-border">
            <img src={projects[0].img} alt={projects[0].title} loading="lazy" width={1600} height={1000}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-1000" />
          </div>
          <div className="col-span-12 lg:col-span-4 flex flex-col justify-end">
            <span className="serif text-6xl text-primary mb-6">{projects[0].n}</span>
            <h3 className="serif text-4xl md:text-5xl leading-tight mb-6">{projects[0].title}</h3>
            <div className="space-y-3 text-xs uppercase tracking-[0.25em] text-muted-foreground border-t border-border pt-6">
              <div className="flex justify-between"><span>Tag</span><span className="text-foreground">{projects[0].tag}</span></div>
              <div className="flex justify-between"><span>Year</span><span className="text-foreground">{projects[0].year}</span></div>
              <div className="flex justify-between"><span>Role</span><span className="text-foreground">{projects[0].role}</span></div>
            </div>
          </div>
        </article>

        {/* Grid of remaining */}
        <div className="grid md:grid-cols-2 gap-px bg-border border border-border">
          {projects.slice(1).map((p) => (
            <article key={p.title} className="bg-[color:var(--paper)] p-8 md:p-10 group hover:bg-card transition-colors duration-500">
              <div className="aspect-[4/3] overflow-hidden border border-border mb-8">
                <img src={p.img} alt={p.title} loading="lazy" width={1024} height={768}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-1000" />
              </div>
              <div className="flex items-baseline justify-between mb-4">
                <span className="serif text-3xl text-primary">{p.n}</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{p.year} · {p.tag}</span>
              </div>
              <h3 className="serif text-2xl md:text-3xl leading-tight">{p.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- WHY CHOOSE ---------- */
function WhyChoose() {
  const items = [
    { n: "01", title: "Innovative Solutions", desc: "Fresh thinking applied to every project — not template work." },
    { n: "02", title: "Affordable Pricing", desc: "Premium technology that fits real-world budgets." },
    { n: "03", title: "Student Project Expertise", desc: "Hands-on guidance for engineering project delivery." },
    { n: "04", title: "Client-Focused", desc: "We build what your users need, not what we assume." },
    { n: "05", title: "Modern Tech Stack", desc: "Current frameworks, performant code, future-proof choices." },
    { n: "06", title: "Reliable Support", desc: "Continuous communication from kickoff to deployment." },
  ];
  return (
    <section className="px-6 md:px-10 py-28 md:py-40 border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-12 gap-8 mb-20">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow mb-6">05 — Principles</p>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <h2 className="serif text-5xl md:text-7xl leading-[0.95]">
              A partner.<br />
              <span className="italic">Not a vendor.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
          {items.map((i) => (
            <div key={i.title} className="bg-[color:var(--paper)] p-8 md:p-10 hover:bg-card transition-colors duration-500 group">
              <div className="flex items-baseline justify-between mb-8">
                <span className="serif text-3xl text-primary">{i.n}</span>
                <span className="h-px w-0 bg-primary group-hover:w-12 transition-all duration-500" />
              </div>
              <h3 className="text-lg font-semibold uppercase tracking-tight mb-3">{i.title}</h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">{i.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CEO ---------- */
function Ceo() {
  return (
    <section className="px-6 md:px-10 py-28 md:py-40 border-t border-border bg-card/30">
      <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-8 md:gap-16 items-center">
        <div className="col-span-12 lg:col-span-5">
          <div className="aspect-[4/5] border border-border overflow-hidden group">
            <img
              src={ceoPortrait}
              alt="Maharaja M, Founder & CEO"
              loading="lazy"
              width={800}
              height={1000}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
            />
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7">
          <p className="eyebrow mb-6">06 — Leadership</p>
          <h2 className="serif text-6xl md:text-8xl leading-[0.9] mb-10">Maharaja M</h2>
          <blockquote className="serif text-2xl md:text-3xl text-foreground/85 leading-snug mb-10 border-l-2 border-primary pl-8">
            "Technology is the canvas, and logic is the brush. We don't just write code — we compose digital symphonies."
          </blockquote>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-border pt-6">
            <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              Founder & Chief Executive Officer
            </p>
            <div className="flex gap-3">
              {[Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href={i === 0 ? "https://www.linkedin.com/in/lakshya10/" : "https://github.com/Lakxz"}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Social link"
                  className="size-10 grid place-items-center border border-border hover:bg-primary hover:border-primary transition-colors"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- PROCESS ---------- */
function Process() {
  const steps = [
    { n: "01", title: "Discovery", desc: "We listen, ask sharp questions, and document scope." },
    { n: "02", title: "Planning", desc: "Architecture, stack selection, and milestone planning." },
    { n: "03", title: "Development", desc: "Iterative sprints with regular check-ins and previews." },
    { n: "04", title: "Quality", desc: "Rigorous QA across devices, edge cases, and load." },
    { n: "05", title: "Launch", desc: "Deploy, monitor, and hand over with documentation." },
  ];
  return (
    <section className="px-6 md:px-10 py-28 md:py-40 border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-12 gap-8 mb-20">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow mb-6">07 — Workflow</p>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <h2 className="serif text-5xl md:text-7xl leading-[0.95]">From idea to launch.</h2>
          </div>
        </div>

        <div className="border-t border-border">
          {steps.map((s) => (
            <div key={s.n} className="grid grid-cols-12 gap-8 py-8 md:py-10 border-b border-border group hover:bg-card/40 transition-colors duration-500 px-2">
              <div className="col-span-2 md:col-span-1 serif text-3xl md:text-4xl text-primary">{s.n}</div>
              <div className="col-span-10 md:col-span-5 serif text-3xl md:text-5xl group-hover:translate-x-2 transition-transform duration-500">{s.title}</div>
              <div className="col-span-12 md:col-span-6 text-muted-foreground leading-relaxed font-light flex items-center">
                {s.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
function Testimonials() {
  const items = [
    { quote: "Purple Hands Technology helped us build our digital presence with a professional website that genuinely converts.", author: "Anand R.", role: "Founder, Local Retail Co." },
    { quote: "Excellent support and innovative project guidance — they made our final year project a real success.", author: "Priya S.", role: "B.E. CSE Student" },
    { quote: "Their IoT prototype delivered exactly what we briefed, on time and within budget.", author: "Karthik V.", role: "Operations Lead" },
  ];
  return (
    <section className="px-6 md:px-10 py-28 md:py-40 border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
          <div>
            <p className="eyebrow mb-6">08 — On the Record</p>
            <h2 className="serif text-6xl md:text-8xl leading-[0.9]">Praise.</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border border border-border">
          {items.map((t, i) => (
            <figure key={t.author} className="bg-[color:var(--paper)] p-10 md:p-12 flex flex-col hover:bg-card transition-colors duration-500">
              <span className="serif text-5xl text-primary mb-8">0{i + 1}</span>
              <blockquote className="serif text-xl md:text-2xl text-foreground/90 leading-snug mb-10 flex-1">
                "{t.quote}"
              </blockquote>
              <figcaption className="border-t border-border pt-5">
                <div className="text-sm font-semibold uppercase tracking-wide">{t.author}</div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mt-1">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CONTACT ---------- */
function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  return (
    <section id="contact" className="px-6 md:px-10 py-28 md:py-40 border-t border-border">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
        <div>
          <p className="eyebrow mb-6">09 — Get in Touch</p>
          <h2 className="serif text-6xl md:text-8xl leading-[0.9] mb-12">
            Start the<br />Conversation.
          </h2>

          <div className="space-y-6 mb-10">
            <div className="border-b border-border pb-5 flex items-start gap-5">
              <Mail className="size-4 text-primary mt-1 shrink-0" />
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-primary block mb-2">Email</span>
                <a href="mailto:lakshyathanam@gmail.com" className="serif text-2xl md:text-3xl hairline-link">lakshyathanam@gmail.com</a>
              </div>
            </div>
            <div className="border-b border-border pb-5 flex items-start gap-5">
              <MapPin className="size-4 text-primary mt-1 shrink-0" />
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-primary block mb-2">Location</span>
                <p className="serif text-2xl md:text-3xl">Francis Xavier Engineering College, Tamil Nadu, India</p>
              </div>
            </div>
          </div>

          <div className="aspect-[16/10] border border-border overflow-hidden mb-8">
            <iframe
              title="Map"
              src="https://www.google.com/maps?q=Francis+Xavier+Engineering+College,+Tirunelveli&output=embed"
              className="w-full h-full grayscale contrast-110 opacity-70 hover:opacity-100 hover:grayscale-0 transition-all duration-700"
              loading="lazy"
            />
          </div>

          <div className="flex gap-3">
            {[Linkedin, Instagram, Github].map((Icon, i) => (
              <a
                key={i}
                href={i === 0 ? "https://www.linkedin.com/in/lakshya10/" : i === 1 ? "https://www.instagram.com/__.lakxz.tkdian.__/" : "https://github.com/Lakxz"}
                target={i === 0 || i === 1 || i === 2 ? "_blank" : undefined}
                rel={i === 0 || i === 1 || i === 2 ? "noreferrer" : undefined}
                aria-label="Social link"
                className="size-11 grid place-items-center border border-border hover:bg-primary hover:border-primary transition-colors"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const formData = new FormData(form);
            const name = (formData.get("name") ?? "").toString().trim();
            const email = (formData.get("email") ?? "").toString().trim();
            const project = (formData.get("project") ?? "").toString().trim();
            const message = ((form.elements.namedItem("message") as HTMLTextAreaElement | null)?.value ?? "").trim();
            const subject = `Inquiry from ${name || "website visitor"}${project ? ` - ${project}` : ""}`;

            setSubmitError("");
            try {
              const response = await fetch("https://formsubmit.co/ajax/lakshyathanam@gmail.com", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Accept: "application/json",
                },
                body: JSON.stringify({
                  name,
                  email,
                  project,
                  message,
                  _subject: subject,
                  _captcha: "false",
                  _template: "table",
                }),
              });

              if (!response.ok) {
                throw new Error("Unable to send inquiry right now.");
              }

              form.reset();
              setSubmitted(true);
            } catch {
              setSubmitted(false);
              setSubmitError("We couldn’t send the inquiry automatically. Please email lakshyathanam@gmail.com directly.");
            }
          }}
          className="space-y-8 lg:pt-32"
        >
          <Field label="Full Name" name="name" placeholder="Jane Doe" />
          <Field label="Email Address" name="email" type="email" placeholder="jane@example.com" />
          <Field label="Project Type" name="project" placeholder="Website / IoT / AI" />
          <div>
            <label htmlFor="message" className="block text-[10px] uppercase tracking-[0.3em] text-primary font-semibold mb-3">Project Brief</label>
            <textarea
              id="message"
              rows={5}
              required
              placeholder="Tell us about your idea..."
              className="w-full bg-transparent border-b border-border py-4 text-foreground outline-none focus:border-primary transition-colors resize-none placeholder:text-muted-foreground/50 placeholder:font-light text-lg"
            />
          </div>
          <button
            type="submit"
            className="w-full py-5 bg-primary text-primary-foreground text-[11px] uppercase tracking-[0.3em] font-semibold hover:bg-foreground hover:text-[color:var(--paper)] transition-all flex items-center justify-center gap-3 group"
          >
            Submit Inquiry <ArrowUpRight className="size-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
          {submitted && (
            <p className="text-sm text-primary font-medium">Inquiry submitted.</p>
          )}
          {submitError && (
            <p className="text-sm text-red-500 font-medium">{submitError}</p>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="block text-[10px] uppercase tracking-[0.3em] text-primary font-semibold mb-3">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-border py-4 text-foreground outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50 placeholder:font-light text-lg"
      />
    </div>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer className="border-t border-border">
      {/* Oversized marquee */}
      <div className="overflow-hidden whitespace-nowrap py-10 md:py-16 border-b border-border">
        <div className="flex serif text-[15vw] leading-none gap-12 md:gap-20 animate-marquee w-max opacity-[0.07]">
          <span>PURPLE HANDS</span>
          <span>TECHNOLOGY</span>
          <span>PURPLE HANDS</span>
          <span>TECHNOLOGY</span>
        </div>
      </div>

      <div className="px-6 md:px-10 py-16 max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-end">
        <div className="serif text-7xl md:text-8xl">2024</div>
        <div className="space-y-3">
          <p className="text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">Studio Location</p>
          <p className="text-base font-light">
            Francis Xavier Engineering College<br />
            Tamil Nadu, India
          </p>
        </div>
        <div className="flex flex-col md:items-end gap-6">
          <div className="flex gap-6 text-[10px] uppercase tracking-[0.25em] font-semibold">
            <a href="https://www.linkedin.com/in/lakshya10/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors hairline-link">LinkedIn</a>
            <a href="https://github.com/Lakxz" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors hairline-link">Github</a>
            <a href="https://www.instagram.com/__.lakxz.tkdian.__/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors hairline-link">Instagram</a>
          </div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            © 2024 Purple Hands Technology
          </p>
        </div>
      </div>

      <div className="border-t border-border px-6 md:px-10 py-5 max-w-[1400px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        <span>Set in Instrument Serif & Work Sans</span>
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-primary animate-pulse" /> Systems Operational
        </span>
      </div>
    </footer>
  );
}
