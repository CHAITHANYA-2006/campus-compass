import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { Calendar, PenTool, CheckCircle2, Heart, Award, Info, ChevronDown, AlertTriangle } from "lucide-react";
import * as Accordion from "@radix-ui/react-accordion";

export const Route = createFileRoute("/exams")({
  head: () => ({
    meta: [
      { title: "Exams & Timelines · Campus Compass" },
      { name: "description", content: "Understanding the academic journey, continuous evaluation, mid-terms, end-semesters, and revaluation rules." },
      { property: "og:title", content: "Exams & Timelines at Amrita Amaravati" },
      { property: "og:description", content: "A complete fresher guide to Amrita's examination system and grading." },
    ],
  }),
  component: ExamsPage,
});

function ExamsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Exams & Timelines"
        title="Your Academic Journey Roadmap"
        description="Amrita follows a continuous evaluation system. Every assignment, quiz, and lab counts."
      />

      {/* Relax Note */}
      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="flex items-start gap-4 rounded-3xl bg-primary/5 p-6 border border-primary/20 shadow-soft">
          <Info className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
          <p className="text-base text-foreground leading-relaxed">
            <strong>Don't worry about course weightages right now.</strong> Faculty will explain the exact evaluation details and marking schemes for each subject during the first few classes.
          </p>
        </div>
      </section>

      {/* Hero / Timeline Image */}
      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">The Semester Roadmap</h2>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
              
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary text-primary-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <span className="font-bold text-xs">D1</span>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] hover-lift bg-card border border-border p-5 rounded-2xl shadow-soft">
                  <h3 className="font-display font-bold text-lg text-foreground">Continuous Evaluation Begins</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Assignments, Quizzes, Assessments, Lab Exams, Presentations, and Attendance all contribute to your final grade.</p>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-gold text-gold-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <span className="font-bold text-xs">~D45</span>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] hover-lift bg-card border border-border p-5 rounded-2xl shadow-soft">
                  <h3 className="font-display font-bold text-lg text-foreground">Mid-Term Examination</h3>
                  <p className="mt-2 text-sm text-muted-foreground">The first major milestone. Tests your understanding of the first half of the syllabus.</p>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-secondary text-secondary-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <span className="font-bold text-xs">~D90</span>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] hover-lift bg-card border border-border p-5 rounded-2xl shadow-soft">
                  <h3 className="font-display font-bold text-lg text-foreground">End Semester Examination</h3>
                  <p className="mt-2 text-sm text-muted-foreground">The final assessment covering the entire syllabus. Carries significant weightage.</p>
                </div>
              </div>

            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl shadow-elegant border border-border h-full min-h-[400px]">
            <img src="/images/exams_roadmap_1780298875495.png" alt="Exams Roadmap" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Rules Accordions */}
      <section className="mx-auto max-w-4xl px-4 py-16 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Examination Rules & Policies</h2>
        <Accordion.Root type="multiple" className="space-y-4">
          
          <Accordion.Item value="timetables" className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between px-6 py-5 text-left font-display font-bold text-foreground hover:bg-muted/50 transition-colors [&[data-state=open]>svg]:rotate-180">
                <span className="flex items-center gap-3"><Calendar className="h-5 w-5 text-primary" /> Exam Timetables</span>
                <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform duration-300" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden text-sm text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="px-6 pb-6 pt-2 leading-relaxed">
                Exam timetables are officially released by the Exam Cell. They are usually announced a few days before the exams begin. You can find them on the official notice boards and the Amrita Intranet portal.
              </div>
            </Accordion.Content>
          </Accordion.Item>

          <Accordion.Item value="missing" className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between px-6 py-5 text-left font-display font-bold text-foreground hover:bg-muted/50 transition-colors [&[data-state=open]>svg]:rotate-180">
                <span className="flex items-center gap-3"><AlertTriangle className="h-5 w-5 text-destructive" /> Missing End Semester Exam</span>
                <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform duration-300" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden text-sm text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="px-6 pb-6 pt-2 leading-relaxed text-destructive/90">
                If a student misses an End Semester Exam without a highly valid and pre-approved reason, an <strong>F Grade</strong> is typically awarded for that subject. Internal marks (assignments, mid-terms) do not compensate for a missed final exam.
              </div>
            </Accordion.Content>
          </Accordion.Item>

          <Accordion.Item value="supplementary" className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between px-6 py-5 text-left font-display font-bold text-foreground hover:bg-muted/50 transition-colors [&[data-state=open]>svg]:rotate-180">
                <span className="flex items-center gap-3"><PenTool className="h-5 w-5 text-secondary" /> Supplementary Examinations</span>
                <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform duration-300" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden text-sm text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="px-6 pb-6 pt-2 leading-relaxed">
                <ul className="space-y-2">
                  <li>• Students who receive an F grade may apply for supplementary exams.</li>
                  <li>• A prescribed fee payment is required per subject.</li>
                  <li>• This is your opportunity to clear a failed course without re-registering.</li>
                  <li>• However, repeated failure in supplementary exams may require complete course re-registration in a future semester.</li>
                </ul>
              </div>
            </Accordion.Content>
          </Accordion.Item>

          <Accordion.Item value="revaluation" className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between px-6 py-5 text-left font-display font-bold text-foreground hover:bg-muted/50 transition-colors [&[data-state=open]>svg]:rotate-180">
                <span className="flex items-center gap-3"><Award className="h-5 w-5 text-gold" /> Revaluation Process</span>
                <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform duration-300" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden text-sm text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="px-6 pb-6 pt-2 leading-relaxed">
                <ul className="space-y-2">
                  <li>• Students may apply for revaluation after the official results are declared.</li>
                  <li>• Applications must be submitted within the official time window (usually a few days).</li>
                  <li>• Your grade may improve after revaluation if a discrepancy is found.</li>
                  <li>• The revised grade will be awarded if applicable.</li>
                </ul>
              </div>
            </Accordion.Content>
          </Accordion.Item>

          <Accordion.Item value="sgpa-cgpa" className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between px-6 py-5 text-left font-display font-bold text-foreground hover:bg-muted/50 transition-colors [&[data-state=open]>svg]:rotate-180">
                <span className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-success" /> SGPA & CGPA Calculations</span>
                <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform duration-300" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden text-sm text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="px-6 pb-6 pt-2 leading-relaxed">
                <ul className="space-y-4">
                  <li><strong>SGPA Calculation:</strong> Calculated by dividing the sum of the products of credits and grade points for all courses in a semester by the total credits for that semester.</li>
                  <li><strong>CGPA Calculation:</strong> Calculated by dividing the sum of the products of credits and grade points for all completed courses by the total completed credits across all semesters.</li>
                  <li>For a full breakdown of the grading scale and credit system, visit the <a href="/cgpa" className="text-primary hover:underline font-semibold">CGPA Guide</a>.</li>
                </ul>
              </div>
            </Accordion.Content>
          </Accordion.Item>

        </Accordion.Root>
      </section>

      {/* Senior Advice */}
      <section className="mx-auto max-w-3xl px-4 pb-20 text-center lg:px-8">
        <span className="inline-grid h-16 w-16 place-items-center rounded-2xl bg-card border border-border shadow-elegant"><Heart className="h-8 w-8 text-destructive" /></span>
        <h3 className="mt-6 font-display text-2xl font-bold text-foreground">Senior Advice</h3>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          "Maintain your physical and mental health properly before and during exams. A burnt-out mind cannot perform, no matter how much you've studied. Eat well, sleep properly, and stay hydrated."
        </p>
      </section>
    </PageShell>
  );
}
