import { Link } from "@tanstack/react-router";
import { Compass, Heart } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-display text-lg font-bold text-primary">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-hero-gradient text-primary-foreground">
              <Compass className="h-5 w-5" />
            </span>
            Campus Compass 2026
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            The ultimate fresher guide for Amrita Vishwa Vidyapeetham, Amaravati. Built by seniors,
            for the class of 2026.
          </p>
          <a
            href="/pdfs/Campus_Compass_Fresher_Guide.pdf"
            download
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5 hover:shadow-elegant hover-scale"
          >
            📄 Download Fresher Guide
          </a>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground">Academics</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/academics" className="hover:text-primary">Branches</Link></li>
            <li><Link to="/exams" className="hover:text-primary">Exam Pattern</Link></li>
            <li><Link to="/cgpa" className="hover:text-primary">CGPA Guide</Link></li>
            <li><Link to="/attendance" className="hover:text-primary">Attendance Rules</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground">Campus</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/campus" className="hover:text-primary">Campus Explorer</Link></li>
            <li><Link to="/hostel" className="hover:text-primary">Hostel Life</Link></li>
            <li><Link to="/transport" className="hover:text-primary">Transport Routes</Link></li>
            <li><Link to="/clubs" className="hover:text-primary">Clubs</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground">Survival</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/survival" className="hover:text-primary">First Week Guide</Link></li>
            <li><Link to="/resources" className="hover:text-primary">Tools & Resources</Link></li>
            <li><Link to="/faq" className="hover:text-primary">FAQ</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground lg:flex-row lg:px-8">
          <p>© 2026 Campus Compass · An unofficial fresher guide.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="h-3 w-3 fill-primary text-primary" /> by seniors at Amrita Amaravati
          </p>
        </div>
      </div>
    </footer>
  );
}
