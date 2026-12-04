import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import brochureAsset from "@/assets/gyra-ignite-thrissur-2026-brochure.pdf.asset.json";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  ExternalLink,
  FileDown,
  Mail,
  Phone,
  User,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const REGISTRATION_URL = "https://forms.gle/czZYHs2W1nPUtcFw8";
const BROCHURE_URL = "https://drive.google.com/file/d/1DNpkNGwbNskRLsXYmluf4ZfVZEeiVkkX/view?usp=drive_link";

const schedule = [
  { time: "8:00 AM – 9:00 AM", title: "Check-in", detail: "" },
  {
    time: "9:00 AM – 9:30 AM",
    title: "Welcome & Inaugural Address",
    detail: "Welcome: Mr. Rajeev Menon · Inaugural Address: Dr. Ramachandran Thekkedath, PhD",
  },
  {
    time: "9:30 AM – 10:30 AM",
    title: "Scientific Session I — Dr. Usha Thekkedath, MD",
    detail: "From Womb to Space: Sky is not the limit for Medical Research",
  },
  { time: "10:30 AM – 11:00 AM", title: "Break", detail: "" },
  {
    time: "11:00 AM – 12:00 PM",
    title: "Scientific Session II — Prof. Dr. Chirakkal V. Krishnan, PhD",
    detail: "Inspiring future generations: insights from 60+ years of scientific research & teaching in USA and India",
  },
  { time: "12:00 PM – 1:00 PM", title: "Lunch & Networking", detail: "" },
  {
    time: "1:00 PM – 3:00 PM",
    title: "Research Workshop — led by Dr. Finosh G. Thankam, PhD",
    detail: "Team problem selection, mentor pairing (8–10 students per group), drafting the Student Research Canvas",
  },
  {
    time: "3:00 PM – 3:30 PM",
    title: "Break",
    detail: "Team finalization of poster / presentation",
  },
  {
    time: "3:30 PM – 4:15 PM",
    title: "Student Presentations",
    detail: "3–5 minutes per team",
  },
  {
    time: "4:15 PM – 5:00 PM",
    title: "Feedback & Reflection",
    detail: "Expert evaluation, review & advice",
  },
  {
    time: "5:00 PM – 5:30 PM",
    title: "Valedictory & Certificates Distribution",
    detail: "",
  },
];

const speakers = [
  {
    name: "Dr. Ramachandran Thekkedath, PhD",
    roles: [
      "Former Vice Chancellor, Cochin University of Science and Technology",
      "Founder & Advisor, Kerala Medical Technology Consortium (KMTC), Kerala, India",
      "Chair, GYRA – International Research Conference for Children (IRCC 27)",
    ],
    highlights: [
      "Visionary academic leader, distinguished scientist, medical technology pioneer, entrepreneur, and advisor to government and industry.",
      "PhD in Laser Technology, with a career marked by world-first innovations in medical technology.",
      "Led the National Medical Laser Program of India and represented India in scientific collaborations with Russia and China.",
      "Developer of one of the world's first laser angioplasty systems (Sree Chitra Institute, India), the first FDA-approved whole blood point-of-care Platelet Function Analyzer (Salt Lake City, USA), and a key participant in the Utah Artificial Heart Program (USA).",
      "Founder of India's first university-based incubation center, industrial park, and student entrepreneurship program.",
    ],
  },
  {
    name: "Dr. Usha R. Thekkedath, MD",
    roles: [
      "Program Director, Surgical Innovations, UC San Francisco, CA, USA",
      "Director, UCSF-Stanford Pediatric Device Consortium, CA, USA",
      "Mentor, UC Berkeley-UCSF Master of Translational Medicine program, CA, USA",
      "Co-founder, Kerala Medical Technology Consortium (KMTC), Kerala, India",
      "Co-Chair & International Outreach Coordinator, GYRA – International Research Conference for Children (IRCC 27)",
    ],
    highlights: [
      "Physician-scientist, innovator, entrepreneur, and global health technology leader with 30 years of experience spanning medical device industries and leading academic centers, including the Utah Artificial Heart Institute, Houston Methodist Research Institute, and the University of California.",
      "Medical researcher with grants from NIH, NASA, JDRF, FDA, and others.",
      "Expertise in medical device development \"from idea to market\" across several clinical specialties (cardiovascular, regenerative, nanomedical, and pediatric).",
      "Innovator of the Nanogland nanoencapsulation system for stem cell therapy in diabetes.",
      "Space research experience with NASA-CASIS-SpaceX collaborative projects.",
      "Organizer of multiple enrichment programs for school students (chess, robotics, math clubs and tournaments).",
      "Introduced Malayalam as a \"world language\" (for independent study) in the International Baccalaureate school curriculum.",
    ],
  },
  {
    name: "Prof. Dr. Chirakkal V. Krishnan",
    roles: [
      "Former Professor & Director, Chemical Education Resource Centre, Stony Brook University, NY, USA",
      "Founder & Managing Trustee, Sopaanam and Sreelakam Education Centre, Cherpu, Thrissur, India",
      "Chief Advisor, Vigyan Sagar Science and Technology Park, Thrissur",
    ],
    highlights: [
      "Distinguished career spanning more than 60 years as scientist, science educator, and philanthropist.",
      "First Indian recipient of 4 US National Teaching Awards, including the Presidential Award from President Ronald Reagan (1984).",
      "Winner of Walt Disney's American Teacher Award (1992) and the American Chemical Society's Nichols Award for High School Teaching (1984).",
      "Author of 70+ research papers at BARC, Stony Brook University, Brookhaven National Laboratory, and Garnett McKeen Laboratory.",
    ],
  },
  {
    name: "Dr. Finosh G. Thankam, PhD",
    roles: [
      "Associate Professor, Western University of Health Sciences, CA",
      "Visiting Scientist, UCLA",
      "Founder President, GYRA",
    ],
    highlights: [
      "Translational biomedical scientist and tissue engineer specializing in regenerative cardiology, stem cell biology, and biomaterials.",
      "Grant reviewer for the National Institute of Health and the American Heart Association; journal reviewer for Nature Communications and others; Editor, Molecular and Cellular Biochemistry and Frontiers in Cell and Developmental Biology.",
      "Principal Investigator, American Heart Association (AHA) Rapid Impact Research Award (2026).",
      "105+ peer-reviewed international journal articles.",
    ],
  },
];

