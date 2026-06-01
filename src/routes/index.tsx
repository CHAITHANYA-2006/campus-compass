import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpen, MapPin, CheckCircle2, GraduationCap, Users, Building2, Wrench,
  HelpCircle, ArrowRight, Sparkles, AlertTriangle, Clock,
} from "lucide-react";
import heroImg from "@/assets/background.png";
import { PageShell } from "@/components/layout/PageShell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Campus Compass 2026 — Amrita Amaravati Fresher Dashboard" },
      {
        name: "description",
        content:
          "A complete dashboard for Amrita Amaravati freshers — academics, attendance, exams, CGPA, clubs, hostel life, transport, and resources in one place.",
      },
      { property: "og:title", content: "Campus Compass 2026 — Amrita Amaravati" },
      {
        property: "og:description",
        content: "Your complete fresher dashboard for Amrita Vishwa Vidyapeetham, Amaravati.",
      },
    ],
  }),
  component: HomePage,
});

const QUICK_TILES = [
  { to: "/academics", title: "Academic Life", desc: "Branches, curriculum, learning paths", icon: BookOpen, color: "from-primary to-secondary" },
  { to: "/campus", title: "Campus Explorer", desc: "Blocks, floors, labs & offices", icon: MapPin, color: "from-secondary to-primary" },
  { to: "/attendance", title: "Attendance", desc: "75% rule, leaves & tracking", icon: CheckCircle2, color: "from-primary to-gold" },
  { to: "/exams", title: "Exams & Pattern", desc: "Mid-terms, end-sem, assessments", icon: GraduationCap, color: "from-secondary to-gold" },
  { to: "/cgpa", title: "CGPA & SGPA", desc: "Grading, credits & calculation", icon: Sparkles, color: "from-gold to-primary" },
  { to: "/clubs", title: "Clubs & Activities", desc: "Extracurricular life", icon: Users, color: "from-primary to-secondary" },
  { to: "/hostel", title: "Hostel & Life", desc: "Daily routine & free time", icon: Building2, color: "from-secondary to-primary" },
  { to: "/resources", title: "Tools & Resources", desc: "Apps, links, roadmaps", icon: Wrench, color: "from-gold to-secondary" },
  { to: "/faq", title: "FAQ", desc: "Answers to common questions", icon: HelpCircle, color: "from-primary to-secondary" },
];

const TIMELINE = [
  { label: "Admission", desc: "Documentation, fees, hostel allotment" },
  { label: "Orientation", desc: "Meet faculty, peers, ICTS sets up AUMS" },
  { label: "First Classes", desc: "Classes start 8:55 AM. Be punctual." },
  { label: "Assignments & Labs", desc: "Continuous evaluation begins from day one" },
  { label: "Mid-Term Exams", desc: "Around ~45 working days into the semester" },
  { label: "End Semester Exams", desc: "Around ~90 working days" },
  { label: "Projects & Clubs", desc: "Build, lead, network" },
  { label: "Internships", desc: "Year 2 onwards — start applying" },
  { label: "Placements", desc: "CIR-led training & company visits" },
];

const TIPS = [
  "Always carry your ID card.",
  "Track your attendance regularly.",
  "Check notices frequently.",
  "Visit the library.",
  "Join at least one club.",
  "Reach class before 8:55 AM.",
];

