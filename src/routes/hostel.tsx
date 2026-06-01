import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/layout/PageShell";
import { Coffee, Utensils, UtensilsCrossed, Clock, ShieldCheck, MapPin, Building2, Apple, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/hostel")({
  head: () => ({
    meta: [
      { title: "Hostel & Canteen Life · Campus Compass" },
      { name: "description", content: "Mess timings, hostel rules, canteen locations, and food highlights at Amrita Amaravati." },
    ],
  }),
  component: HostelPage,
});

function HostelPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-12 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary mb-6">
              <Building2 className="mr-2 h-4 w-4" />
              Hostel & Campus Life
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground lg:text-7xl drop-shadow-sm mb-6">
              Your Home <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-primary">Away from Home</span>
            </h1>
            <p className="text-lg text-muted-foreground font-medium max-w-xl">
              Everything you need to know about mess food, hostel timings, and where to eat.
            </p>
          </div>
          <div className="relative">
            <img src="/images/hostel_life_1780298966595.png" alt="Hostel and Mess Life" className="w-full h-auto rounded-3xl shadow-elegant object-cover" />
          </div>
        </div>
      </section>

      {/* Mess Timings & Highlights */}
      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8">
          
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3"><Clock className="text-primary w-6 h-6" /> Mess Timings</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="hover-lift rounded-2xl bg-card border border-border p-5 shadow-soft">
                <Coffee className="w-6 h-6 text-gold mb-3" />
                <h3 className="font-display font-bold text-lg text-foreground">Breakfast</h3>
                <p className="mt-1 text-sm font-semibold text-primary">7:30 AM – 9:00 AM</p>
              </div>
              <div className="hover-lift rounded-2xl bg-card border border-border p-5 shadow-soft">
                <Utensils className="w-6 h-6 text-secondary mb-3" />
                <h3 className="font-display font-bold text-lg text-foreground">Lunch</h3>
                <p className="mt-1 text-sm font-semibold text-primary">12:30 PM – 2:30 PM</p>
              </div>
              <div className="hover-lift rounded-2xl bg-card border border-border p-5 shadow-soft">
                <Apple className="w-6 h-6 text-success mb-3" />
                <h3 className="font-display font-bold text-lg text-foreground">Snacks</h3>
                <p className="mt-1 text-sm font-semibold text-primary">5:15 PM – 5:45 PM</p>
              </div>
              <div className="hover-lift rounded-2xl bg-card border border-border p-5 shadow-soft">
                <UtensilsCrossed className="w-6 h-6 text-destructive mb-3" />
                <h3 className="font-display font-bold text-lg text-foreground">Dinner</h3>
                <p className="mt-1 text-sm font-semibold text-primary">7:30 PM – 9:00 PM</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3"><UtensilsCrossed className="text-secondary w-6 h-6" /> Mess Highlights</h2>
            <div className="hover-lift rounded-3xl bg-secondary/5 border-2 border-secondary/20 p-8 shadow-soft h-[calc(100%-3rem)] flex flex-col justify-center">
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-background border border-border shadow-sm flex items-center justify-center shrink-0 text-xl">🥘</span>
                  <div>
                    <h4 className="font-bold text-foreground">Paneer Curry</h4>
                    <p className="text-sm text-muted-foreground">Served every Tuesday.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-background border border-border shadow-sm flex items-center justify-center shrink-0 text-xl">🥚</span>
                  <div>
                    <h4 className="font-bold text-foreground">Eggs</h4>
                    <p className="text-sm text-muted-foreground">Typically served twice a week.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-background border border-border shadow-sm flex items-center justify-center shrink-0 text-xl">✨</span>
                  <div>
                    <h4 className="font-bold text-foreground">Sunday Special Breakfast</h4>
                    <p className="text-sm text-muted-foreground">Look forward to Puri and Garelu!</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* Hostel Timings */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="hover-lift rounded-3xl bg-card-gradient border border-border p-8 md:p-12 shadow-elegant flex flex-col md:flex-row items-center gap-8 justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-primary font-bold mb-4">
              <ShieldCheck className="w-6 h-6" /> Your safety is our priority.
            </div>
            <h2 className="text-3xl font-display font-black text-foreground mb-4">Hostel Return Timings</h2>
            <p className="text-lg text-muted-foreground mb-4">
              Students should return to their respective hostel rooms between:
            </p>
            <div className="inline-block rounded-2xl bg-background border-2 border-primary/20 px-6 py-4 shadow-sm mb-4">
              <p className="text-3xl font-black text-primary">9:00 PM – 10:00 PM</p>
            </div>
            <p className="text-sm text-muted-foreground">Please be considerate of your roommates and others resting during this time.</p>
          </div>
          <Building2 className="w-48 h-48 text-primary/10 hidden md:block" />
        </div>
      </section>

      {/* Hostel Passes */}
      <section className="mx-auto max-w-7xl px-4 pb-20 lg:px-8">
        <h2 className="text-3xl font-display font-bold text-foreground mb-8 flex items-center gap-3">
          <ShieldCheck className="text-primary w-8 h-8" />
          Hostel Passes & Permissions
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="hover-lift rounded-3xl bg-card border border-border p-8 shadow-soft">
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">Home Pass & Out Pass</h3>
            <p className="text-base text-muted-foreground mb-4">
              The process for both home and out passes is identical. You must apply <strong>at least 24 hours before</strong> the specified departure time.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-foreground font-medium">
                <span className="text-primary mt-1">•</span>
                <span>Parents must message your Class Advisor (CA) to request approval.</span>
              </li>
              <li className="flex items-start gap-3 text-foreground font-medium">
                <span className="text-primary mt-1">•</span>
                <span>After CA approval, 2 wardens must accept the request.</span>
              </li>
              <li className="flex items-start gap-3 text-primary font-bold mt-2 bg-primary/5 p-3 rounded-xl">
                <span className="mt-0.5">💡</span>
                <span>Don't worry! This entire process is completely digital and handled through the single <strong>Student Portal app</strong>.</span>
              </li>
            </ul>
          </div>

          <div className="hover-lift rounded-3xl bg-card border border-warning/30 p-8 shadow-soft">
            <h3 className="font-display text-2xl font-bold text-warning mb-4 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6" /> Emergency Pass
            </h3>
            <p className="text-base text-muted-foreground mb-4">
              In case of sudden emergencies, the standard 24-hour rule is bypassed.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-foreground font-medium">
                <span className="text-warning mt-1">•</span>
                <span>Requires a direct letter from your Class Advisor (CA).</span>
              </li>
              <li className="flex items-start gap-3 text-foreground font-medium">
                <span className="text-warning mt-1">•</span>
                <span>If parents arrive directly at the campus in person, no prior letter or approval is needed for an emergency pass.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Canteen & Day Scholars */}
      <section className="mx-auto max-w-7xl px-4 pb-20 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="hover-lift rounded-3xl bg-card border border-border p-8 shadow-soft">
            <h3 className="font-display text-2xl font-bold text-foreground mb-4 flex items-center gap-3"><Coffee className="text-gold w-6 h-6" /> Canteen Location</h3>
            <p className="text-base text-muted-foreground mb-6">
              The main college canteen is the perfect spot for a quick bite or hanging out with friends between classes.
            </p>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 border border-border">
              <MapPin className="w-5 h-5 text-primary" />
              <p className="font-bold text-foreground">Near Academic Block (1st Floor)</p>
            </div>
          </div>

          <div className="hover-lift rounded-3xl bg-card border border-border p-8 shadow-soft">
            <h3 className="font-display text-2xl font-bold text-foreground mb-4 flex items-center gap-3"><MapPin className="text-secondary w-6 h-6" /> Day Scholars</h3>
            <p className="text-base text-muted-foreground mb-6">
              Day scholars bringing their own lunch have designated areas to eat comfortably.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-foreground font-medium">
                <span className="text-primary">•</span> In classrooms
              </li>
              <li className="flex items-start gap-3 text-foreground font-medium">
                <span className="text-primary">•</span> In the main canteen seating area
              </li>
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
