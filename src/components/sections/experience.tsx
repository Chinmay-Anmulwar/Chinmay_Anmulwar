import { Award, Building2 } from "lucide-react";
import { experience } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <SectionHeading
          eyebrow="LEARNING THROUGH DOING"
          title="My research & internship experience."
        />
        <div className="experience-layout">
          <aside className="experience-aside">
            <Building2 size={33} strokeWidth={1} />
            <p>
              Research.
              <br />
              Build. Test.
              <br />
              <span>Keep learning.</span>
            </p>
            <span className="aside-note">
              Research and professional experience
            </span>
          </aside>
          <div className="timeline">
            {experience.map((item) => (
              <Reveal key={item.role}>
                <article className="experience-item">
                  <span className="timeline-marker" aria-hidden="true" />
                  <div className="experience-meta">
                    <span>{item.organization}</span>
                    <span>{item.period}</span>
                  </div>
                  <h3>{item.role}</h3>
                  <p>{item.description}</p>
                  <span className="experience-category">{item.category}</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="achievements">
          <div>
            <p className="eyebrow">
              <span />
              CERTIFICATIONS & ACHIEVEMENTS
            </p>
            <h3>Hackathons I’ve participated in.</h3>
            <p>Hackathon participation listed in my resume.</p>
          </div>
          <div className="achievement-items">
            <div>
              <Award size={25} strokeWidth={1.3} />
              <span>
                <strong>Code for Bharat S2</strong>
                <small>Hackathon participant</small>
              </span>
            </div>
            <div>
              <Award size={25} strokeWidth={1.3} />
              <span>
                <strong>Pallotti National Hackfest</strong>
                <small>Hackathon participant</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
