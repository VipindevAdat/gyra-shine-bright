import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, MapPin, Sparkles, Users } from "lucide-react";

const Events = () => (
  <>
    <Navbar />
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-muted py-16 lg:py-24">
        <div className="container text-center max-w-3xl">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            GYRA Events
          </span>
          <h1 className="text-4xl lg:text-5xl font-heading font-extrabold text-foreground mt-3 mb-5">
            Seminars, Workshops &amp; Research Gatherings
          </h1>
          <p className="text-muted-foreground leading-relaxed text-lg">
            Interactive sessions where school students meet eminent scientists, explore research
            methodology, and turn everyday observations into real investigations.
          </p>
        </div>
      </section>

      {/* Event Series */}
      <section className="py-16 lg:py-20">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-heading font-extrabold text-foreground mb-8">
            Event Series
          </h2>

          <div className="bg-card rounded-2xl shadow-elevated border border-border p-8 lg:p-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-lg bg-teal-light flex items-center justify-center">
                <Sparkles className="text-primary" size={20} />
              </div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                Featured Series
              </span>
            </div>

            <h3 className="text-2xl lg:text-3xl font-heading font-extrabold text-foreground mb-3">
              GYRA Ignite Series
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              GYRA Ignite introduces young students to the fundamentals of scientific research
              methodology. Guided by eminent international scientists and academicians, participants
              learn how real-world observations lead to research questions and actionable solutions
              for society.
            </p>

            {/* Next event highlight */}
            <div className="bg-muted rounded-xl p-5 mb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                First Event
              </p>
              <p className="font-heading font-bold text-lg text-foreground mb-2">
                Today&apos;s Students, Tomorrow&apos;s Researchers
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar size={15} className="text-primary" /> Saturday, December 19, 2026
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={15} className="text-primary" /> &ldquo;Sopaanam&rdquo;, Cherpu, Thrissur, Kerala
                </span>
                <span className="flex items-center gap-1.5">
                  <Users size={15} className="text-primary" /> Classes 4–12
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button asChild className="bg-gradient-hero hover:opacity-90">
                <Link to="/events/ignite">
                  Explore Ignite Series <ArrowRight size={16} className="ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/events/ignite/thrissur-2026">
                  View First Event Details
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default Events;