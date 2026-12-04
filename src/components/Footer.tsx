import { Link } from "react-router-dom";
import { Mail, MapPin, Globe, Award } from "lucide-react";
import gyraLogo from "@/assets/gyra_logo.webp";

const Footer = () => (
  <footer className="bg-navy text-primary-foreground">
    <div className="container py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-1">
          <img
            src={gyraLogo}
            alt="GYRA — Global Young Researchers' Academy logo"
            className="h-14 w-auto mb-4 bg-primary-foreground rounded-md p-2"
          />

          <p className="text-sm text-primary-foreground/70 leading-relaxed">
            Global Young Researchers' Academy — empowering the next generation to think like scientists.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading font-bold mb-4 text-sm uppercase tracking-wider text-primary-foreground/50">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              { label: "Home", path: "/" },
              { label: "Programs", path: "/programs" },
              { label: "Why GYRA", path: "/why-gyra" },
              { label: "About Us", path: "/about" },
              { label: "Events", path: "/events" },
              { label: "Donate", path: "/donate" },
              { label: "Contact", path: "/contact" },
            ].map((l) => (
              <li key={l.path}>
                <Link to={l.path} className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Programs */}
        <div>
          <h4 className="font-heading font-bold mb-4 text-sm uppercase tracking-wider text-primary-foreground/50">Programs</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/programs" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                Middle School
              </Link>
            </li>
            <li>
              <Link to="/programs" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                High School
              </Link>
            </li>
            <li>
              <a href="https://www.ircc.world/" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                IRCC Conference
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading font-bold mb-4 text-sm uppercase tracking-wider text-primary-foreground/50">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2 text-primary-foreground/70">
              <Mail size={16} className="mt-0.5 shrink-0" />
              <span>gyraglobal@gmail.com</span>
            </li>
            <li className="flex items-start gap-2 text-primary-foreground/70">
              <Globe size={16} className="mt-0.5 shrink-0" />
              <span>thinkgyra.org</span>
            </li>
            <li className="flex items-start gap-2 text-primary-foreground/70">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              <span>14138 NW Gargany St, Portland, OR 97229, US</span>
            </li>
            <li className="flex items-start gap-2 text-primary-foreground/70">
              <Award size={16} className="mt-0.5 shrink-0" />
              <span>Charity ID: 201561396</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-xs text-primary-foreground/40 space-y-1">
        <p>thinkgyra.org is the official website of Global Young Researchers' Academy (GYRA), a registered nonprofit organization.</p>
        <p>© {new Date().getFullYear()} GYRA — Global Young Researchers' Academy. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
