import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { useState, useEffect } from "react";
import { 
  Users, Presentation, ShieldCheck, Briefcase, GraduationCap, 
  PartyPopper, ChevronRight, ExternalLink, RefreshCw, Star, Compass,
  MessageCircle, X, ChevronUp, CheckCircle2
} from "lucide-react";

export const Route = createFileRoute("/clubs")({
  head: () => ({
    meta: [
      { title: "Clubs & Extracurriculars · Campus Compass" },
      { name: "description", content: "Discover your community, build friendships, and make your campus journey unforgettable." },
    ],
  }),
  component: ClubsPage,
});

// Club Data
const CLUBS = [
  { id: "chakravyuha", name: "Chakravyuha", category: "Hackathons & Problem Solving", ig: "@chakravyuha_avv", desc: "Focuses on: Competitive Programming, Problem Solving, Hackathons, Coding Challenges, Technical Events. Perfect for students interested in programming competitions and innovation.", logo: "/images/Chakravyuha.png" },
  { id: "robotics", name: "Robotics Club AVV", category: "Robotics & Hardware", ig: "@roboticsclub.avv", desc: "Focuses on: Robotics, Electronics, Embedded Systems, Hardware Projects, IoT. Perfect for students interested in building and experimenting.", logo: "/images/Robotics.png" },
  { id: "avinya", name: "Avinya", category: "Leadership & Student Development", ig: "@avinya_av", desc: "Focuses on: Leadership, Event Management, Public Speaking, Team Building. Helps students become future campus leaders.", logo: "/images/Avinya.png" },
  { id: "prachurya", name: "Prachurya", category: "Technology Community", ig: "@prachurya_avv", desc: "Focuses on: Programming, Cybersecurity, Development, Workshops. One of the major technical communities on campus.", logo: "/images/Prachurya.png" },
  { id: "drsya", name: "Drsya", category: "Photography & Media", ig: "@drsya_av", desc: "Focuses on: Photography, Videography, Editing, Creative Content Creation. Ideal for creative students.", logo: "/images/Drsya.png" },
  { id: "relu", name: "ReLU", category: "Artificial Intelligence", ig: "@relu_avv", desc: "Focuses on: AI, Machine Learning, Logic, Data Science. Great for students interested in future technologies.", logo: "/images/ReLU.png" },
  { id: "nrityasparsh", name: "Nritya Sparsh", category: "Dance", ig: "@nrityasparsh_av", desc: "Focuses on: Dance, Choreography, Cultural Events, Stage Performances. Perfect for passionate dancers.", logo: "/images/Nritya Sparsh.png" },
  { id: "avisruta", name: "Avisruta Sports Club", category: "Sports", ig: "@avisruta_avv", desc: "Focuses on: Football, Cricket, Volleyball, Badminton, Athletics. Ideal for sports enthusiasts.", logo: "/images/Avisruta.png" },
  { id: "saptaswara", name: "Saptaswara", category: "Music", ig: "@saptaswara_av", desc: "Focuses on: Singing, Musical Instruments, Performances. Perfect for music lovers.", logo: "/images/Saptaswara.png" },
  { id: "advika", name: "Advika", category: "Arts & Creativity", ig: "@advika_avv", desc: "Focuses on: Art, Creativity, Design, Cultural Activities. For students who enjoy creativity and design.", logo: "/images/Advika.png" },
];

