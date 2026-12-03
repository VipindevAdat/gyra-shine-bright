import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import donateQr from "@/assets/donate-qr.png.asset.json";
import donateQRImg from "@/assets/donate-qr.png";
import {
  Accessibility,
  GraduationCap,
  Heart,
  Mic,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const PAYPAL_BUTTON_ID = "DE2MCD4T3P2D8";
const PAYPAL_FORM_ACTION = `https://www.paypal.com/ncp/payment/${PAYPAL_BUTTON_ID}`;

// Official PayPal button styles, provided by PayPal for this donation button.
const paypalButtonCss = `
.pp-${PAYPAL_BUTTON_ID}{text-align:center;border:none;border-radius:0.25rem;min-width:11.625rem;padding:0 2rem;height:2.625rem;font-weight:bold;background-color:#FFD140;color:#000000;font-family:"Helvetica Neue",Arial,sans-serif;font-size:1rem;line-height:1.25rem;cursor:pointer;}
`;

const stats = [
  { value: "2,000+", label: "Students" },
  { value: "100+", label: "Volunteer scientists" },
  { value: "100+", label: "Partner schools" },
  { value: "5+", label: "Countries" },
];

const impacts = [
  {
    icon: GraduationCap,
    title: "Mentor more students",
    text: "Mentor more middle and high school students in research.",
  },
  {
    icon: Mic,
    title: "Give students a stage",
    text: "Showcase young researchers' work at IRCC.",
  },
  {
    icon: Accessibility,
    title: "Include every child",
    text: "Include children with disabilities through an accessible research platform.",
  },
];

const Donate = () => (
  <>
    <Navbar />
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-muted py-16 lg:py-24">
        <div className="container text-center max-w-3xl">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Support GYRA
          </span>
          <h1 className="text-4xl lg:text-5xl font-heading font-extrabold text-foreground mt-3 mb-5">
            Spark a Young Researcher's Journey
          </h1>
          <p className="text-muted-foreground leading-relaxed text-lg">
            Every child asks questions. At GYRA, we help students learn how to
            investigate them.
          </p>
        </div>
      </section>

      {/* Story + reach */}
      <section className="py-16 lg:py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-3">
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Our community
              </span>
              <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-foreground mt-3 mb-5">
                Where your support goes
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Since our beginning, our community has grown to more than 2,000
                students, 100+ volunteer scientists and 100+ partner schools
                in more than 5 countries. Through our Laureate and Fellow programs,
                students learn to ask meaningful questions, study evidence and
                share their findings. Our International Research Conference for
                Children (IRCC) gives them a stage to present their work.
              </p>
            </div>

            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-card rounded-xl shadow-card p-6 text-center"
                >
                  <p className="text-3xl font-heading font-extrabold text-gradient">
                    {s.value}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="pb-16 lg:pb-20">
        <div className="container">
          <h2 className="text-2xl lg:text-3xl font-heading font-extrabold text-foreground text-center mb-3">
            Your donation helps us
          </h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-10">
            Every gift goes directly toward the work that puts young researchers
            in front of real mentors and real audiences.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {impacts.map((item) => (
              <div
                key={item.title}
                className="bg-card rounded-xl shadow-card p-8 border border-border"
              >
                <div className="w-12 h-12 rounded-lg bg-teal-light flex items-center justify-center mb-5">
                  <item.icon className="text-primary" size={22} />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donate */}
      <section className="py-16 lg:py-20 bg-muted">
        <div className="container max-w-4xl">
          <div className="bg-card rounded-2xl shadow-elevated p-8 lg:p-12">
            <div className="text-center mb-10">
              <div className="w-12 h-12 rounded-full bg-teal-light flex items-center justify-center mx-auto mb-4">
                <Heart className="text-primary" size={22} />
              </div>
              <h2 className="text-2xl lg:text-3xl font-heading font-extrabold text-foreground">
                Make a donation
              </h2>
              <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                Choose any amount. You'll be taken to PayPal to complete your
                gift securely.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
              {/* PayPal button */}
              <div className="flex flex-col items-center gap-3 md:justify-between">
                <p className="text-sm font-medium text-foreground">
                  Donate with PayPal
                </p>
                <style>{paypalButtonCss}</style>
                <form
                  action={PAYPAL_FORM_ACTION}
                  method="post"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-grid",
                    justifyItems: "center",
                    alignContent: "start",
                    gap: "0.5rem",
                  }}
                >
                  <input
                    className={`pp-${PAYPAL_BUTTON_ID}`}
                    type="submit"
                    value="Donate Now"
                  />
                  <img
                    src="https://www.paypalobjects.com/images/Debit_Credit_APM.svg"
                    alt="cards"
                  />
                  <section style={{ fontSize: "0.75rem" }}>
                    {" "}
                    Powered by{" "}
                    <img
                      src="https://www.paypalobjects.com/paypal-ui/logos/svg/paypal-wordmark-color.svg"
                      alt="paypal"
                      style={{ height: "0.875rem", verticalAlign: "middle" }}
                    />
                  </section>
                </form>
                <p className="text-xs text-muted-foreground text-center">
                  Choose any amount on the next page.
                </p>
              </div>
              
              {/* QR code */}
              <div className="flex flex-col items-center gap-3 md:justify-between">
                <p className="text-sm font-medium text-foreground">
                  Or scan to donate
                </p>
                <img
                  src={donateQRImg}
                  alt="QR code that opens the GYRA donation page on PayPal"
                  className="w-40 h-40 object-contain bg-card rounded-lg border border-border p-2"
                />
                <p className="text-xs text-muted-foreground text-center">
                  <span className="md:hidden">
                    Scan with another device, or use the button above.
                  </span>
                  <span className="hidden md:inline">
                    Scan with another device, or use the button on the left.
                  </span>
                </p>
              </div>

            </div>

            <div className="border-t border-border mt-10 pt-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-primary" />
                Secure payment processed by PayPal
              </span>
              <span className="hidden sm:inline">•</span>
              <span className="flex items-start sm:items-center gap-2">
                <Sparkles size={14} className="text-primary shrink-0 mt-0.5 sm:mt-0" />
                GYRA is a registered nonprofit — Charity ID 201561396
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="py-16 lg:py-20 bg-navy text-primary-foreground">
        <div className="container text-center max-w-2xl">
          <h2 className="text-2xl lg:text-3xl font-heading font-extrabold mb-3">
            Give today and help the next generation of researchers thrive.
          </h2>
          <p className="text-primary-foreground/70">
            Thank you for supporting GYRA.
          </p>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default Donate;
