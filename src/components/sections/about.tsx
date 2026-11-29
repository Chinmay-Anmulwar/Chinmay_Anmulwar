import {
  BriefcaseBusiness,
  Compass,
  FlaskConical,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/ui/reveal";
import styles from "./about.module.css";

const opportunities = [
  {
    title: "Engineering internships",
    description:
      "Opportunities to contribute to a team, learn from experienced engineers, and take on practical responsibilities.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Research opportunities",
    description:
      "Projects that encourage investigation, experimentation, and careful evaluation of ideas.",
    icon: FlaskConical,
  },
  {
    title: "Early-career roles",
    description:
      "A place to build on my education, grow as an engineer, and contribute to work with a clear purpose.",
    icon: Compass,
  },
];

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <Reveal className="about-art">
          <aside
            className={styles.opportunities}
            aria-labelledby="opportunities-title"
          >
            <p className="eyebrow">
              <span />
              THE NEXT CHAPTER
            </p>
            <h3 id="opportunities-title">What I’m looking for</h3>
            <ul className={styles.areas}>
              {opportunities.map(({ title, description, icon: Icon }) => (
                <li key={title}>
                  <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a className={styles.contactLink} href="#contact">
              Discuss an opportunity
            </a>
          </aside>
        </Reveal>
        <div className="about-copy">
          <p className="eyebrow">
            <span />
            THE PERSON BEHIND THE PROJECTS
          </p>
          <h2>
            A curious mind.
            <br />A practical approach.
          </h2>
          <p>
            I’m Chinmay, an Electrical Engineering student interested in what
            happens when physical systems meet intelligent technology.
          </p>
          <p>
            From tracking the sun to interpreting sensor data, my work brings
            together embedded hardware, control, and applied machine learning.
            Research internships at VNIT Nagpur have given me the opportunity to
            take ideas into hands-on engineering.
          </p>
          <div className="education">
            <GraduationCap size={23} strokeWidth={1.5} />
            <div>
              <h3>{profile.degree}</h3>
              <p>{profile.college}</p>
              <span>
                {profile.educationPeriod} · CGPA {profile.cgpa}
              </span>
            </div>
          </div>
          <p className="about-location">
            <MapPin size={15} />
            Based in Nagpur. Open to what’s next.
          </p>
        </div>
      </div>
    </section>
  );
}
