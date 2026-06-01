import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { AlertTriangle, CheckCircle2, FileText, Heart, Smartphone, Info, XCircle } from "lucide-react";

export const Route = createFileRoute("/attendance")({
  head: () => ({
    meta: [
      { title: "Attendance Rules & Tracking · Campus Compass" },
      { name: "description", content: "75% attendance rule at Amrita Amaravati, duty leave, medical leave, and how to track attendance on AUMS." },
      { property: "og:title", content: "Attendance Rules at Amrita Amaravati" },
      { property: "og:description", content: "The 75% rule, leave policies, and the consequences of falling short." },
    ],
  }),
  component: AttendancePage,
});

function AttendancePage() {
  const zones = [
    { range: "95% +", label: "Excellent", color: "bg-success", text: "Keep it up!" },
    { range: "85 – 95%", label: "Safe", color: "bg-success/70", text: "Comfortable zone" },
    { range: "75 – 85%", label: "Minimum", color: "bg-warning", text: "Don't drop further" },
    { range: "< 75%", label: "Danger", color: "bg-destructive", text: "FA Grade Risk" },
  ];

  return (
    <PageShell>
      <PageHeader
        eyebrow="Attendance"
        title="The 75% rule, and why it's non-negotiable"
        description="Attendance is one of the easiest things to manage — if you start tracking from day one."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <div className="rounded-3xl border border-primary/20 bg-primary/5 p-8 shadow-soft hover-lift">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">Minimum required</p>
              <p className="mt-2 text-6xl font-bold text-primary">75%</p>
              <p className="mt-3 text-lg font-medium text-foreground">attendance in <strong>every</strong> course is mandatory.</p>
            </div>
            
            <div className="rounded-3xl border-2 border-destructive bg-destructive/10 p-8 shadow-elegant hover-lift">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-8 w-8 text-destructive animate-pulse" />
                <p className="text-xl font-bold uppercase tracking-widest text-destructive">If you fall below 75%</p>
              </div>
              <ul className="mt-5 space-y-3 text-base font-semibold text-foreground">
                <li className="flex gap-3 items-center"><XCircle className="h-6 w-6 text-destructive" /> Not eligible for End Semester Exam</li>
                <li className="flex gap-3 items-center"><XCircle className="h-6 w-6 text-destructive" /> Awarded an FA Grade</li>
                <li className="flex gap-3 items-center"><XCircle className="h-6 w-6 text-destructive" /> Course Re-registration Required</li>
              </ul>
            </div>
          </div>
          
          <div className="relative overflow-hidden rounded-3xl shadow-elegant border border-border">
            <img src="/images/attendance_tracking_1780298814424.png" alt="Attendance Tracking" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Attendance meter */}
      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground">Attendance Tracker Zones</h2>
        <div className="mt-6 overflow-hidden rounded-2xl border border-border shadow-soft">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {zones.map((z) => (
              <div key={z.label} className={`${z.color} px-6 py-8 text-white transition-opacity hover:opacity-90`}>
                <p className="text-xs font-bold uppercase tracking-widest opacity-90">{z.range}</p>
                <p className="mt-2 text-2xl font-bold">{z.label}</p>
                <p className="mt-1 text-sm font-medium opacity-90">{z.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leaves */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="hover-lift rounded-3xl border border-border bg-card p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/20 text-gold-foreground"><FileText className="h-6 w-6" /></span>
              <h3 className="font-display text-2xl font-bold">Duty Leave</h3>
            </div>
            <p className="mt-3 text-base text-muted-foreground">Granted for official representation of the university (Technical, Sports, Cultural).</p>
            <div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-4 flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
              <p className="text-sm font-medium text-foreground">
                <strong>Participation certificate required</strong> from the organising body to claim duty leave.
              </p>
            </div>
          </div>

          <div className="hover-lift rounded-3xl border border-border bg-card p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-destructive/10 text-destructive"><Heart className="h-6 w-6" /></span>
              <h3 className="font-display text-2xl font-bold">Medical Leave</h3>
            </div>
            <p className="mt-3 text-base text-muted-foreground">For genuine illness affecting your ability to attend classes or labs.</p>
            <div className="mt-6 rounded-xl border border-destructive/20 bg-destructive/5 p-4 flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-destructive" />
              <div className="text-sm font-medium text-foreground">
                <p><strong>Medical certificate required</strong></p>
                <p className="mt-1"><strong>Department approval required</strong></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tracking */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground">How Attendance is Tracked</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="hover-lift rounded-2xl border border-border bg-card p-6 flex items-center gap-4 relative overflow-hidden">
            <div className="absolute top-2 right-2 flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-sm">
              #1
            </div>
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><Smartphone className="h-6 w-6" /></span>
            <div>
              <p className="font-display text-lg font-bold">Student Portal</p>
              <p className="text-sm text-muted-foreground">Amrita's official mobile app. Check your attendance anywhere, anytime.</p>
            </div>
          </div>
          <div className="hover-lift rounded-2xl border border-border bg-card p-6 flex items-center gap-4 relative overflow-hidden">
            <div className="absolute top-2 right-2 flex items-center justify-center w-6 h-6 rounded-full bg-muted text-muted-foreground text-xs font-bold shadow-sm border border-border">
              #2
            </div>
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><Smartphone className="h-6 w-6" /></span>
            <div>
              <p className="font-display text-lg font-bold">AUMS Website</p>
              <p className="text-sm text-muted-foreground">Official portal for grades and attendance.</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-start gap-4 rounded-3xl bg-secondary/10 p-6 border border-secondary/20 shadow-soft">
          <Info className="mt-1 h-8 w-8 flex-shrink-0 text-secondary" />
          <div>
            <p className="text-lg font-bold text-foreground">Important Note</p>
            <p className="mt-1 text-base text-muted-foreground leading-relaxed">
              <strong>Don't worry about AUMS setup.</strong> ICTS (Information and Communication
              Technology Services) will explain everything during onboarding.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

