import { Link } from "react-router-dom";
import { Wrench } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-card">
    <div className="container py-12">
      <div className="grid gap-8 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
              <Wrench className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">ServiBook</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Your trusted platform for booking local services. Quality professionals, just a click away.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {["Home", "Services", "Contact"].map((l) => (
              <Link key={l} to={l === "Home" ? "/" : `/${l.toLowerCase()}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {l}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Services</h4>
          <div className="flex flex-col gap-2">
            {["Electrician", "Plumber", "Cleaning", "AC Repair"].map((s) => (
              <span key={s} className="text-sm text-muted-foreground">{s}</span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Contact</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <span>hello@servibook.com</span>
            <span>+1 (555) 123-4567</span>
            <span>123 Service Lane, Tech City</span>
          </div>
        </div>
      </div>
      <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} ServiBook. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
