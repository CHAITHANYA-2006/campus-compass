import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Code2, BrainCircuit, Cpu, Database, CheckCircle2, Radio, Atom, Eye } from "lucide-react";

export const Route = createFileRoute("/academics")({
  head: () => ({
    meta: [
      { title: "Academic Life — Branches & Curriculum · Campus Compass" },
      { name: "description", content: "CSE, AIE, CCE, AIDS, ECE, and Quantum Computing branches at Amrita Amaravati: focus areas, career paths and curriculum downloads." },
      { property: "og:title", content: "Academic Life at Amrita Amaravati" },
      { property: "og:description", content: "Compare branches, learn what each covers, and download curriculum." },
    ],
  }),
  component: AcademicsPage,
});

const BRANCHES = [
  {
    id: "cse",
    name: "Computer Science & Engineering",
    short: "CSE",
    icon: Code2,
    overview: "The classic computer science track. Strong fundamentals in programming, systems, algorithms, theory and software engineering.",
    learn: ["Programming (C, Java, Python)", "Data Structures & Algorithms", "Operating Systems & Networks", "DBMS, Web & Software Engineering"],
    careers: ["Software Engineer (SDE)", "Backend / Full-Stack Developer", "Systems Engineer", "Higher studies (MS/MTech)"],
    focus: "Coding-heavy, broad CS foundations",
    pdf: "/pdfs/CSE_Curriculum.pdf"
  },
  {
    id: "aie",
    name: "Artificial Intelligence Engineering",
    short: "AIE",
    icon: BrainCircuit,
    overview: "AI-first engineering track. Deep dive into machine learning, neural networks, and intelligent systems alongside core CS.",
    learn: ["Mathematics for ML", "Machine Learning & Deep Learning", "Computer Vision & NLP", "AI Systems & Deployment"],
    careers: ["ML Engineer", "AI Research Engineer", "Data Scientist", "AI Product roles"],
    focus: "AI/ML specialisation",
    pdf: "/pdfs/AIE_Curriculum.pdf"
  },
  {
    id: "cce",
    name: "Computer & Communication Engineering",
    short: "CCE",
    icon: Cpu,
    overview: "A blend of CS, networks and communication systems. Strong for cloud, IoT, networking and embedded careers.",
    learn: ["Networks & Communication", "Embedded & IoT", "Cloud Computing", "Signal & System basics"],
    careers: ["Network Engineer", "Cloud / DevOps Engineer", "IoT Engineer", "Software Engineer"],
    focus: "Communications + computing",
    pdf: "/pdfs/CCE_Curriculum.pdf"
  },
  {
    id: "aids",
    name: "Artificial Intelligence & Data Science",
    short: "AIDS",
    icon: Database,
    overview: "Data-first track. Strong statistics, data engineering, ML, analytics and visualisation foundations.",
    learn: ["Statistics & Probability", "Data Engineering & Big Data", "ML & Predictive Modelling", "Data Visualisation"],
    careers: ["Data Scientist", "Data Analyst", "ML Engineer", "Business Analyst"],
    focus: "Data + ML",
    pdf: "/pdfs/AIDS_Curriculum.pdf"
  },
  {
    id: "ece",
    name: "Electronics & Communication Engineering",
    short: "ECE",
    icon: Radio,
    overview: "Focuses on electronics, microprocessors, communication systems, and signal processing.",
    learn: ["Digital Electronics", "Signals & Systems", "Microprocessors", "Communication Networks"],
    careers: ["Hardware Engineer", "Telecom Engineer", "Embedded Systems Developer", "VLSI Design"],
    focus: "Hardware + Communication",
    pdf: "/pdfs/ECE_Curriculum.pdf"
  },
  {
    id: "cseq",
    name: "CSE (Quantum Computing)",
    short: "CSEQ",
    icon: Atom,
    overview: "Cutting-edge specialization combining quantum mechanics with computer science for next-generation computing.",
    learn: ["Quantum Mechanics Basics", "Quantum Algorithms", "Quantum Cryptography", "Advanced Linear Algebra"],
    careers: ["Quantum Researcher", "Quantum Software Developer", "Cryptography Analyst", "Research Scientist"],
    focus: "Quantum + CS",
    pdf: "soon"
  }
];

function AcademicsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Academic Life"
        title="Branches, curriculum and learning paths"
        description="Pick your branch, understand what you'll learn, where it can take you, and download the curriculum."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <Tabs defaultValue="cse" className="w-full">
          <TabsList className="flex h-auto w-full flex-wrap justify-start gap-2 bg-muted p-2">
            {BRANCHES.map((b) => (
              <TabsTrigger key={b.id} value={b.id} className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                {b.short}
              </TabsTrigger>
            ))}
          </TabsList>

          {BRANCHES.map((b) => (
            <TabsContent key={b.id} value={b.id} className="mt-6">
              <div className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft transition-all hover:border-primary/40 hover:shadow-elegant">
                <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-105 group-hover:bg-primary/20">
                      <b.icon className="h-7 w-7" />
                    </span>
                    <div>
                      <h2 className="font-display text-2xl font-bold text-foreground">{b.name}</h2>
                      <p className="text-sm font-medium text-primary">{b.focus}</p>
                    </div>
                  </div>
                  <div className="flex w-full gap-3 sm:w-auto">
                    {b.pdf === "soon" ? (
                      <div className="flex w-full items-center justify-center gap-2 rounded-xl bg-muted px-6 py-3 text-sm font-semibold text-muted-foreground sm:w-auto">
                        Curriculum Coming Soon
                      </div>
                    ) : (
                      <>
                        <a href={b.pdf} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary/10 px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/20 sm:flex-initial">
                          <Eye className="h-4 w-4" /> View
                        </a>
                        <a href={b.pdf} download className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-elegant sm:flex-initial">
                          <Download className="h-4 w-4" /> Download
                        </a>
                      </>
                    )}
                  </div>
                </div>

                <p className="mt-6 text-muted-foreground leading-relaxed">{b.overview}</p>

                <div className="mt-8 grid gap-8 lg:grid-cols-2">
                  <div className="rounded-2xl bg-background/50 p-5 border border-border/50">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-primary">What you'll learn</h3>
                    <ul className="mt-4 space-y-3">
                      {b.learn.map((l) => (
                        <li key={l} className="flex items-start gap-3 text-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" /> <span className="text-foreground/90">{l}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-background/50 p-5 border border-border/50">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-primary">Career paths</h3>
                    <ul className="mt-4 space-y-3">
                      {b.careers.map((c) => (
                        <li key={c} className="flex items-start gap-3 text-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold" /> <span className="text-foreground/90">{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      {/* Comparison */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground">Branch comparison</h2>
        <p className="mt-1 text-sm text-muted-foreground">Quick side-by-side to help you understand the focus of each branch.</p>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted text-left">
              <tr>
                <th className="whitespace-nowrap px-4 py-3 font-semibold">Focus Area</th>
                {BRANCHES.map((b) => (<th key={b.id} className="whitespace-nowrap px-4 py-3 font-semibold text-primary">{b.short}</th>))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                ["Coding", "Very High", "High", "High", "High", "Medium", "Very High"],
                ["Mathematics", "Medium", "Very High", "Medium", "Very High", "High", "Very High"],
                ["Data", "Medium", "High", "Medium", "Very High", "Low", "Medium"],
                ["Communication/Networks", "Medium", "Low", "Very High", "Low", "Very High", "Low"],
                ["Career Orientation", "Software", "AI/ML", "Networks", "Data Science", "Hardware", "Quantum/Research"],
              ].map((row) => (
                <tr key={row[0]} className="bg-background">
                  <td className="whitespace-nowrap px-4 py-3 font-medium">{row[0]}</td>
                  {row.slice(1).map((v, i) => (<td key={i} className="whitespace-nowrap px-4 py-3 text-muted-foreground">{v}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Curriculum download center */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="rounded-3xl border border-border bg-card-gradient p-8 shadow-soft">
          <h2 className="text-2xl font-bold text-foreground">Curriculum Download Center</h2>
          <p className="mt-1 text-sm text-muted-foreground">Always cross-check with the latest official curriculum from your department.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BRANCHES.map((b) => (
              <div key={b.id} className="hover-lift group relative overflow-hidden rounded-2xl border border-border bg-card p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                      <b.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-foreground">{b.short}</h3>
                      <p className="text-xs text-muted-foreground">{b.focus}</p>
                    </div>
                  </div>
                  {b.pdf === "soon" && (
                    <span className="inline-flex items-center rounded-full bg-warning/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-warning-foreground">
                      Coming Soon
                    </span>
                  )}
                </div>
                
                <div className="mt-5 flex gap-2">
                  {b.pdf === "soon" ? (
                    <button disabled className="w-full cursor-not-allowed rounded-xl bg-muted py-2 text-xs font-semibold text-muted-foreground">
                      Curriculum Pending
                    </button>
                  ) : (
                    <>
                      <a href={b.pdf} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary/10 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/20">
                        <Eye className="h-3.5 w-3.5" /> View
                      </a>
                      <a href={b.pdf} download className="hover-scale flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary py-2 text-xs font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary/90">
                        <Download className="h-3.5 w-3.5" /> Download
                      </a>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CGPA Tips & Image */}
      <section className="mx-auto max-w-7xl px-4 pb-16 lg:px-8">
        <div className="flex flex-col-reverse gap-8 lg:grid lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Tips to Maintain a Good CGPA from Day 1</h2>
            <ul className="mt-8 space-y-5">
              {[
                "Treat continuous evaluation (assignments, quizzes) as seriously as final exams.",
                "Don't wait until the mid-term to start studying; review your notes weekly.",
                "Attend all labs — practical marks are highly scoring and crucial.",
                "Choose electives based on your career goals, not just for easy grades.",
                "Form a consistent study group with motivated peers.",
              ].map((tip, i) => (
                <li key={i} className="flex gap-4 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 flex-shrink-0 text-gold" /> 
                  <span className="text-base leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-3xl shadow-elegant border border-border">
            <img src="/images/academic_life_1780298797950.png" alt="Academic Life Illustration" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* FAQ on academics */}
      <section className="mx-auto max-w-3xl px-4 pb-20 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground">Academic FAQ</h2>
        <Accordion type="single" collapsible className="mt-6">
          <AccordionItem value="q1">
            <AccordionTrigger>Can I switch branches after the first year?</AccordionTrigger>
            <AccordionContent>Branch change is rare and follows strict criteria. Focus on excelling in your current branch.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="q2">
            <AccordionTrigger>Are electives important?</AccordionTrigger>
            <AccordionContent>Yes — they shape your specialisation. Choose based on career direction, not just easy grades.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="q3">
            <AccordionTrigger>How heavy is the course load?</AccordionTrigger>
            <AccordionContent>Manageable if you stay consistent. Falling behind even by 2 weeks is hard to recover from.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </PageShell>
  );
}

