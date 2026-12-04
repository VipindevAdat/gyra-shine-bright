import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, ChevronRight, Clock, MapPin, Sparkles, Users } from "lucide-react";

const IgniteSeries = () => (
  <>
    <Navbar />
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-muted py-14 lg:py-20">
        <div className="container max-w-4xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6">
            <Link to="/events" className="hover:text-primary transition-colors">Events</Link>
            <ChevronRight size={14} />
            <span className="text-foreground font-medium">Ignite Series</span>
          </nav>

          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            GYRA Ignite Series
          </span>
          <h1 className="text-4xl lg:text-5xl font-heading font-extrabold text-foreground mt-2 mb-5">
            Ignite Curiosity Today. Build Tomorrow&apos;s Researchers.
          </h1>
          <p className="text-muted-foreground leading-relaxed text-lg mb-6">
            GYRA Ignite introduces young students to the fundamentals of scientific research
            methodology. Participants learn how real-world observations lead to research questions
            and actionable solutions for society.
          </p>
          <div className="inline-flex items-center gap-2.5 bg-card border border-border rounded-xl px-4 py-3 text-sm text-foreground">
            <Sparkles className="text-primary shrink-0" size={18} />
            <span><strong>Primary objective:</strong> Cultivate scientific temper &amp; hands-on problem solving.</span>
          </div>
        </div>
      </section>

      {/* Upcoming Events in Series */}
      <section className="py-16 lg:py-20">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-heading font-extrabold text-foreground mb-8">
            Upcoming Events
          </h2>

          <div className="bg-card rounded-2xl shadow-elevated border border-border p-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Ignite Event #1 · Registration Open
            </span>
            <h3 className="text-2xl font-heading font-extrabold text-foreground mt-2 mb-1">
              Today&apos;s Students, Tomorrow&apos;s Researchers
            </h3>
            <p className="text-primary font-medium mb-4">
              One-Day Interactive Science Seminar &amp; Methodology Workshop
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted-foreground mb-6">
              <p className="flex items-center gap-2">
                <Calendar size={16} className="text-primary shrink-0" />
                <span>Saturday, December 19, 2026</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock size={16} className="text-primary shrink-0" />
                <span>9:00 AM – 5:30 PM (check-in from 8:00 AM)</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={16} className="text-primary shrink-0" />
                <span>&ldquo;Sopaanam&rdquo;, Cherpu, Thrissur, Kerala</span>
              </p>
              <p className="flex items-center gap-2">
                <Users size={16} className="text-primary shrink-0" />
                <span>School Students (Classes 4–12)</span>
              </p>
            </div>

            <p className="text-sm text-muted-foreground mb-6">
              Registration deadline: <strong className="text-foreground">December 10, 2026</strong> · Registration fee: <strong className="text-foreground">Rs. 500 /-</strong>
            </p>

            <Button asChild className="bg-gradient-hero hover:opacity-90">
              <Link to="/events/ignite/thrissur-2026">
                View Full Event &amp; Register <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default IgniteSeries;