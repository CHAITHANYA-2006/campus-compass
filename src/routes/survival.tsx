import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { CheckCircle2, XCircle, AlertTriangle, Heart, Clock, MessageCircle, Star, Compass } from "lucide-react";

export const Route = createFileRoute("/survival")({
  head: () => ({
    meta: [
      { title: "Fresher Survival Guide & Kit · Campus Compass" },
      { name: "description", content: "First week survival guide, do's & don'ts, common mistakes seniors made, time management and mental health tips." },
    ],
  }),
  component: SurvivalPage,
});

function SurvivalPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Survival Kit"
        title="The honest guide your seniors wish they had"
        description="Navigate your first few weeks with confidence. Learn from those who have been there."
      />

      {/* Hero Image */}
      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl shadow-elegant border border-border h-64 md:h-[400px]">
          <img src="/images/survival_guide_1780298992938.png" alt="Seniors guiding freshers" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </section>

      {/* First week checklist */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <Compass className="w-8 h-8 text-primary" />
          <h2 className="text-3xl font-display font-bold text-foreground">First Week Survival Guide</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Don't panic — everyone is just as nervous as you are.",
            "Introduce yourself to classmates sitting next to you.",
            "Explore the campus block by block.",
            "Visit the central library and get familiar with it.",
            "Find and join at least one club that interests you.",
            "Meet your faculty advisor.",
            "Learn how to use AUMS (ICTS will help).",
            "Arrive before 8:55 AM for all classes.",
            "Set up essential software tools for your branch.",
            "Make friends, especially with your seniors.",
          ].map((t, i) => (
            <div key={i} className="hover-lift flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
              <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
              <p className="text-sm font-medium leading-relaxed text-foreground">{t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The Survival Kit */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="flex items-center gap-3 mb-8 text-center justify-center">
          <Star className="w-8 h-8 text-gold" />
          <h2 className="text-3xl font-display font-bold text-foreground">The Ultimate Survival Kit</h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="hover-lift rounded-3xl border-2 border-success/30 bg-success/5 p-8 shadow-soft">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle2 className="h-8 w-8 text-success" />
              <h3 className="font-display text-2xl font-bold">DO's</h3>
            </div>
            <ul className="space-y-4">
              {[
                "Be early and consistent with attendance.",
                "Take notes in every class, even the boring ones.",
                "Submit all assignments on time—they boost your SGPA easily.",
                "Make at least 3 close, reliable friends.",
                "Build a habit of weekly review of what was taught.",
                "Treat seniors and faculty with respect.",
              ].map((x) => (
                <li key={x} className="flex gap-3 text-foreground font-medium"><CheckCircle2 className="mt-0.5 h-5 w-5 text-success shrink-0" /> {x}</li>
              ))}
            </ul>
          </div>
          
          <div className="hover-lift rounded-3xl border-2 border-destructive/30 bg-destructive/5 p-8 shadow-soft">
            <div className="flex items-center gap-3 mb-6">
              <XCircle className="h-8 w-8 text-destructive" />
              <h3 className="font-display text-2xl font-bold">DON'Ts</h3>
            </div>
            <ul className="space-y-4">
              {[
                "Don't skip classes 'just this once'—it becomes a habit.",
                "Don't postpone assignments to the night before.",
                "Don't ignore mid-term preparation.",
                "Don't avoid asking questions if you don't understand.",
                "Don't compare yourself constantly to others.",
                "Don't engage in exam malpractice.",
              ].map((x) => (
                <li key={x} className="flex gap-3 text-foreground font-medium"><XCircle className="mt-0.5 h-5 w-5 text-destructive shrink-0" /> {x}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Deep Dives */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="hover-lift rounded-2xl bg-card border border-border p-6 shadow-soft col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4 text-warning-foreground">
              <AlertTriangle className="h-6 w-6" />
              <h3 className="font-display text-lg font-bold">Common mistakes seniors made</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
              <li>Ignoring attendance until they hit 74%.</li>
              <li>Delaying skill development (coding, writing) to 'later'.</li>
              <li>Studying only the night before exams.</li>
              <li>Avoiding clubs and missing out on the network.</li>
              <li>Skipping internship opportunities in early years.</li>
            </ul>
          </div>

          <div className="hover-lift rounded-2xl bg-card border border-border p-6 shadow-soft">
            <div className="flex items-center gap-3 mb-4 text-primary">
              <Clock className="h-6 w-6" />
              <h3 className="font-display text-lg font-bold">Time Management</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">Balance these five—drop one and the others suffer.</p>
            <div className="flex flex-wrap gap-2">
              {["Academics", "Clubs", "Projects", "Friends", "Sleep"].map(x => (
                <span key={x} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">{x}</span>
              ))}
            </div>
          </div>

          <div className="hover-lift rounded-2xl bg-card border border-border p-6 shadow-soft">
            <div className="flex items-center gap-3 mb-4 text-secondary">
              <Heart className="h-6 w-6" />
              <h3 className="font-display text-lg font-bold">Mental Health</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Feeling overwhelmed is completely normal.</li>
              <li>• Seek help early—talk to a friend or advisor.</li>
              <li>• Sleep is non-negotiable for retention.</li>
              <li>• One exam doesn't define you.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Senior advice */}
      <section className="mx-auto max-w-3xl px-4 pb-20 text-center lg:px-8">
        <span className="inline-grid h-16 w-16 place-items-center rounded-full bg-hero-gradient text-primary-foreground shadow-elegant"><MessageCircle className="h-8 w-8" /></span>
        <p className="mt-6 font-display text-2xl font-bold text-foreground leading-snug text-balance">
          "The single best decision I made in year one was treating every week like a mini-semester.
          Small consistency beats heroic last-minute effort, every single time."
        </p>
        <p className="mt-4 font-semibold tracking-widest uppercase text-muted-foreground">— A senior at Amrita Amaravati</p>
      </section>
    </PageShell>
  );
}
