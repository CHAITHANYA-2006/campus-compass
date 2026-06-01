import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ · Campus Compass · Amrita Amaravati" },
      { name: "description", content: "Answers to the most common questions freshers ask about Amrita Amaravati — attendance, exams, CGPA, AUMS, branches, clubs, transport, library, hostel life and placements." },
      { property: "og:title", content: "Fresher FAQ — Amrita Amaravati" },
      { property: "og:description", content: "Quick answers to common fresher questions." },
    ],
  }),
  component: FAQPage,
});

const FAQ: { section: string; items: { q: string; a: string }[] }[] = [
  {
    section: "Attendance",
    items: [
      { q: "What's the minimum attendance required?", a: "75% in every course is mandatory." },
      { q: "What happens if I fall below 75%?", a: "You'll be marked ineligible for the End Semester Exam, receive an FA grade, and may need to re-register for the course." },
      { q: "Does duty leave count as attendance?", a: "Yes, with valid proof (certificate from the organising body) and department approval." },
    ],
  },
  {
    section: "Exams",
    items: [
      { q: "When are mid-terms held?", a: "Around 45 working days into the semester. Exact dates are published by the exam cell." },
      { q: "Are weightages the same for every course?", a: "No — they vary by course and are announced by the faculty at the start." },
      { q: "What happens if I'm caught in malpractice?", a: "Consequences range from F grade and exam cancellation to disciplinary action and suspension." },
    ],
  },
  {
    section: "CGPA",
    items: [
      { q: "How is CGPA different from SGPA?", a: "SGPA is for one semester; CGPA is the cumulative average across all semesters, weighted by credits." },
      { q: "Do all courses affect CGPA equally?", a: "No — higher-credit courses have more impact. A great grade in a 4-credit course helps more than the same grade in a 1-credit course." },
    ],
  },
  {
    section: "AUMS",
    items: [
      { q: "How do I set up AUMS?", a: "Don't worry — ICTS will guide you through it during orientation." },
      { q: "Where do I check attendance?", a: "Inside AUMS — both the web portal and the mobile app show it." },
    ],
  },
  {
    section: "Branches",
    items: [
      { q: "Can I switch my branch?", a: "Branch change is rare and follows strict criteria. Focus on excelling in your current branch." },
      { q: "Which branch is best for AI roles?", a: "AIE is purpose-built for AI, but CSE and AIDS students also land strong AI roles." },
    ],
  },
  {
    section: "Clubs",
    items: [
      { q: "When do clubs recruit?", a: "Most clubs hold recruitment drives in the first few weeks. Watch for posters and announcements." },
      { q: "Can I join more than one club?", a: "Yes — but balance your time. One serious commitment beats five shallow ones." },
    ],
  },
  {
    section: "Transport",
    items: [
      { q: "Are the bus timings on this site final?", a: "No — they're tentative. Always follow the latest official notice." },
      { q: "What if I miss my bus?", a: "Hostellers can take an auto from Mangalagiri or the campus gate. Day scholars should arrange a backup." },
    ],
  },
  {
    section: "Library",
    items: [
      { q: "Can I borrow books from day one?", a: "Yes — once your student ID and library account are active." },
      { q: "Are there computers I can use?", a: "Yes, the Digital Library has computers for student use." },
    ],
  },
  {
    section: "Hostel Life",
    items: [
      { q: "What's a typical fresher day like?", a: "Classes from 8:55 AM, lunch, labs, optional clubs/sports, library/assignments, rest. See the Hostel Life page for details." },
    ],
  },
  {
    section: "Placements",
    items: [
      { q: "When do placements start?", a: "Final year, coordinated by the CIR department. Preparation starts much earlier." },
      { q: "Do I need internships?", a: "Strongly recommended. Start applying from year 2 onwards." },
    ],
  },
];

function FAQPage() {
  return (
    <PageShell>
      <PageHeader 
        eyebrow="FAQ" 
        title="Answers to the questions every fresher asks" 
        description="Browse by topic. Still stuck? Talk to your faculty advisor or a senior." 
      />

      <section className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
        {FAQ.map((g) => (
          <div key={g.section} className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <span className="p-2 rounded-lg bg-primary/10 text-primary">
                <HelpCircle className="w-5 h-5" />
              </span>
              <h2 className="font-display text-2xl font-bold text-foreground">{g.section}</h2>
            </div>
            <Accordion type="single" collapsible className="space-y-4">
              {g.items.map((it, i) => (
                <AccordionItem 
                  key={i} 
                  value={`${g.section}-${i}`} 
                  className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm hover-lift data-[state=open]:border-primary/40 data-[state=open]:shadow-soft"
                >
                  <AccordionTrigger className="px-6 py-5 hover:bg-muted/30 font-display font-semibold text-[1.05rem] transition-colors hover:no-underline">
                    {it.q}
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-5 pt-0 text-[1.05rem] text-muted-foreground leading-relaxed">
                    {it.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </section>
    </PageShell>
  );
}
