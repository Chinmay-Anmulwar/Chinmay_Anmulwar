import { Download, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { resumeUrl } from "@/lib/paths";

export function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-inner">
        <div>
          <p className="eyebrow">
            <span />
            GET IN TOUCH
          </p>
          <h2>
            Let’s talk <span className="serif-accent">engineering.</span>
          </h2>
          <p>
            Have an engineering opportunity, a research idea,
            <br className="desktop-break" /> or an interesting problem? I’d love
            to hear about it.
          </p>
          <a className="button button-primary" href={`mailto:${profile.email}`}>
            <Mail size={18} />
            Get in touch
          </a>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        <div className="contact-art" aria-hidden="true">
          <div />
          <div />
          <div />
          <span>
            let’s
            <br />
            connect<span className="orange-text">.</span>
          </span>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#home" className="footer-name">
          Chinmay Anmulwar<span>.</span>
        </a>
        <p>Electrical Engineering · Nagpur, India</p>
        <a href={resumeUrl} download>
          <Download size={15} />
          Resume
        </a>
        <span className="copyright">
          © {new Date().getFullYear()} Chinmay Anmulwar
        </span>
      </div>
    </footer>
  );
}