const IgniteEventThrissur = () => (
  <>
    <Navbar />
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-muted py-14 lg:py-20">
        <div className="container max-w-4xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6">
            <Link to="/events" className="hover:text-primary transition-colors">Events</Link>
            <ChevronRight size={14} />
            <Link to="/events/ignite" className="hover:text-primary transition-colors">Ignite Series</Link>
            <ChevronRight size={14} />
            <span className="text-foreground font-medium">Thrissur 2026</span>
          </nav>

          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            GYRA Ignite Series
          </span>
          <h1 className="text-4xl lg:text-5xl font-heading font-extrabold text-foreground mt-2 mb-3">
            Today&apos;s Students, Tomorrow&apos;s Researchers
          </h1>
          <p className="text-xl font-heading font-semibold text-primary mb-5">
            One-Day Interactive Science Seminar &amp; Methodology Workshop
          </p>
          <p className="text-muted-foreground leading-relaxed text-lg mb-8">
            Guided by eminent international scientists and academicians, young participants learn how
            real-world observations lead to research questions and actionable solutions for society.
          </p>

          {/* Key event details */}
          <div className="bg-navy text-primary-foreground rounded-2xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
            <div className="flex items-start gap-3">
              <Calendar className="text-teal-light shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-xs uppercase tracking-wider text-primary-foreground/60">Date</p>
                <p className="font-semibold">Saturday, December 19, 2026</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="text-teal-light shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-xs uppercase tracking-wider text-primary-foreground/60">Time</p>
                <p className="font-semibold">9:00 AM – 5:30 PM <span className="font-normal text-primary-foreground/80">(check-in from 8:00 AM)</span></p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="text-teal-light shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-xs uppercase tracking-wider text-primary-foreground/60">Venue</p>
                <p className="font-semibold">&ldquo;Sopaanam&rdquo;, Cherpu, Thrissur, Kerala</p>
                <a
                  href="https://maps.app.goo.gl/3ZuHvDZVz5hCy3g36"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-teal-light underline-offset-4 hover:underline"
                >
                  View on Google Maps <ExternalLink size={14} />
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Users className="text-teal-light shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-xs uppercase tracking-wider text-primary-foreground/60">For</p>
                <p className="font-semibold">School Students (Classes 4–12)</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="bg-gradient-hero hover:opacity-90">
              <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">
                Register Now <ExternalLink size={16} className="ml-2" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={BROCHURE_URL} target="_blank" rel="noopener noreferrer">
                Download Brochure (PDF) <ExternalLink size={16} className="ml-2" />
              </a>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mt-5">
            <strong className="text-foreground">Registration deadline: December 10, 2026</strong> · Registration fee: <strong className="text-foreground">Rs. 500 /-</strong> · Seats are limited! Limited spots are also available for teachers, parents and general public.
          </p>
        </div>
      </section>

      {/* About GYRA Ignite */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-heading font-extrabold text-foreground mb-4">
            About GYRA Ignite
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            GYRA Ignite introduces young students to the fundamentals of scientific research methodology.
            Participants learn how real-world observations lead to research questions and actionable
            solutions for society.
          </p>
          <div className="flex items-center gap-3 bg-teal-light/50 border border-primary/20 rounded-xl p-4 text-sm text-foreground">
            <Sparkles className="text-primary shrink-0" size={18} />
            <span><strong>Primary objective:</strong> Cultivate scientific temper &amp; hands-on problem solving.</span>
          </div>
        </div>
      </section>

      {/* Program Schedule */}
      <section className="py-16 bg-muted">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-heading font-extrabold text-foreground mb-8">
            Program Schedule
          </h2>
          <div className="bg-card rounded-2xl shadow-card border border-border divide-y divide-border overflow-hidden">
            {schedule.map((item) => (
              <div key={item.time} className="p-5 sm:px-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-start">
                <div className="sm:col-span-4 text-sm font-semibold text-primary whitespace-nowrap">
                  {item.time}
                </div>
                <div className="sm:col-span-8">
                  <p className="font-heading font-bold text-foreground">{item.title}</p>
                  {item.detail && (
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{item.detail}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentors & Speakers */}
      <section className="py-16 lg:py-20">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-heading font-extrabold text-foreground mb-8">
            Meet Our Eminent Mentors &amp; Speakers
          </h2>
          <div className="space-y-6">
            {speakers.map((speaker) => (
              <div key={speaker.name} className="bg-card rounded-2xl shadow-card border border-border p-6 sm:p-8">
                <h3 className="text-xl font-heading font-extrabold text-foreground mb-2">
                  {speaker.name}
                </h3>
                <div className="space-y-0.5 mb-4">
                  {speaker.roles.map((role) => (
                    <p key={role} className="text-sm font-medium text-primary">{role}</p>
                  ))}
                </div>
                <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground leading-relaxed">
                  {speaker.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration & Contact */}
      <section className="py-16 bg-muted">
        <div className="container max-w-4xl">
          <div className="bg-card rounded-2xl shadow-elevated p-8 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-heading font-extrabold text-foreground mb-3">
                Register Today
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Seats are limited! Register by <strong className="text-foreground">December 10, 2026</strong> to save your spot.
                Registration fee: <strong className="text-foreground">Rs. 500 /-</strong>.
              </p>
              <Button asChild className="bg-gradient-hero hover:opacity-90">
                <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">
                  Open Registration Form <ExternalLink size={16} className="ml-2" />
                </a>
              </Button>
            </div>

            <div className="border-t md:border-t-0 md:border-l border-border pt-6 md:pt-0 md:pl-8 space-y-3 text-sm">
              <p className="font-heading font-bold text-foreground">Event Contact</p>
              <p className="flex items-center gap-2 text-muted-foreground">
                <User size={16} className="text-primary shrink-0" />
                <span>Renjitha CS (Secretary, GYRA India)</span>
              </p>
              <p className="flex items-center gap-2 text-muted-foreground">
                <Phone size={16} className="text-primary shrink-0" />
                <a href="tel:+919497084024" className="hover:text-primary transition-colors">+91 94970 84024</a>
              </p>
              <p className="flex items-center gap-2 text-muted-foreground">
                <Mail size={16} className="text-primary shrink-0" />
                <a href="mailto:secretary.india@thinkgyra.org" className="hover:text-primary transition-colors">
                  secretary.india@thinkgyra.org
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="py-14 bg-navy text-primary-foreground">
        <div className="container text-center max-w-2xl">
          <h2 className="text-2xl lg:text-3xl font-heading font-extrabold">
            Ignite curiosity today. Build tomorrow&apos;s researchers.
          </h2>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default IgniteEventThrissur;
