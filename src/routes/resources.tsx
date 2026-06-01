import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { Smartphone, Code2, BookOpen, Sparkles, NotebookPen, Briefcase, Rocket, Phone, MapPin, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Tools, Resources & Roadmaps · Campus Compass" },
      { name: "description", content: "Must-have apps, coding tools, AI tools, learning platforms, productivity apps and roadmaps for Amrita Amaravati freshers." },
      { property: "og:title", content: "Tools & Resources for Freshers" },
      { property: "og:description", content: "Everything you need to set up for college." },
    ],
  }),
  component: ResourcesPage,
});

const GROUPS = [
  { title: "Student Apps", icon: Smartphone, items: ["AUMS", "Student Portal", "Gmail", "Google Drive"] },
  { title: "Coding Starter Pack", icon: Code2, items: ["VS Code", "Git", "GitHub", "Python", "Java", "Node.js"] },
  { title: "Learning Platforms", icon: BookOpen, items: ["NPTEL", "GeeksforGeeks", "LeetCode", "HackerRank", "CodeChef", "freeCodeCamp", "MDN"] },
  { title: "AI Tools", icon: Sparkles, items: ["ChatGPT", "Gemini", "Claude"] },
  { title: "Productivity", icon: NotebookPen, items: ["Notion", "Obsidian", "OneNote", "Google Calendar"] },
  { title: "Career", icon: Briefcase, items: ["LinkedIn", "GitHub", "Portfolio Hosting"] },
  { title: "Project Hosting", icon: Rocket, items: ["GitHub Pages", "Vercel", "Netlify", "Canva", "Figma"] },
];

function ResourcesPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Resources"
        title="Must-have tools, apps and roadmaps"
        description="Install these in your first week. Future-you will thank present-you."
      />

      <section className="mx-auto max-w-7xl px-4 pt-8 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border border-primary/20 bg-primary/5 p-6 shadow-soft">
          <div>
            <h2 className="text-xl font-bold text-foreground">Official Fresher Guide PDF</h2>
            <p className="text-sm text-muted-foreground mt-1">Download the complete one-page summary of all essential campus information.</p>
          </div>
          <a
            href="/pdfs/Campus_Compass_Fresher_Guide.pdf"
            download
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-elegant hover-scale transition-transform"
          >
            📄 Download Guide PDF
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g) => (
            <div key={g.title} className="hover-lift cursor-pointer rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary"><g.icon className="h-5 w-5" /></span>
                <h3 className="font-display text-lg font-bold">{g.title}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <span key={i} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground">{i}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Emergency contacts */}
      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground">Emergency & help resources</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {["Faculty Advisor", "Admission Office", "Student Affairs", "Exam Cell", "Clinic"].map((x) => (
            <div key={x} className="hover-lift cursor-pointer rounded-2xl border border-border bg-card p-4 text-center shadow-soft">
              <Phone className="mx-auto h-4 w-4 text-primary" />
              <p className="mt-2 text-sm font-semibold">{x}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Starter roadmap */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground">Freshers' starter roadmap</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Month 1", d: "Set up AUMS, GitHub, VS Code. Meet faculty advisor. Join one club." },
            { t: "Month 2", d: "Start a side project. Begin a competitive programming or web track." },
            { t: "Month 3", d: "First mid-term prep. Build study habits. Track your CGPA target." },
            { t: "Semester End", d: "Push projects to GitHub. Reflect, plan next semester goals." },
          ].map((s, i) => (
            <div key={s.t} className="hover-lift cursor-pointer rounded-2xl border border-border bg-card-gradient p-5 shadow-soft">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-hero-gradient font-bold text-primary-foreground">{i + 1}</span>
              <p className="mt-3 font-display text-lg font-bold">{s.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Placement roadmap */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground">Placement roadmap (4-year view)</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-4">
          {[
            { y: "Year 1", d: "Build fundamentals. Strong CGPA base. DSA basics, one programming language deeply." },
            { y: "Year 2", d: "Projects. Open source. First internship attempts. Resume v1." },
            { y: "Year 3", d: "Heavy DSA + system design. Serious internships. Domain specialisation." },
            { y: "Year 4", d: "Placements. Off-campus apps. Higher studies prep if applicable." },
          ].map((s) => (
            <div key={s.y} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <p className="font-display text-lg font-bold text-primary">{s.y}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Academic regs */}
      <section className="mx-auto max-w-7xl px-4 pb-20 lg:px-8">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
          <div className="flex items-center gap-3"><MapPin className="h-5 w-5 text-primary" /><h2 className="font-display text-2xl font-bold">Academic regulations — quick guide</h2></div>
          <ul className="mt-4 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
            <li className="flex gap-2"><ExternalLink className="h-4 w-4 text-primary" /> 75% minimum attendance in every course</li>
            <li className="flex gap-2"><ExternalLink className="h-4 w-4 text-primary" /> Continuous evaluation across the semester</li>
            <li className="flex gap-2"><ExternalLink className="h-4 w-4 text-primary" /> Mid-term + end-sem mandatory components</li>
            <li className="flex gap-2"><ExternalLink className="h-4 w-4 text-primary" /> Lab attendance and lab evaluations matter</li>
            <li className="flex gap-2"><ExternalLink className="h-4 w-4 text-primary" /> Course re-registration if you receive FA/F</li>
            <li className="flex gap-2"><ExternalLink className="h-4 w-4 text-primary" /> Always cross-check with official handbook</li>
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
