import { Download, MapPin } from "lucide-react";
import Image from "next/image";
import { resumeUrl } from "@/lib/paths";
import "@fontsource/ibm-plex-sans/latin-500.css";
import portrait from "@/assets/chinmay-anmulwar.png";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section
      id="home"
      className={`container ${styles.hero}`}
      aria-labelledby="hero-title"
    >
      <div>
        <p className={styles.greeting}>Hello, I’m</p>
        <h1 id="hero-title" className={styles.name}>
          Chinmay
          <br />
          Anmulwar
        </h1>
        <p className={styles.role}>Electrical Engineering Student</p>
        <p className={styles.bio}>
          I work with embedded hardware, sensors, and control systems, with an
          interest in renewable energy and applied AI.
        </p>
        <p className={styles.bio}>
          Through my research internships at{" "}
          <a href="#experience">VNIT Nagpur</a>, I’ve worked on solar tracking
          and thermal-acoustic fault detection. Here’s a look at what I’ve been
          building and learning.
        </p>
        <div className={styles.actions}>
          <a className="button button-primary" href="#work">
            View my projects
          </a>
          <a className="button button-secondary" href={resumeUrl} download>
            <Download size={17} />
            Download Resume
          </a>
        </div>
        <div className={styles.availability}>
          <span>
            <MapPin size={14} />
            Nagpur, India
          </span>
          <span>Seeking internships & engineering roles</span>
        </div>
      </div>
      <aside
        className={styles.profileNotes}
        aria-label="Portrait, education and research at a glance"
      >
        <div className={styles.portrait}>
          <Image
            src={portrait}
            alt="Chinmay Anmulwar standing in a brick-lined corridor"
            fill
            sizes="(max-width: 380px) calc(100vw - 40px), (max-width: 499px) 340px, (max-width: 799px) 40vw, (max-width: 1000px) 35vw, 340px"
            placeholder="blur"
            preload
            className={styles.portraitImage}
          />
        </div>
        <dl className={styles.facts}>
          <div>
            <dt>Studying</dt>
            <dd>
              B.Tech · Electrical Engineering
              <small>J D College of Engineering & Management</small>
            </dd>
          </div>
          <div>
            <dt>Research</dt>
            <dd>
              VNIT Nagpur<small>Solar tracking & predictive maintenance</small>
            </dd>
          </div>
          <div>
            <dt>Hands-on with</dt>
            <dd>ESP32, ESP-IDF, C/C++ & Python</dd>
          </div>
        </dl>
      </aside>
      <div className={styles.bottom}>
        <span>MY PROJECTS, EXPERIENCE & ENGINEERING JOURNEY</span>
        <a href="#about">A little more about me</a>
      </div>
    </section>
  );
}
