import { BrainCircuit, Cpu, Waypoints } from "lucide-react";
import { expertise } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const icons = { cpu: Cpu, brain: BrainCircuit, circuit: Waypoints };

export function Expertise() {
  return (
    <section id="expertise" className="section expertise-section">
      <div className="container">
        <SectionHeading
          eyebrow="TECHNICAL TOOLKIT"
          title="Tools I work with."
          description="The tools and technologies I use to move from an idea to a working system."
        />
        <div className="expertise-grid">
          {expertise.map((item) => {
            const Icon = icons[item.icon];
            return (
              <Reveal key={item.title}>
                <article className="expertise-card">
                  <div className="expertise-icon">
                    <Icon size={27} strokeWidth={1.4} />
                  </div>
                  <h3>{item.title}</h3>
                  <ul>
                    {item.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
