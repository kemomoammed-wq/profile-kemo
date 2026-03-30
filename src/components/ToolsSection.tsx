import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Code, Terminal, GitBranch, Database, Figma, Globe,
  Monitor, Smartphone, Cpu, Server, Palette, Boxes,
  Wrench, Layers, FileCode, Bug,
} from "lucide-react";

const tools = [
  { icon: Code, name: "Visual Studio Code", category: "IDE", color: "primary" },
  { icon: Monitor, name: "Visual Studio", category: "IDE", color: "secondary" },
  { icon: Terminal, name: "Android Studio", category: "IDE", color: "accent" },
  { icon: GitBranch, name: "Git & GitHub", category: "Version Control", color: "primary" },
  { icon: Database, name: "SQL Server", category: "Database", color: "neon-gold" },
  { icon: Figma, name: "Figma", category: "Design", color: "accent" },
  { icon: Globe, name: "Chrome DevTools", category: "Debug", color: "primary" },
  { icon: Server, name: "Postman", category: "API", color: "secondary" },
  { icon: Smartphone, name: "Flutter SDK", category: "Mobile", color: "primary" },
  { icon: Cpu, name: ".NET Framework", category: "Framework", color: "secondary" },
  { icon: Boxes, name: "NuGet Packages", category: "Package", color: "accent" },
  { icon: Layers, name: "Firebase", category: "Backend", color: "neon-gold" },
  { icon: FileCode, name: "Swagger", category: "API Docs", color: "primary" },
  { icon: Palette, name: "Material Design", category: "UI", color: "accent" },
  { icon: Bug, name: "Debug Tools", category: "Testing", color: "secondary" },
  { icon: Wrench, name: "npm / pub.dev", category: "Package", color: "primary" },
  { icon: Cpu, name: "Embedded Systems", category: "Hardware", color: "neon-gold" },
  { icon: FileCode, name: "Code Modify", category: "AI Tool", color: "accent" },
];

const colorMap: Record<string, string> = {
  primary: "hsl(var(--primary))",
  secondary: "hsl(var(--secondary))",
  accent: "hsl(var(--accent))",
  "neon-gold": "hsl(var(--neon-gold))",
};

const ToolsSection = () => {
  const { lang } = useLanguage();

  return (
    <section id="tools" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full bg-secondary/4 blur-[180px]" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] rounded-full bg-primary/4 blur-[150px]" />
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/8 border border-accent/15 text-accent text-xs font-bold mb-4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
          >
            <Wrench size={12} />
            {lang === "ar" ? "بيئة العمل" : "My Workspace"}
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-gradient-neon mb-3">
            {lang === "ar" ? "الأدوات والتقنيات" : "Tools & Technologies"}
          </h2>
          <p className="text-muted-foreground font-medium max-w-md mx-auto mb-3 text-sm">
            {lang === "ar"
              ? "الأدوات والبيئات التي أستخدمها يومياً في تطوير المشاريع"
              : "The tools and environments I use daily in project development"}
          </p>
          <div className="section-header-line" />
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-3">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03, type: "spring", bounce: 0.3 }}
              whileHover={{ y: -10, scale: 1.08 }}
              className="flex flex-col items-center gap-2 p-4 rounded-xl glass-card-hover cursor-default group text-center relative overflow-hidden"
            >
              <div 
                className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-50 transition-opacity duration-300"
                style={{ backgroundColor: colorMap[tool.color] }}
              />
              
              <motion.div
                whileHover={{ rotate: [0, -12, 12, 0] }}
                transition={{ duration: 0.4 }}
                className={`p-2.5 rounded-lg bg-${tool.color}/8 group-hover:bg-${tool.color}/15 transition-colors`}
              >
                <tool.icon size={20} className={`text-${tool.color}`} />
              </motion.div>
              <span className="text-[10px] font-bold text-foreground leading-tight">
                {tool.name}
              </span>
              <span 
                className={`text-[9px] font-bold px-2 py-0.5 rounded-full border opacity-70 group-hover:opacity-100 transition-opacity`}
                style={{ 
                  color: colorMap[tool.color],
                  borderColor: `${colorMap[tool.color]}20`,
                  backgroundColor: `${colorMap[tool.color]}08`,
                }}
              >
                {tool.category}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