const QUIZ_QUESTIONS = [
  {
    q: "What's your ideal weekend?",
    options: [
      { text: "Building a new project/app", scores: { prachurya: 2, chakravyuha: 2, relu: 1 } },
      { text: "Attending a cultural fest", scores: { nrityasparsh: 2, saptaswara: 2, advika: 1 } },
      { text: "Playing outdoor games", scores: { avisruta: 3 } },
      { text: "Taking photos around the city", scores: { drsya: 3, advika: 1 } },
    ]
  },
  {
    q: "How do you prefer to express yourself?",
    options: [
      { text: "Through logical code and algorithms", scores: { chakravyuha: 2, relu: 2, prachurya: 1 } },
      { text: "Through physical movement or rhythm", scores: { nrityasparsh: 3, saptaswara: 1 } },
      { text: "Through visuals, lenses, or art", scores: { drsya: 2, advika: 2 } },
      { text: "Through hardware and machines", scores: { robotics: 3 } },
    ]
  },
  {
    q: "What role do you usually take in a team?",
    options: [
      { text: "The Organizer / Leader", scores: { avinya: 3 } },
      { text: "The Problem Solver / Developer", scores: { chakravyuha: 2, prachurya: 2 } },
      { text: "The Creative Designer", scores: { advika: 2, drsya: 1 } },
      { text: "The Energetic Motivator", scores: { avisruta: 2, nrityasparsh: 1 } },
    ]
  },
  {
    q: "Which tech/tool excites you most?",
    options: [
      { text: "Machine Learning models", scores: { relu: 3 } },
      { text: "Microcontrollers & Sensors", scores: { robotics: 3 } },
      { text: "Cameras & Editing software", scores: { drsya: 3, advika: 1 } },
      { text: "None, I prefer instruments/sports", scores: { saptaswara: 2, avisruta: 2 } },
    ]
  },
  {
    q: "What's your ultimate goal in a club?",
    options: [
      { text: "Win major hackathons", scores: { chakravyuha: 3, prachurya: 1 } },
      { text: "Perform on big stages", scores: { nrityasparsh: 2, saptaswara: 2 } },
      { text: "Improve my speaking & leadership", scores: { avinya: 3 } },
      { text: "Build physical functional prototypes", scores: { robotics: 3 } },
    ]
  },
  {
    q: "Pick an environment you thrive in:",
    options: [
      { text: "A quiet room with a keyboard", scores: { prachurya: 2, relu: 2 } },
      { text: "A loud, echoing sports court", scores: { avisruta: 3 } },
      { text: "A messy art studio or editing room", scores: { advika: 2, drsya: 2 } },
      { text: "A lively stage or jam room", scores: { saptaswara: 2, nrityasparsh: 2 } },
    ]
  }
];

function ClubChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [quizResults, setQuizResults] = useState<typeof CLUBS | null>(null);
  const [showPulse, setShowPulse] = useState(true);

  // Stop pulsing when user opens the widget
  useEffect(() => {
    if (isOpen) setShowPulse(false);
  }, [isOpen]);

  const handleAnswer = (optionScores: Record<string, number>) => {
    const newScores = { ...scores };
    for (const [id, score] of Object.entries(optionScores)) {
      newScores[id] = (newScores[id] || 0) + score;
    }
    setScores(newScores);

    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setQuizStep(prev => prev + 1);
    } else {
      // Calculate top 2 winners
      const sortedClubs = [...CLUBS].sort((a, b) => {
        const scoreA = newScores[a.id] || 0;
        const scoreB = newScores[b.id] || 0;
        return scoreB - scoreA;
      });
      setQuizResults([sortedClubs[0], sortedClubs[1]]);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setScores({});
    setQuizResults(null);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button 
          onClick={() => setIsOpen(true)}
          className={`flex items-center gap-3 rounded-full bg-gradient-to-r from-primary to-primary/80 px-5 py-4 text-primary-foreground shadow-elegant transition-all hover:scale-105 hover:shadow-lg ${showPulse ? 'animate-pulse' : ''}`}
        >
          <MessageCircle className="h-6 w-6" />
          <span className="font-bold pr-1 hidden sm:inline">Find Your Club Match</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[350px] sm:w-[400px] flex flex-col rounded-3xl border border-border bg-background shadow-2xl overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary/90 p-4 text-primary-foreground flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5" />
          <h3 className="font-bold">Club Finder</h3>
        </div>
        <button onClick={() => setIsOpen(false)} className="rounded-full p-1 hover:bg-white/20 transition-colors">
          <ChevronDownIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Body */}
      <div className="p-5 max-h-[500px] overflow-y-auto">
        {!quizResults ? (
          <div className="animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between text-xs font-bold text-muted-foreground mb-3">
              <span>Question {quizStep + 1} of {QUIZ_QUESTIONS.length}</span>
              <div className="flex gap-1">
                {QUIZ_QUESTIONS.map((_, i) => (
                  <div key={i} className={`h-1.5 w-4 rounded-full transition-colors ${i <= quizStep ? 'bg-primary' : 'bg-muted'}`} />
                ))}
              </div>
            </div>
            
            <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 mb-4">
              <p className="text-base font-bold text-foreground">{QUIZ_QUESTIONS[quizStep].q}</p>
            </div>

            <div className="flex flex-col gap-2">
              {QUIZ_QUESTIONS[quizStep].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(opt.scores)}
                  className="p-3 text-left text-sm font-semibold text-foreground rounded-xl border border-border bg-card hover:border-primary hover:bg-primary/5 transition-colors shadow-sm hover:shadow-soft"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="animate-in slide-in-from-right-4 duration-500">
            <div className="text-center mb-5">
              <PartyPopper className="h-10 w-10 text-gold mx-auto mb-2 animate-bounce" />
              <h4 className="text-lg font-black text-foreground">Your Top Matches!</h4>
              <p className="text-xs text-muted-foreground">Based on your unique personality.</p>
            </div>

            <div className="space-y-4">
              {quizResults.map((club, idx) => (
                <div key={club.id} className="relative rounded-2xl border-2 border-primary/20 bg-primary/5 p-4 shadow-soft overflow-hidden group">
                  <div className="absolute top-2 right-2 flex items-center justify-center w-6 h-6 rounded-full bg-gold text-gold-foreground text-xs font-bold shadow-sm">
                    #{idx + 1}
                  </div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-12 w-12 rounded-full overflow-hidden border border-primary/20 bg-white shrink-0">
                      <img src={club.logo} alt={club.name} className="h-full w-full object-contain p-1" />
                    </div>
                    <div>
                      <h5 className="font-bold text-sm text-foreground leading-tight">{club.name}</h5>
                      <span className="text-[10px] font-semibold text-primary uppercase tracking-wider">{club.category}</span>
                    </div>
                  </div>
                  <a 
                    href={`https://instagram.com/${club.ig.substring(1)}`}
                    target="_blank" rel="noreferrer"
                    className="mt-3 flex w-full items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 py-2 text-xs font-bold text-white transition-transform hover:scale-105"
                  >
                    Follow {club.ig} <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              ))}
            </div>

            <button onClick={resetQuiz} className="mt-5 flex w-full items-center justify-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors">
              <RefreshCw className="h-4 w-4" /> Retake Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Simple helper icon
function ChevronDownIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6"/>
    </svg>
  )
}

