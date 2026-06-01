import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { Calculator, Award, Sparkles, BookOpen, FlaskConical, AlertCircle, Heart, HelpCircle, ChevronDown } from "lucide-react";
import * as Accordion from "@radix-ui/react-accordion";

export const Route = createFileRoute("/cgpa")({
  head: () => ({
    meta: [
      { title: "Grades, CGPA & Credits · Campus Compass" },
      { name: "description", content: "Understanding the Amrita grading system, credits, SGPA, and CGPA." },
    ],
  }),
  component: CgpaPage,
});

function CgpaPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Grades & Evaluation"
        title="Understanding CGPA, SGPA & Credits"
        description="Decode the university grading system and learn how your performance is measured."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative overflow-hidden rounded-3xl shadow-elegant border border-border">
            <img src="/images/cgpa_grades_1780298899242.png" alt="CGPA and Grades" className="h-full w-full object-cover" />
          </div>

          <div className="space-y-8">
            <div className="hover-lift rounded-3xl border border-border bg-card p-8 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><Calculator className="h-6 w-6" /></span>
                <h3 className="font-display text-2xl font-bold">SGPA</h3>
              </div>
              <p className="mt-3 text-base text-muted-foreground leading-relaxed">
                <strong>Semester Grade Point Average:</strong> Your academic performance for a single, specific semester. It is calculated based on the grades you earn and the credits assigned to those courses in that semester.
              </p>
            </div>

            <div className="hover-lift rounded-3xl border border-border bg-card p-8 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/20 text-gold-foreground"><Award className="h-6 w-6" /></span>
                <h3 className="font-display text-2xl font-bold">CGPA</h3>
              </div>
              <p className="mt-3 text-base text-muted-foreground leading-relaxed">
                <strong>Cumulative Grade Point Average:</strong> Your overall academic performance across all completed semesters. This is the big number that matters most for placements, higher education, and overall standing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Credit Understanding */}
      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Understanding Course Credits</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="hover-lift rounded-2xl border border-border bg-card-gradient p-6 shadow-soft flex items-start gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary shrink-0"><BookOpen className="h-6 w-6" /></span>
            <div>
              <p className="font-display text-xl font-bold">3–5 Credits</p>
              <p className="text-sm font-semibold text-primary mt-1">Core / Theory Subjects</p>
              <p className="mt-2 text-sm text-muted-foreground">High impact on your SGPA. Requires significant study time, assignments, and thorough exam preparation.</p>
            </div>
          </div>
          <div className="hover-lift rounded-2xl border border-border bg-card-gradient p-6 shadow-soft flex items-start gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-secondary/10 text-secondary shrink-0"><FlaskConical className="h-6 w-6" /></span>
            <div>
              <p className="font-display text-xl font-bold">1 Credit</p>
              <p className="text-sm font-semibold text-secondary mt-1">Labs / Practical Courses / Soft Skills</p>
              <p className="mt-2 text-sm text-muted-foreground">Lower weightage individually, but scoring an 'O' or 'A+' here is easier and provides a solid boost to your overall grade.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Grade Table */}
      <section className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground mb-6">Amrita Grading System</h2>
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-elegant">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr>
                <th className="px-6 py-4 font-bold uppercase tracking-wider">Letter Grade</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider">Grade Points</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { g: "O", p: "10", d: "Outstanding", color: "text-gold font-bold" },
                { g: "A+", p: "9", d: "Excellent", color: "text-success font-bold" },
                { g: "A", p: "8", d: "Very Good", color: "text-success" },
                { g: "B+", p: "7", d: "Good", color: "text-foreground" },
                { g: "B", p: "6", d: "Above Average", color: "text-foreground" },
                { g: "C", p: "5", d: "Average", color: "text-muted-foreground" },
                { g: "P", p: "4", d: "Pass", color: "text-muted-foreground" },
                { g: "F", p: "0", d: "Fail", color: "text-destructive font-bold" },
                { g: "FA", p: "0", d: "Failed due to Attendance", color: "text-destructive font-bold" },
                { g: "I", p: "-", d: "Incomplete", color: "text-warning font-bold" },
              ].map((row) => (
                <tr key={row.g} className="transition-colors hover:bg-muted/30">
                  <td className={`px-6 py-4 ${row.color} text-lg`}>{row.g}</td>
                  <td className="px-6 py-4 font-mono font-medium">{row.p}</td>
                  <td className="px-6 py-4">{row.d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Results & Senior Advice */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="hover-lift rounded-3xl bg-secondary/10 border border-secondary/20 p-8 shadow-soft">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="h-6 w-6 text-secondary" />
              <h3 className="font-display text-xl font-bold">Official Results</h3>
            </div>
            <p className="text-base text-muted-foreground">
              Results are announced exclusively by the Exam Cell. Once announced, students can check their detailed results, SGPA, and CGPA through the official <strong>AUMS</strong> portal.
            </p>
            <div className="mt-6 p-4 rounded-xl bg-background border border-border">
              <p className="text-sm font-semibold">Senior Advice:</p>
              <p className="mt-1 text-sm text-muted-foreground">Do not spread or trust unofficial result rumors on WhatsApp groups. Always wait for the official announcements from the university administration.</p>
            </div>
          </div>
          
          <div className="hover-lift rounded-3xl bg-primary/5 border border-primary/20 p-8 shadow-soft flex flex-col justify-center text-center">
            <Heart className="mx-auto h-10 w-10 text-primary mb-4" />
            <h3 className="font-display text-2xl font-bold text-foreground">The Real Metric of Success</h3>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              Grades matter. But skills, personal projects, internships, communication, and continuous learning matter too. A lower grade in one semester is <strong>not</strong> the end of your journey. Keep building, keep learning.
            </p>
          </div>
        </div>
      </section>

      {/* CGPA FAQ Section */}
      <section className="mx-auto max-w-4xl px-4 py-16 lg:px-8">
        <div className="flex items-center gap-3 mb-8 justify-center">
          <HelpCircle className="w-8 h-8 text-primary" />
          <h2 className="text-3xl font-display font-bold text-foreground text-center">CGPA FAQs</h2>
        </div>
        <Accordion.Root type="multiple" className="space-y-4">
          
          <Accordion.Item value="diff" className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover-lift data-[state=open]:border-primary/40 data-[state=open]:shadow-soft">
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between px-6 py-5 text-left font-display font-semibold text-[1.05rem] text-foreground hover:bg-muted/30 transition-colors [&[data-state=open]>svg]:rotate-180">
                <span>How is CGPA different from SGPA?</span>
                <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform duration-300 shrink-0" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden text-[1.05rem] text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="px-6 pb-6 pt-0 leading-relaxed">
                SGPA (Semester Grade Point Average) is your performance for a single semester. CGPA (Cumulative Grade Point Average) is your cumulative performance across all completed semesters, weighted by the credits of all courses.
              </div>
            </Accordion.Content>
          </Accordion.Item>

          <Accordion.Item value="weightage" className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover-lift data-[state=open]:border-primary/40 data-[state=open]:shadow-soft">
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between px-6 py-5 text-left font-display font-semibold text-[1.05rem] text-foreground hover:bg-muted/30 transition-colors [&[data-state=open]>svg]:rotate-180">
                <span>Do all courses affect CGPA equally?</span>
                <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform duration-300 shrink-0" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden text-[1.05rem] text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="px-6 pb-6 pt-0 leading-relaxed">
                No. Higher-credit courses (like a 4-credit core subject) have a much larger impact on your CGPA than a 1-credit lab. Always prioritize high-credit subjects.
              </div>
            </Accordion.Content>
          </Accordion.Item>

          <Accordion.Item value="fail" className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover-lift data-[state=open]:border-primary/40 data-[state=open]:shadow-soft">
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between px-6 py-5 text-left font-display font-semibold text-[1.05rem] text-foreground hover:bg-muted/30 transition-colors [&[data-state=open]>svg]:rotate-180">
                <span>What happens if I get an 'F' grade?</span>
                <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform duration-300 shrink-0" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden text-[1.05rem] text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="px-6 pb-6 pt-0 leading-relaxed text-destructive/90">
                An 'F' grade contributes 0 grade points to your SGPA, severely pulling it down. You must clear the backlog via supplementary exams or course re-registration to improve it.
              </div>
            </Accordion.Content>
          </Accordion.Item>

          <Accordion.Item value="improve" className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover-lift data-[state=open]:border-primary/40 data-[state=open]:shadow-soft">
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between px-6 py-5 text-left font-display font-semibold text-[1.05rem] text-foreground hover:bg-muted/30 transition-colors [&[data-state=open]>svg]:rotate-180">
                <span>Can I significantly improve my CGPA later?</span>
                <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform duration-300 shrink-0" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden text-[1.05rem] text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="px-6 pb-6 pt-0 leading-relaxed">
                Yes, but mathematically, your CGPA becomes much harder to change as you progress into your 3rd and 4th years because your total accumulated credits are very high. Securing a good CGPA in your 1st and 2nd years acts as a strong buffer.
              </div>
            </Accordion.Content>
          </Accordion.Item>

        </Accordion.Root>
      </section>
    </PageShell>
  );
}
