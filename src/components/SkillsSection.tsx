import { motion } from "framer-motion";
import {
  Smartphone, Hash, Code, Globe, Server, Database,
  Monitor, Figma, Cpu, Shield, Brain, TestTube,
  Settings, CircuitBoard, Puzzle, Network,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const skills = [
  { icon: Smartphone, name: "Flutter", level: 90, color: "primary" },
  { icon: Hash, name: "C# .NET", level: 85, color: "secondary" },
  { icon: Code, name: "C++", level: 80, color: "accent" },
  { icon: Globe, name: "HTML, CSS, JS", level: 88, color: "primary" },
  { icon: Server, name: "ASP.NET MVC", level: 82, color: "secondary" },
  { icon: Database, name: "Database & SQL", level: 85, color: "accent" },
  { icon: Monitor, name: "Desktop Apps", level: 80, color: "primary" },
  { icon: Figma, name: "Figma Design", level: 75, color: "neon-gold" },
  { icon: Cpu, name: "React & Next.js", level: 78, color: "primary" },
  { icon: Shield, name: "Cyber Security", level: 70, color: "secondary" },
  { icon: Brain, name: "AI & Multimedia", level: 65, color: "accent" },
  { icon: TestTube, name: "Software Testing", level: 72, color: "primary" },
  { icon: Settings, name: "Operating Systems", level: 75, color: "secondary" },
  { icon: CircuitBoard, name: "Hardware & Logic", level: 70, color: "accent" },
  { icon: Puzzle, name: "Problem Solving", level: 92, color: "primary" },
  { icon: Network, name: "Web API", level: 80, color: "neon-gold" },
];

const colorMap: Record<string, string> = {
  primary: "hsl(var(--primary))",
  secondary: "hsl(var(--secondary))",
  accent: "hsl(var(--accent))",
  "neon-gold": "hsl(var(--neon-gold))",
};

const SkillsSection = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="skills" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-card/20 via-transparent to-card/20" />
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/8 border border-secondary/15 text-secondary text-xs font-bold mb-4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
          >
            <Code size={12} />
            {lang === "ar" ? "ما أتقنه" : "What I Master"}
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-gradient-neon mb-3">
            {t("skills.title")}
          </h2>
          <div className="section-header-line" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03, duration: 0.4, type: "spring" }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="flex flex-col items-center gap-2.5 p-5 rounded-2xl glass-card-hover cursor-default group relative overflow-hidden"
            >
              {/* Top accent */}
              <div 
                className="absolute top-0 left-1/4 right-1/4 h-[2px] opacity-0 group-hover:opacity-50 group-hover:left-0 group-hover:right-0 transition-all duration-500"
                style={{ backgroundColor: colorMap[skill.color] }}
              />

              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.4 }}
                className="relative z-10"
              >
                <div className={`p-2.5 rounded-xl bg-${skill.color}/8 group-hover:bg-${skill.color}/15 transition-colors`}>
                  <skill.icon className={`text-${skill.color}`} size={24} />
                </div>
              </motion.div>
              <h5 className="font-bold text-foreground text-xs text-center relative z-10">{skill.name}</h5>
              {/* Progress bar */}
              <div className="w-full h-1.5 bg-muted/40 rounded-full overflow-hidden relative z-10">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: colorMap[skill.color] }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.03 + 0.2, ease: "easeOut" }}
                />
              </div>
              <span className={`text-[10px] text-${skill.color} font-black relative z-10`}>{skill.level}%</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