function ClubsPage() {
  return (
    <PageShell>
      {/* Floating Chatbot Widget */}
      <ClubChatbot />

      {/* SECTION 1: HERO AREA */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8 mt-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-sm font-semibold text-gold mb-6 shadow-sm">
              <Compass className="h-4 w-4" /> Find Your Tribe
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground lg:text-7xl drop-shadow-sm mb-6">
              Clubs & <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-primary">Extracurriculars</span>
            </h1>
            <p className="text-lg text-muted-foreground font-medium max-w-xl">
              "Discover your community, build friendships, develop skills, and make your campus journey unforgettable."
            </p>
          </div>
          <div className="relative">
            {/* Animated Floating Icons */}
            <div className="absolute inset-0 z-10 pointer-events-none text-2xl sm:text-3xl">
              <span className="absolute top-[10%] left-[10%] animate-bounce" style={{ animationDuration: '3s' }}>💻</span>
              <span className="absolute top-[20%] right-[10%] animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>🤖</span>
              <span className="absolute bottom-[20%] left-[20%] animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}>🎭</span>
              <span className="absolute top-[50%] right-[20%] animate-bounce" style={{ animationDuration: '4.5s' }}>🎵</span>
              <span className="absolute bottom-[10%] right-[30%] animate-bounce" style={{ animationDuration: '3.2s', animationDelay: '1.5s' }}>📸</span>
            </div>
            <img src="/images/clubs_hero.png" alt="Clubs Hero" className="w-full h-auto rounded-3xl shadow-elegant object-cover" />
          </div>
        </div>
      </section>

      {/* SECTION 2: WHY CLUBS MATTER */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8 mt-4">
        <h2 className="text-3xl font-display font-bold text-foreground text-center mb-12">Why Should Every Fresher Join a Club?</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Users, title: "Build Friendships", desc: "Meet students from different branches and years." },
            { icon: Presentation, title: "Improve Communication", desc: "Develop speaking, teamwork, and networking skills." },
            { icon: ShieldCheck, title: "Gain Leadership Experience", desc: "Become coordinators, organizers, and future club leaders." },
            { icon: Briefcase, title: "Improve Placement Profile", desc: "Clubs help build practical experience beyond academics." },
            { icon: GraduationCap, title: "Learn New Skills", desc: "Explore technology, management, arts, media, sports, and more." },
            { icon: PartyPopper, title: "Create Lifelong Memories", desc: "Events, competitions, trips, workshops, and friendships." },
          ].map((item, i) => (
            <div key={i} className="hover-lift rounded-3xl border border-border bg-card p-8 shadow-soft group">
              <div className="mb-4 inline-grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold font-display text-foreground">{item.title}</h3>
              <p className="mt-2 text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: CLUB DIRECTORY */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8 bg-muted/30 rounded-[3rem] shadow-inner">
        <h2 className="text-3xl font-display font-bold text-foreground text-center mb-4">Club Directory</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">Explore the diverse technical, cultural, and sports communities active on campus.</p>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CLUBS.map((club) => (
            <div key={club.id} className="hover-lift flex flex-col rounded-3xl border border-border bg-card p-6 shadow-soft group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                <Star className="w-32 h-32 text-primary" />
              </div>
              <div className="flex items-center gap-4 mb-4 relative z-10">
                {/* Replaced sprite with individual image loaded perfectly contained */}
                <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-primary/10 bg-white shrink-0 flex items-center justify-center p-1 shadow-sm">
                  <img src={club.logo} alt={club.name} className="h-full w-full object-contain" />
                </div>
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold mb-1">
                    {club.category}
                  </span>
                  <h3 className="text-xl font-bold font-display text-foreground leading-tight">{club.name}</h3>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed flex-grow relative z-10 mb-4">
                {club.desc}
              </p>
              
              {/* Fixed Follow Button logic to be a clickable <a> tag linking to the IG profile */}
              <a 
                href={`https://instagram.com/${club.ig.substring(1)}`}
                target="_blank" rel="noreferrer"
                className="w-full rounded-xl bg-muted py-3 text-sm font-bold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground flex items-center justify-center gap-2 relative z-10"
              >
                Follow {club.ig} <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: HOW TO JOIN */}
      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <h2 className="text-3xl font-display font-bold text-foreground text-center mb-12">How Can I Join a Club?</h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 mb-10">
            {[
              "Contact a senior member already in the club.",
              "Contact the club coordinator.",
              "Meet the club president.",
              "Visit the Student Affairs Office.",
              "Attend recruitment drives and orientation events."
            ].map((opt, i) => (
              <div key={i} className="hover-lift rounded-2xl bg-card border border-border p-5 text-center shadow-soft flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                </div>
                <p className="text-sm font-medium text-foreground">{opt}</p>
              </div>
            ))}
          </div>
          
          <div className="rounded-2xl bg-primary/10 border-2 border-primary/20 p-6 text-center flex items-center justify-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
            <p className="text-lg font-semibold text-primary">
              Most clubs welcome enthusiastic beginners. Prior experience is usually not required.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: FOLLOW OUR CLUBS */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8 border-t border-border mt-10">
        <h2 className="text-2xl font-display font-bold text-foreground text-center mb-8">Follow Our Clubs on Instagram</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {CLUBS.map(club => (
            <a 
              key={club.id}
              href={`https://instagram.com/${club.ig.substring(1)}`}
              target="_blank" rel="noreferrer"
              className="hover-scale px-4 py-3 rounded-full bg-card border border-border shadow-sm text-sm font-bold text-foreground transition-all hover:border-transparent hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white hover:shadow-elegant flex items-center justify-center gap-1"
            >
              {club.ig}
            </a>
          ))}
        </div>
      </section>

    </PageShell>
  );
}
