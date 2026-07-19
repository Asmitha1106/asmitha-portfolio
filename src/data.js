// ---------------------------------------------------------------
// Central content store. Edit this file to update site content
// without touching component logic.
// ---------------------------------------------------------------
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiPython,
  SiMysql,
  SiMongodb,
  SiGit,
  SiGithub,
} from "react-icons/si";
import { TbBrain, TbRobot } from "react-icons/tb";

export const profile = {
  name: "Asmitha",
  title: "AI & ML Student | Python Developer | Full Stack Developer",
  intro:
    "Passionate about Artificial Intelligence, Machine Learning, and Full Stack Development. I enjoy building real-world applications and continuously learning modern technologies.",
  resumeUrl: "/resume.pdf",
  email: "asmithanaddi@gmail.com",
  phone: "+91 9963602947",
  github: "https://github.com/asmitha",
  linkedin: "https://linkedin.com/in/asmitha",
  location: "Hyderabad, Telangana, India",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { label: "Projects Completed", value: 12, suffix: "+" },
  { label: "Technologies Learned", value: 15, suffix: "+" },
  { label: "Certifications", value: 5, suffix: "" },
  { label: "Problems Solved", value: 300, suffix: "+" },
];

export const skills = [
  { name: "HTML5", icon: SiHtml5, level: 92, color: "#E44D26" },
  { name: "CSS3", icon: SiCss, level: 88, color: "#264DE4" },
  { name: "JavaScript", icon: SiJavascript, level: 85, color: "#F0DB4F" },
  { name: "React", icon: SiReact, level: 82, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, level: 75, color: "#3C873A" },
  { name: "Python", icon: SiPython, level: 93, color: "#3776AB" },
  { name: "SQL", icon: SiMysql, level: 80, color: "#4479A1" },
  { name: "MongoDB", icon: SiMongodb, level: 74, color: "#47A248" },
  { name: "Git", icon: SiGit, level: 87, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, level: 88, color: "#f0f0f0" },
  { name: "Machine Learning", icon: TbBrain, level: 90, color: "#6C5CE7" },
  { name: "Artificial Intelligence", icon: TbRobot, level: 86, color: "#00D9FF" },
];

export const projects = [
  {
    title: "Crop Prediction Under Uncertainty Using Machine Learning",
    description:
      "Developed an ML model to predict crop yield under uncertain environmental conditions using Python and Scikit-learn.",
    tech: ["Python", "Machine Learning", "Scikit-learn", "Pandas"],
    github: "https://github.com/asmitha/crop-prediction",
    demo: "https://crop-prediction-demo.example.com",
    accent: "from-violet to-cyan",
  },
  {
    title: "AI Recommendation System",
    description:
      "Built an intelligent recommendation system using machine learning algorithms to provide personalized recommendations.",
    tech: ["Python", "Pandas", "NumPy", "Machine Learning"],
    github: "https://github.com/asmitha/ai-recommendation-system",
    demo: "https://ai-recommender-demo.example.com",
    accent: "from-cyan to-violet",
  },
];

export const education = [
  {
    degree: "B.Tech in Artificial Intelligence and Machine Learning",
    institute: "Sphoorthy Engineering College",
    duration: "2023 — 2027",
    detail: "Final-year student focused on AI/ML systems, data structures, and full stack development.",
  },
  {
    degree: "Intermediate (MPC)",
    institute: "Trible Welfare Junior College",
    duration: "2021 — 2023",
    detail: "Mathematics, Physics & Chemistry — built the analytical foundation for engineering study.",
  },
  {
    degree: "Secondary School (SSC)",
    institute: "Kasthuri Ba Gandhi High School",
    duration: "2020 — 2021",
    detail: "Developed early interest in computer science and problem solving.",
  },
];

export const certifications = [
  { title: "Python Programming", issuer: "Nxtwave", year: "2025" },
  { title: "SQL", issuer: "Nxtwave", year: "2024" },
  { title: "UI/UX Design", issuer: "Nxtwave", year: "2025" },
  { title: "Java", issuer: "NPTEL", year: "2025" },
  { title: "JavaScript", issuer: "Nxtwave", year: "2026" },
];

export const socials = [
  { label: "GitHub", href: profile.github, icon: "github" },
  { label: "LinkedIn", href: profile.linkedin, icon: "linkedin" },
  { label: "Email", href: `mailto:${profile.email}`, icon: "mail" },
];
