import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { Bus, Clock, MapPin, Info, ChevronDown, CheckCircle2, Building2, Car, Star, AlertTriangle } from "lucide-react";
import * as Accordion from "@radix-ui/react-accordion";
import * as Tabs from "@radix-ui/react-tabs";

export const Route = createFileRoute("/transport")({
  head: () => ({
    meta: [
      { title: "Transport & Bus Routes · Campus Compass" },
      { name: "description", content: "College bus routes, timings, and transport information for Day Scholars and Hostellers." },
    ],
  }),
  component: TransportPage,
});

const ROUTES = [
  {
    id: "V-1", name: "Vijayawada Route 1", city: "Vijayawada",
    stops: [
      { stop: "Poranki", time: "7:00 AM" },
      { stop: "Krishnaveni School", time: "7:03 AM" },
      { stop: "Poranki Center", time: "7:05 AM" },
      { stop: "Kamayyathopu", time: "7:10 AM" },
      { stop: "Pappula Mill", time: "7:13 AM" },
      { stop: "Liberty Hospital", time: "7:16 AM" },
      { stop: "High School Road", time: "7:20 AM" },
      { stop: "Patamata Meeseva", time: "7:24 AM" },
      { stop: "Benz Circle (Pillar 04)", time: "7:30 AM" },
      { stop: "Prathuru Flyover", time: "7:45 AM" },
      { stop: "Tadepalli HDFC Bank", time: "7:50 AM" },
      { stop: "Boat Yard", time: "7:55 AM" },
      { stop: "Undavalli ICICI ATM", time: "8:00 AM" },
      { stop: "Penumaka", time: "8:10 AM" },
      { stop: "Krishnayapalem Shivalayam", time: "8:20 AM" },
      { stop: "Mandadam Sai Baba Temple", time: "8:30 AM" },
      { stop: "Campus", time: "8:40 AM" }
    ]
  },
  {
    id: "V-2", name: "Vijayawada Route 2", city: "Vijayawada",
    stops: [
      { stop: "Swathi Theatre", time: "7:00 AM" },
      { stop: "Sivalayam Center", time: "7:05 AM" },
      { stop: "Joji Nagar Bus Stop", time: "7:10 AM" },
      { stop: "Sitara", time: "7:15 AM" },
      { stop: "Chanumolu Flyover", time: "7:20 AM" },
      { stop: "Pipula Road", time: "7:25 AM" },
      { stop: "Sai Baba Temple", time: "7:30 AM" },
      { stop: "Budemeru Bridge", time: "7:35 AM" },
      { stop: "Govt Press", time: "7:40 AM" },
      { stop: "Food Junction", time: "7:45 AM" },
      { stop: "Madhura Nagar Junction", time: "7:50 AM" },
      { stop: "Cancer Hospital", time: "7:55 AM" },
      { stop: "Gunadala", time: "8:05 AM" },
      { stop: "Campus", time: "8:40 AM" }
    ]
  },
  {
    id: "V-3", name: "Vijayawada Route 3", city: "Vijayawada",
    stops: [
      { stop: "Nidamanuru", time: "7:00 AM" },
      { stop: "Enikepadu", time: "7:05 AM" },
      { stop: "Prasadampadu", time: "7:10 AM" },
      { stop: "Ramavarapadu", time: "7:15 AM" },
      { stop: "Currency Nagar", time: "7:20 AM" },
      { stop: "Novotel", time: "7:25 AM" },
      { stop: "Screw Bridge", time: "7:35 AM" },
      { stop: "Varadhi", time: "7:45 AM" },
      { stop: "Vaddeswaram Bypass", time: "7:55 AM" },
      { stop: "APSP 6th Battalion", time: "8:00 AM" },
      { stop: "Atmakuru Bypass", time: "8:10 AM" },
      { stop: "Mangalagiri Old Bus Stand", time: "8:20 AM" },
      { stop: "IDBI Bank", time: "8:25 AM" },
      { stop: "Campus", time: "8:40 AM" }
    ]
  },
  {
    id: "G-1", name: "Guntur Route 1", city: "Guntur",
    stops: [
      { stop: "Lodge Center", time: "7:00 AM" },
      { stop: "Ala Hospital", time: "7:05 AM" },
      { stop: "Anjaneya Swamy Temple", time: "7:10 AM" },
      { stop: "Medical Hostel", time: "7:15 AM" },
      { stop: "Kaveri Hotel", time: "7:20 AM" },
      { stop: "Chillies", time: "7:25 AM" },
      { stop: "Balaji Sweets", time: "7:30 AM" },
      { stop: "Gorantla", time: "7:35 AM" },
      { stop: "Kapu Hostel", time: "7:40 AM" },
      { stop: "Tadikonda X Road", time: "7:50 AM" },
      { stop: "Tadikonda", time: "8:00 AM" },
      { stop: "Pedaparimi", time: "8:15 AM" },
      { stop: "Campus", time: "8:40 AM" }
    ]
  },
  {
    id: "G-2", name: "Guntur Route 2", city: "Guntur",
    stops: [
      { stop: "Hanumaiah Company", time: "7:00 AM" },
      { stop: "Gardens", time: "7:05 AM" },
      { stop: "Bakers Funn", time: "7:10 AM" },
      { stop: "Pantaloons", time: "7:15 AM" },
      { stop: "Hollywood / Bollywood", time: "7:20 AM" },
      { stop: "Koritipadu", time: "7:25 AM" },
      { stop: "Delhi Public School", time: "7:30 AM" },
      { stop: "Vidya Nagar", time: "7:40 AM" },
      { stop: "ITC", time: "7:45 AM" },
      { stop: "Gujjanagundla", time: "7:50 AM" },
      { stop: "S.V.N Colony", time: "8:00 AM" },
      { stop: "Campus", time: "8:40 AM" }
    ]
  },
  {
    id: "G-3", name: "Guntur Route 3", city: "Guntur",
    stops: [
      { stop: "Stambalagaruvu", time: "7:00 AM" },
      { stop: "Pattabhipuram", time: "7:05 AM" },
      { stop: "TJPS", time: "7:10 AM" },
      { stop: "Collector Office", time: "7:15 AM" },
      { stop: "Market Signal", time: "7:20 AM" },
      { stop: "Old Bus Stand", time: "7:25 AM" },
      { stop: "NTR Circle", time: "7:30 AM" },
      { stop: "Bus Stand", time: "7:35 AM" },
      { stop: "Flyover down", time: "7:40 AM" },
      { stop: "Metro", time: "7:45 AM" },
      { stop: "Kantheru X Road", time: "8:05 AM" },
      { stop: "Campus", time: "8:40 AM" }
    ]
  }
];

function TransportPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-12 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary mb-6">
              <Bus className="mr-2 h-4 w-4" />
              Transport & Commute
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground lg:text-7xl drop-shadow-sm mb-6">
              Your Daily Commute, <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-primary">Simplified</span>
            </h1>
            <p className="text-lg text-muted-foreground font-medium max-w-xl">
              Information regarding college bus services for day scholars and hostellers.
            </p>
          </div>
          <div className="relative">
            <img src="/images/transport_1780298947517.png" alt="Campus Transport" className="w-full h-auto rounded-3xl shadow-elegant object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="hover-lift rounded-3xl bg-card border border-border p-8 shadow-soft">
            <div className="flex items-center gap-3 text-primary mb-4">
              <Clock className="w-8 h-8" />
              <h3 className="font-display text-2xl font-bold text-foreground">Morning Arrival</h3>
            </div>
            <p className="text-4xl font-black text-primary mb-2">8:40 AM</p>
            <p className="text-base text-muted-foreground">Target arrival time at the campus to ensure you comfortably make it to your 8:55 AM classes.</p>
          </div>
          
          <div className="hover-lift rounded-3xl bg-card border border-border p-8 shadow-soft">
            <div className="flex items-center gap-3 text-secondary mb-4">
              <Bus className="w-8 h-8" />
              <h3 className="font-display text-2xl font-bold text-foreground">Evening Return</h3>
            </div>
            <p className="text-4xl font-black text-secondary mb-2">5:00 PM</p>
            <p className="text-base text-muted-foreground">College buses usually leave the campus around 5:00 PM. Plan your after-class activities accordingly.</p>
          </div>
        </div>

        <div className="flex items-start gap-4 rounded-3xl bg-warning/10 p-6 border border-warning/20 shadow-soft mb-12">
          <Info className="mt-1 h-6 w-6 flex-shrink-0 text-warning-foreground" />
          <p className="text-base text-foreground leading-relaxed">
            <strong>All routes and timings shown are tentative.</strong> They may change based on demand and university policies. Always follow official university updates from the Transport Department for the final schedules.
          </p>
        </div>
      </section>

      {/* Routes Explorer */}
      <section className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Tentative Bus Routes</h2>
        <Tabs.Root defaultValue="vijayawada" className="mt-8">
          <Tabs.List className="flex border-b border-border">
            <Tabs.Trigger value="vijayawada" className="flex-1 px-4 py-3 font-bold text-muted-foreground data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary">
              Vijayawada Routes
            </Tabs.Trigger>
            <Tabs.Trigger value="guntur" className="flex-1 px-4 py-3 font-bold text-muted-foreground data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary">
              Guntur Routes
            </Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="vijayawada" className="mt-6 space-y-4">
            <Accordion.Root type="single" collapsible className="space-y-4">
              {ROUTES.filter(r => r.city === "Vijayawada").map((route) => (
                <Accordion.Item key={route.id} value={route.id} className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
                  <Accordion.Header>
                    <Accordion.Trigger className="flex w-full items-center justify-between px-6 py-5 text-left font-display font-bold text-foreground hover:bg-muted/50 transition-colors [&[data-state=open]>svg]:rotate-180">
                      <span className="flex items-center gap-3"><MapPin className="h-5 w-5 text-primary" /> {route.name}</span>
                      <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform duration-300" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden text-sm text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                    <ol className="relative ml-8 border-l border-border py-4">
                      {route.stops.map((s, i) => {
                        const isCampus = s.stop.toLowerCase() === "campus";
                        return (
                          <li key={i} className="mb-6 ml-6 last:mb-0">
                            <span className={`absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full border-2 border-background shadow ${isCampus ? "bg-primary" : "bg-muted-foreground"}`}>
                              {isCampus ? <CheckCircle2 className="h-4 w-4 text-primary-foreground" /> : <span className="h-2 w-2 rounded-full bg-background" />}
                            </span>
                            <div className="flex justify-between items-center pr-6">
                              <h4 className={`text-base ${isCampus ? "font-black text-primary" : "font-semibold text-foreground"}`}>{s.stop}</h4>
                              <span className={`font-mono text-sm ${isCampus ? "font-bold text-primary" : "text-muted-foreground"}`}>{s.time}</span>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </Tabs.Content>

          <Tabs.Content value="guntur" className="mt-6 space-y-4">
            <Accordion.Root type="single" collapsible className="space-y-4">
              {ROUTES.filter(r => r.city === "Guntur").map((route) => (
                <Accordion.Item key={route.id} value={route.id} className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
                  <Accordion.Header>
                    <Accordion.Trigger className="flex w-full items-center justify-between px-6 py-5 text-left font-display font-bold text-foreground hover:bg-muted/50 transition-colors [&[data-state=open]>svg]:rotate-180">
                      <span className="flex items-center gap-3"><MapPin className="h-5 w-5 text-secondary" /> {route.name}</span>
                      <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform duration-300" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden text-sm text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                    <ol className="relative ml-8 border-l border-border py-4">
                      {route.stops.map((s, i) => {
                        const isCampus = s.stop.toLowerCase() === "campus";
                        return (
                          <li key={i} className="mb-6 ml-6 last:mb-0">
                            <span className={`absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full border-2 border-background shadow ${isCampus ? "bg-secondary" : "bg-muted-foreground"}`}>
                              {isCampus ? <CheckCircle2 className="h-4 w-4 text-primary-foreground" /> : <span className="h-2 w-2 rounded-full bg-background" />}
                            </span>
                            <div className="flex justify-between items-center pr-6">
                              <h4 className={`text-base ${isCampus ? "font-black text-secondary" : "font-semibold text-foreground"}`}>{s.stop}</h4>
                              <span className={`font-mono text-sm ${isCampus ? "font-bold text-secondary" : "text-muted-foreground"}`}>{s.time}</span>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </Tabs.Content>
        </Tabs.Root>
      </section>

      {/* Hostellers & Own Transport info */}
      <section className="mx-auto max-w-7xl px-4 pb-20 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Hostellers */}
          <div className="hover-lift rounded-3xl border border-primary/20 bg-primary/5 p-8 shadow-soft">
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="w-8 h-8 text-primary shrink-0" />
              <h3 className="font-display text-2xl font-bold text-foreground">For Hostellers</h3>
            </div>
            
            <div className="space-y-4">
              <p className="text-base text-muted-foreground">
                Hostellers may also use college bus services for weekend outings or regular travel by paying the prescribed fee and contacting the Transport Department.
              </p>
              
              <div className="rounded-2xl bg-background border border-border p-5">
                <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                  <Star className="w-5 h-5 text-gold" /> Senior Suggestions
                </h4>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>If you need to travel outside campus, you can contact local auto drivers who regularly come to the college gate.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>For a comfortable journey, first reach <strong>Mangalagiri</strong>.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Mangalagiri is a convenient transport hub because it has a <strong>Railway Station</strong> and <strong>Bus Station</strong>.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>It is located exactly between Vijayawada and Guntur, making travel much easier.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Own Transport */}
          <div className="hover-lift rounded-3xl border border-secondary/20 bg-secondary/5 p-8 shadow-soft">
            <div className="flex items-center gap-3 mb-6">
              <Car className="w-8 h-8 text-secondary shrink-0" />
              <h3 className="font-display text-2xl font-bold text-foreground">Own Transport</h3>
            </div>
            
            <div className="space-y-4">
              <p className="text-base font-semibold text-foreground">
                If you are coming by your own vehicle:
              </p>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">•</span>
                  <span>Enter through the main gate.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">•</span>
                  <span>Vehicle parking is available near the gate.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">•</span>
                  <span>Use designated parking areas and strictly follow campus traffic rules.</span>
                </li>
              </ul>

              <div className="mt-4 flex items-start gap-3 rounded-2xl bg-warning/10 p-5 border border-warning/20">
                <AlertTriangle className="w-5 h-5 text-warning-foreground shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">
                  <strong>ID Card Required:</strong> You have to carry ID cards for scanning; without ID, entry is not allowed. 
                  <span className="block mt-1 text-muted-foreground italic">(For freshers, it takes time to provide ID cards, so you can enter without it until you get your official ID.)</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
