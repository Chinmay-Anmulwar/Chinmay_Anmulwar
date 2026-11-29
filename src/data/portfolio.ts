export const profile = {
  name: "Chinmay Anmulwar",
  email: "chinmayanmulwar@gmail.com",
  location: "Nagpur, India",
  degree: "B.Tech in Electrical Engineering",
  college: "J D College of Engineering & Management, Nagpur",
  educationPeriod: "August 2023 – Present",
  cgpa: "7.92 / 10.0",
};

export type Project = {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  tags: string[];
  details: string[];
};

export const projects: Project[] = [
  {
    id: "solar-tracker",
    title: "Astronomical Dual-Axis Solar Tracker for Parabolic Dish",
    shortTitle: "Dual-axis solar tracker",
    category: "Renewable energy",
    description:
      "An astronomical tracking system that turns GPS position and time into azimuth and elevation control for a parabolic dish.",
    tags: ["ESP32", "ESP-IDF", "GPS", "Motor control"],
    details: [
      "Developed during the VNIT summer internship, June–July 2026.",
      "Implemented solar-position calculations and validated stepper motor control for both tracking axes.",
      "Research described as patent-oriented in the resume; no patent grant is claimed. Project photos, code, and measured performance are pending.",
    ],
  },
  {
    id: "predictive-maintenance",
    title:
      "Thermal and Acoustic Anomaly Detection and Predictive Maintenance for EV Charging Station",
    shortTitle: "Thermal & acoustic monitoring",
    category: "Applied AI & sensing",
    description:
      "Thermal and acoustic sensing with data analysis and machine learning to identify abnormal operating patterns in electrical systems.",
    tags: ["Sensors", "Python", "Machine learning"],
    details: [
      "Developed during the VNIT project internship, December 2025–May 2026.",
      "Collected and processed sensor data to support early anomaly detection and predictive maintenance.",
      "EV charging station context supplied in the portfolio brief. Dataset details, model evaluation, photographs, and measured results are pending.",
    ],
  },
  {
    id: "battery-management",
    title: "Battery Management System (BMS) Using Flywire Brain (FAFB v783)",
    shortTitle: "Battery management system",
    category: "Battery systems",
    description:
      "A 2S3P Li-ion battery management system for real-time voltage, current, and battery-condition monitoring with ESP32.",
    tags: ["ESP32", "2S3P Li-ion", "FAFB v783"],
    details: [
      "Fourth-year / seventh-semester project listed in the resume.",
      "ESP32-based parameter acquisition and protection logic using the drosophila brain connectome, as described in the resume.",
      "The connectome integration, circuit documentation, validation, and project photographs need further supporting material. No performance or safety certification is claimed.",
    ],
  },
];

export const expertise = [
  {
    title: "Embedded & hardware",
    icon: "cpu",
    skills: [
      "ESP32 / Arduino",
      "Raspberry Pi",
      "ESP-IDF",
      "Sensor interfacing",
      "PCB design · KiCad",
    ],
  },
  {
    title: "Intelligent systems",
    icon: "brain",
    skills: [
      "Python",
      "Applied machine learning",
      "Real-time data acquisition",
      "Google Colab",
      "Data analysis",
    ],
  },
  {
    title: "Control & engineering",
    icon: "circuit",
    skills: [
      "C / C++",
      "Stepper motor control",
      "GPS-based navigation",
      "Basic MATLAB / Simulink",
      "Power BI · Git / GitHub",
    ],
  },
] as const;

export const experience = [
  {
    role: "Summer Research Intern",
    organization: "VNIT Nagpur",
    period: "Jun 2026 – Jul 2026",
    description:
      "Developed an ESP32-based astronomical solar tracker. Integrated GPS-based solar-position calculations and implemented and validated azimuth and elevation stepper motor control with ESP-IDF.",
    category: "Renewable energy & motion control",
  },
  {
    role: "Project Intern",
    organization: "VNIT Nagpur",
    period: "Dec 2025 – May 2026",
    description:
      "Developed a real-time thermal and acoustic monitoring system. Collected and processed sensor data and applied machine-learning techniques to support early fault detection.",
    category: "Sensing & predictive maintenance",
  },
  {
    role: "Engineering Intern",
    organization: "JDS Transformers Industries Pvt. Ltd.",
    period: "May 2025 – Jun 2025",
    description:
      "Assisted with transformer testing, production monitoring, and quality control. Participated in quality inspections, process audits, and production troubleshooting.",
    category: "Industrial engineering & quality",
  },
];
