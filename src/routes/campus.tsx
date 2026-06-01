import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { useState } from "react";
import { MapPin, Library, HeartPulse, Building, Briefcase, ChevronRight, CheckCircle2, Users } from "lucide-react";

export const Route = createFileRoute("/campus")({
  head: () => ({
    meta: [
      { title: "Campus Explorer · Campus Compass" },
      { name: "description", content: "Navigate the academic blocks, labs, and important offices at Amrita Amaravati." },
    ],
  }),
  component: CampusPage,
});

const BLOCK_A = [
  { floor: "1st Floor", details: ["Classrooms", "ECE HOD Office", "Girls Restroom"] },
  { floor: "2nd Floor", details: ["Classrooms", "English HOD", "Girls Restroom"] },
  { floor: "3rd Floor", details: ["Classrooms", "CSE HOD", "ICTS Department", "Girls Restroom"] },
  { floor: "4th Floor", details: ["Classrooms", "MBA Classrooms", "MBA Faculty Cabins", "Girls Restroom"] },
  { floor: "5th Floor", details: ["Classrooms", "Mathematics HOD", "Girls Restroom"] },
  { floor: "6th Floor", details: ["Classrooms", "3D Printing Lab", "Girls Restroom"] },
];

const BLOCK_B = [
  { floor: "Ground Floor", details: ["Director's Office", "Seminar Hall", "Research Lab", "Faculty Cabins", "Boys Restroom"] },
  { floor: "1st Floor", details: ["Computer Labs", "Amritadarshan", "Executive Dean's Office", "Seminar Hall", "Boys Restroom"] },
  { floor: "2nd Floor", details: ["EEE Lab", "DE Lab", "ECE Faculty Cabins", "IoT Lab", "Combined Classroom", "Boys Restroom"] },
  { floor: "3rd Floor", details: ["Physical Department", "Microcontroller Lab", "Radio Frequency Lab", "Principal's Office", "Boys Restroom"] },
  { floor: "4th Floor", details: ["Computer Labs", "Exam Cell", "Boys Restroom"] },
  { floor: "5th Floor", details: ["Faculty Cabins", "PGP Office", "Student Affairs Office", "Seminar Hall", "Multipurpose Hall", "Boys Restroom"] },
  { floor: "6th Floor", details: ["English Lab", "CIR Department", "Seminar Hall", "Boys Restroom"] },
];

function CampusPage() {
  const [activeBlock, setActiveBlock] = useState<"A" | "B">("A");
  const [activeFloorIndex, setActiveFloorIndex] = useState(0);

  const currentData = activeBlock === "A" ? BLOCK_A : BLOCK_B;

  return (
    <PageShell>
      <PageHeader
        eyebrow="Campus Explorer"
        title="Find your way around Academic Blocks"
        description="Never get lost again. Quickly locate labs, HOD offices, and important departments."
      />

      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl shadow-elegant border border-border h-64 md:h-96">
          <img src="/images/campus_explorer_1780298928047.png" alt="Campus Map" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </section>

      {/* Important Places - Highly Highlighted */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <h2 className="text-2xl font-display font-bold text-foreground mb-6">Crucial Campus Locations</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="hover-lift relative overflow-hidden rounded-2xl border-2 border-primary/20 bg-primary/5 p-6 shadow-soft group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Library className="w-24 h-24 text-primary" /></div>
            <Library className="h-8 w-8 text-primary mb-4 relative z-10" />
            <h3 className="font-display text-xl font-bold text-foreground relative z-10">Central Library</h3>
            <p className="mt-2 text-sm text-muted-foreground relative z-10">Your hub for textbooks, reference materials, and quiet study.</p>
          </div>
          
          <div className="hover-lift relative overflow-hidden rounded-2xl border-2 border-destructive/20 bg-destructive/5 p-6 shadow-soft group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><HeartPulse className="w-24 h-24 text-destructive" /></div>
            <HeartPulse className="h-8 w-8 text-destructive mb-4 relative z-10" />
            <h3 className="font-display text-xl font-bold text-foreground relative z-10">Campus Clinic</h3>
            <p className="mt-2 text-sm text-muted-foreground relative z-10">First aid and medical consultation for all students.</p>
          </div>
          
          <div className="hover-lift relative overflow-hidden rounded-2xl border-2 border-gold/20 bg-gold/5 p-6 shadow-soft group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Building className="w-24 h-24 text-gold" /></div>
            <Building className="h-8 w-8 text-gold mb-4 relative z-10" />
            <h3 className="font-display text-xl font-bold text-foreground relative z-10">Admission Office</h3>
            <p className="mt-2 text-sm text-muted-foreground relative z-10">For fee queries, documents, and administrative help.</p>
          </div>

          <div className="hover-lift relative overflow-hidden rounded-2xl border-2 border-secondary/20 bg-secondary/5 p-6 shadow-soft group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Users className="w-24 h-24 text-secondary" /></div>
            <Users className="h-8 w-8 text-secondary mb-4 relative z-10" />
            <h3 className="font-display text-xl font-bold text-foreground relative z-10">Student Affairs Office</h3>
            <p className="mt-2 text-sm text-muted-foreground relative z-10">For any complaints and student assistance (Block B, 5th Floor).</p>
          </div>
        </div>
      </section>

      {/* Two-column Floor Explorer */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground mb-8">Academic Blocks Explorer</h2>
        
        <div className="flex gap-4 mb-8">
          <button 
            onClick={() => { setActiveBlock("A"); setActiveFloorIndex(0); }}
            className={`px-8 py-3 rounded-full font-bold transition-all ${activeBlock === "A" ? 'bg-primary text-primary-foreground shadow-elegant scale-105' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
          >
            Block A
          </button>
          <button 
            onClick={() => { setActiveBlock("B"); setActiveFloorIndex(0); }}
            className={`px-8 py-3 rounded-full font-bold transition-all ${activeBlock === "B" ? 'bg-primary text-primary-foreground shadow-elegant scale-105' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
          >
            Block B
          </button>
        </div>

        <div className="grid lg:grid-cols-[300px_1fr] gap-8 bg-card border border-border rounded-3xl shadow-soft overflow-hidden">
          {/* Left: Floor Selector */}
          <div className="bg-muted/30 border-r border-border p-6 flex flex-col gap-2">
            <h3 className="font-display font-bold text-lg mb-4 text-foreground">Select Floor</h3>
            {currentData.map((floor, idx) => (
              <button
                key={floor.floor}
                onClick={() => setActiveFloorIndex(idx)}
                className={`flex items-center justify-between w-full p-4 rounded-xl text-left transition-all ${activeFloorIndex === idx ? 'bg-background shadow border border-primary/20 text-primary font-bold' : 'hover:bg-muted text-muted-foreground font-medium'}`}
              >
                <span>{floor.floor}</span>
                {activeFloorIndex === idx && <ChevronRight className="w-5 h-5" />}
              </button>
            ))}
          </div>

          {/* Right: Floor Details */}
          <div className="p-8 lg:p-12">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold mb-6">
              <MapPin className="w-5 h-5" /> Block {activeBlock} • {currentData[activeFloorIndex].floor}
            </div>
            
            <h3 className="text-2xl font-display font-bold text-foreground mb-8">What's on this floor?</h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {currentData[activeFloorIndex].details.map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-5 rounded-2xl bg-background border border-border shadow-sm hover-lift cursor-default">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                  <span className="text-base font-semibold text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