function HomePage() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-black text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="Campus Background" 
            className="h-full w-full object-cover object-center" 
          />
          {/* Soft, uniform dark overlay for text readability without harsh edges */}
          <div className="absolute inset-0 bg-black/40" />
          {/* Subtle bottom fade to seamlessly blend into the next section */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" />
        </div>
        
        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-4 py-20 lg:grid-cols-[1.2fr,1fr] lg:px-8 lg:py-28">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-black/40 px-3 py-1 text-xs font-semibold text-gold backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" /> Class of 2026 · Amrita Amaravati
            </span>
            <h1 className="mt-6 text-balance text-4xl font-bold leading-tight lg:text-6xl text-white">
              Welcome to Amrita Amaravati, <span className="text-gold">Fresher!</span>
            </h1>
            <p className="mt-6 max-w-2xl text-balance text-base text-white/85 lg:text-lg">
              Your complete guide to academics, campus life, clubs, attendance, exams, CGPA,
              placements, resources, and everything you need before stepping onto campus.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/academics"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-primary shadow-elegant transition-transform hover:-translate-y-0.5"
              >
                Start Exploring <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="/pdfs/Campus_Compass_Fresher_Guide.pdf"
                download
                className="inline-flex items-center gap-2 rounded-xl border border-gold bg-gold-gradient px-6 py-3.5 text-sm font-bold text-gold-foreground shadow-elegant transition-transform hover:-translate-y-0.5"
              >
                📄 Download Fresher Guide
              </a>
              <Link
                to="/survival"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-black/40 backdrop-blur-md px-6 py-3.5 text-sm font-bold text-white shadow-elegant transition-transform hover:-translate-y-0.5"
              >
                Survival Guide
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:flex lg:items-center lg:justify-end">
            <div className="animate-float w-full max-w-sm rounded-3xl border border-gold/30 bg-black/40 p-8 backdrop-blur-xl shadow-elegant">
              <p className="text-xs font-bold uppercase tracking-widest text-gold">Quick Stats</p>
              <dl className="mt-6 grid grid-cols-2 gap-5">
                {[
                  ["75%", "Min. attendance"],
                  ["8:55", "Classes start"],
                  ["A & B", "Main blocks"],
                  ["6", "Bus routes"],
                ].map(([k, v]) => (
                  <div key={v} className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10">
                    <div className="text-2xl font-bold text-gold">{k}</div>
                    <div className="mt-1 text-xs font-medium text-white/80">{v}</div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Tip ticker */}
      <div className="overflow-hidden border-y border-border bg-gold-gradient text-gold-foreground">
        <div className="flex animate-marquee whitespace-nowrap py-2 text-sm font-medium">
          {[...TIPS, ...TIPS].map((t, i) => (
            <span key={i} className="mx-6 inline-flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5" /> {t}
            </span>
          ))}
        </div>
      </div>

      {/* Important notice */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="flex items-start gap-4 rounded-2xl border-l-4 border-destructive bg-destructive/5 p-6">
          <AlertTriangle className="mt-0.5 h-6 w-6 flex-shrink-0 text-destructive" />
          <div>
            <h3 className="font-display text-lg font-bold text-foreground">A note from your seniors</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              College grading is <strong>continuous</strong>. Assignments, quizzes, labs, attendance,
              mid-terms and end-semester exams all matter. Do <strong>not</strong> treat college like
              10th or 12th. Build the habit from day one.
            </p>
          </div>
        </div>
      </section>

      {/* Quick access dashboard */}
      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Quick Access Dashboard
            </p>
            <h2 className="mt-1 text-3xl font-bold text-foreground">Everything in one place</h2>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_TILES.map((t) => (
            <Link
              key={t.to}
              to={t.to}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft hover-lift"
            >
              <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${t.color} opacity-10 transition-opacity group-hover:opacity-20`} />
              <div className="relative">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <t.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">{t.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Website coverage */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="rounded-3xl border border-border bg-card-gradient p-8 lg:p-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">What's inside</p>
          <h2 className="mt-1 text-3xl font-bold text-foreground">Coverage of this guide</h2>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Campus Compass covers every aspect of your first year — from the moment you receive your
            admission letter to your first internship. Every section is organised the way a senior
            would actually explain it to you over chai.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Branches & curriculum",
              "Block-wise campus map",
              "Attendance & leave rules",
              "Exam pattern & weightages",
              "CGPA & SGPA breakdown",
              "Clubs & extracurriculars",
              "Hostel & day-scholar life",
              "Transport routes & timings",
              "Library & facilities",
              "Career & placement roadmap",
              "Tools, apps & resources",
              "First week survival kit",
            ].map((x) => (
              <div key={x} className="flex items-center gap-2 rounded-xl bg-background p-3 text-sm">
                <CheckCircle2 className="h-4 w-4 text-success" /> {x}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fresher journey timeline */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Your Journey</p>
        <h2 className="mt-1 text-3xl font-bold text-foreground">Fresher to graduate, in 9 milestones</h2>

        <ol className="mt-10 relative grid gap-6 lg:grid-cols-3">
          {TIMELINE.map((t, i) => (
            <li key={t.label} className="hover-lift cursor-pointer relative rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-hero-gradient text-sm font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <h3 className="font-display text-lg font-bold text-foreground">{t.label}</h3>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-hero-gradient p-10 text-primary-foreground lg:p-14">
          <div className="relative grid gap-6 lg:grid-cols-[1.4fr,1fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                <Clock className="mr-1 inline h-3.5 w-3.5" /> Start with the basics
              </p>
              <h2 className="mt-2 text-3xl font-bold lg:text-4xl">
                New to Amrita? Begin with the Survival Guide.
              </h2>
              <p className="mt-3 max-w-xl text-primary-foreground/85">
                The first week sets the tone for your entire semester. Our survival kit covers do's,
                don'ts, common mistakes, and senior advice — all in one place.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a 
                href="/pdfs/Campus_Compass_Fresher_Guide.pdf" 
                download
                className="flex items-center gap-2 rounded-xl bg-background px-5 py-3 text-sm font-bold text-primary shadow-elegant hover-scale transition-transform"
              >
                📄 Download Guide PDF
              </a>
              <Link to="/survival" className="rounded-xl border border-gold/50 bg-gold-gradient px-5 py-3 text-sm font-bold text-gold-foreground hover-scale transition-transform">
                Survival Guide
              </Link>
              <Link to="/resources" className="rounded-xl border border-white/20 bg-black/20 px-5 py-3 text-sm font-bold text-white hover-scale transition-transform">
                Tools & Resources
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
