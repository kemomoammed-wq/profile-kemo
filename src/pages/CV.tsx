import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import profileImg from "@/assets/profile.jpg";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import {
  ArrowRight, ArrowLeft, Code, Smartphone, Monitor, Globe, Database, Palette,
  Shield, Cpu, Brain, GraduationCap, Briefcase, User, Languages, Heart,
  MapPin, Phone, Bot, BookOpen, Puzzle, Download, Star, Sparkles, Sun, Moon,
  Terminal, GitBranch, Server, Wrench, Layers, FileCode, Bug, Boxes,
} from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 15 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, type: "spring" as const } },
};

const CV = () => {
  const { t, lang, setLang, dir } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const skillCategories = [
    { icon: Code, title: t("cv.skill.programming"), items: ["C++", "C#", "HTML, CSS, JavaScript", "Dart (Flutter)"], color: "primary" },
    { icon: Smartphone, title: t("cv.skill.mobile"), items: ["Flutter", "Mobile App Development", "Cross-Platform Apps"], color: "secondary" },
    { icon: Monitor, title: t("cv.skill.desktop"), items: ["C# .NET Framework", "Windows Forms", "Desktop Applications"], color: "accent" },
    { icon: Globe, title: t("cv.skill.web"), items: ["ASP.NET MVC", "Web Applications", "React & Next.js", "Web API"], color: "primary" },
    { icon: Database, title: t("cv.skill.database"), items: ["Database Design", "SQL", "Database Management"], color: "secondary" },
    { icon: Palette, title: t("cv.skill.design"), items: ["Figma", "UI/UX Design", "Prototyping"], color: "accent" },
    { icon: Shield, title: t("cv.skill.security"), items: ["Cyber Security", "Software Testing", "Security Best Practices"], color: "primary" },
    { icon: Cpu, title: t("cv.skill.cs"), items: ["Computer Science", "Operating Systems", "Logic Circuits"], color: "secondary" },
    { icon: Brain, title: t("cv.skill.extra"), items: ["Problem Solving", "Multimedia & AI", "Algorithms & Data Structures"], color: "accent" },
  ];

  const experiences = [
    { title: t("cv.exp1.title"), company: t("cv.exp1.company"), date: "2023 – 2024", icon: Smartphone, items: [t("cv.exp1.1"), t("cv.exp1.2"), t("cv.exp1.3"), t("cv.exp1.4"), t("cv.exp1.5")] },
    { title: t("cv.exp2.title"), company: t("cv.exp2.company"), date: "2022 – 2024", icon: Monitor, items: [t("cv.exp2.1"), t("cv.exp2.2"), t("cv.exp2.3"), t("cv.exp2.4"), t("cv.exp2.5")] },
    { title: t("cv.exp3.title"), company: t("cv.exp3.company"), date: "2023 – 2024", icon: Globe, items: [t("cv.exp3.1"), t("cv.exp3.2"), t("cv.exp3.3"), t("cv.exp3.4"), t("cv.exp3.5")] },
  ];

  const interests = [
    { icon: Code, label: t("cv.interest.dev") },
    { icon: Smartphone, label: t("cv.interest.mobile") },
    { icon: Puzzle, label: t("cv.interest.problem") },
    { icon: Bot, label: t("cv.interest.ai") },
    { icon: Shield, label: t("cv.interest.security") },
    { icon: BookOpen, label: t("cv.interest.learning") },
  ];

  const educationItems = Array.from({ length: 14 }, (_, i) => t(`cv.edu.${i + 1}`));
  const BackArrow = dir === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen bg-background py-8 px-4 relative" dir={dir}>
      {/* Toggle buttons */}
      <div className="fixed top-4 z-50 flex gap-2" style={{ [dir === "rtl" ? "left" : "right"]: "1rem" }}>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          className="p-2.5 rounded-xl glass-card text-foreground hover:text-primary transition-colors"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setLang(lang === "ar" ? "en" : "ar")}
          className="px-3 py-2 rounded-xl glass-card text-foreground hover:text-primary transition-colors font-bold text-sm"
        >
          {lang === "ar" ? "EN" : "عربي"}
        </motion.button>
      </div>

      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[180px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-secondary/5 blur-[180px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent/3 blur-[150px]" />
      </div>

      <motion.div
        className="max-w-4xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* CV Card */}
        <div className="rounded-3xl overflow-hidden border border-border/30 bg-card/60 backdrop-blur-2xl shadow-2xl shadow-primary/5">
          
          {/* Header - Premium gradient */}
          <div className="bg-gradient-neon p-10 md:p-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.12)_0%,transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.2)_0%,transparent_50%)]" />
            
            {/* Floating particles */}
            {[
              { top: "10%", right: "20%", size: 2, delay: 0 },
              { top: "70%", left: "16%", size: 3, delay: 1 },
              { top: "50%", right: "33%", size: 1.5, delay: 2 },
              { top: "30%", left: "40%", size: 2, delay: 3 },
            ].map((p, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-white/20"
                style={{ top: p.top, right: p.right, left: p.left, width: p.size * 4, height: p.size * 4 }}
                animate={{ y: [-10, 15, -10], opacity: [0.2, 0.6, 0.2] }}
                transition={{ duration: 4 + i, repeat: Infinity, delay: p.delay }}
              />
            ))}

            <div className="relative z-10 flex flex-col items-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                className="mb-6 relative"
              >
                <div className="w-36 h-36 md:w-44 md:h-44 rounded-full p-[3px] bg-white/20 backdrop-blur-sm relative">
                  <img src={profileImg} alt={t("cv.name")} className="w-full h-full rounded-full object-cover" />
                  <div className="absolute inset-0 rounded-full shimmer" />
                </div>
                {/* Rotating ring */}
                <motion.div
                  className="absolute -inset-3 rounded-full border-2 border-dashed border-white/20"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute -bottom-1 -right-1 bg-white/90 rounded-full p-2.5"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles size={16} className="text-secondary" />
                </motion.div>
              </motion.div>

              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-6xl font-black text-white mb-3 tracking-tight"
              >
                {t("cv.name")}
              </motion.h1>
              
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-lg md:text-xl font-semibold text-white/90 mb-8 text-center leading-relaxed max-w-xl"
              >
                {t("cv.role")}
              </motion.p>
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="flex flex-wrap justify-center gap-3"
              >
                {[
                  { icon: Phone, text: t("cv.phone") },
                  { icon: MapPin, text: t("cv.location") },
                  { icon: GraduationCap, text: t("cv.studyYears") },
                ].map((item) => (
                  <motion.span
                    key={item.text}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2.5 rounded-2xl text-white/90 text-sm font-semibold border border-white/10"
                  >
                    <item.icon size={14} /> {item.text}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 md:p-10 space-y-14">
            
            {/* Summary */}
            <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <SectionTitle icon={User} title={t("cv.summary.title")} />
              <div className="relative rounded-3xl glass-card p-7 md:p-9 overflow-hidden">
                <div className="absolute inset-0 shimmer rounded-3xl" />
                <Star className="absolute top-5 left-5 text-primary/10" size={24} />
                <p className="text-foreground/85 leading-[2.2] text-lg relative z-10 font-medium">{t("cv.summary.text")}</p>
              </div>
            </motion.section>

            {/* Skills */}
            <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <SectionTitle icon={Code} title={t("cv.skills.title")} />
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {skillCategories.map((cat) => (
                  <motion.div
                    key={cat.title}
                    variants={cardVariants}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="rounded-2xl glass-card-hover p-5 group cursor-default relative overflow-hidden"
                  >
                    <div className={`absolute top-0 left-0 right-0 h-[2px] bg-${cat.color} opacity-30 group-hover:opacity-70 transition-opacity`} />
                    <h4 className="font-black text-foreground mb-3 flex items-center gap-2 text-base">
                      <span className={`p-2 rounded-xl bg-${cat.color}/10 group-hover:bg-${cat.color}/20 transition-colors`}>
                        <cat.icon size={18} className={`text-${cat.color}`} />
                      </span>
                      {cat.title}
                    </h4>
                    <ul className="space-y-1.5">
                      {cat.items.map((item) => (
                        <li key={item} className="text-foreground/60 font-medium text-sm flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full bg-${cat.color}/50`} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </motion.div>
            </motion.section>

            {/* Tools & Technologies */}
            <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <SectionTitle icon={Wrench} title={lang === "ar" ? "الأدوات والبيئات" : "Tools & Environments"} />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: Code, name: "VS Code" },
                  { icon: Monitor, name: "Visual Studio" },
                  { icon: Terminal, name: "Android Studio" },
                  { icon: GitBranch, name: "Git & GitHub" },
                  { icon: Database, name: "SQL Server" },
                  { icon: Palette, name: "Figma" },
                  { icon: Server, name: "Postman" },
                  { icon: Smartphone, name: "Flutter SDK" },
                  { icon: Cpu, name: ".NET Framework" },
                  { icon: Layers, name: "Firebase" },
                  { icon: FileCode, name: "Swagger" },
                  { icon: Bug, name: "Debug Tools" },
                  { icon: Boxes, name: "NuGet" },
                  { icon: Globe, name: "Chrome DevTools" },
                  { icon: Wrench, name: "npm / pub.dev" },
                  { icon: Puzzle, name: "Material Design" },
                ].map((tool, i) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, type: "spring" }}
                    whileHover={{ y: -5, scale: 1.05 }}
                    className="flex items-center gap-2.5 p-3 rounded-xl glass-card-hover cursor-default group"
                  >
                    <span className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <tool.icon size={16} className="text-primary group-hover:text-secondary transition-colors" />
                    </span>
                    <span className="text-sm font-bold text-foreground/80">{tool.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Education */}
            <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <SectionTitle icon={GraduationCap} title={t("cv.education.title")} />
              <div className="rounded-3xl glass-card p-7 md:p-9 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-40 h-40 bg-primary/5 rounded-full blur-[80px]" />
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-secondary/5 rounded-full blur-[80px]" />
                <div className="relative z-10">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
                    <div>
                      <h3 className="text-xl font-black text-foreground flex items-center gap-2">
                        <GraduationCap size={22} className="text-primary" />
                        {t("cv.education.degree")}
                      </h3>
                      <p className="text-secondary font-bold mt-1">{t("cv.education.major")}</p>
                    </div>
                    <motion.span
                      whileHover={{ scale: 1.05 }}
                      className="text-sm text-primary bg-primary/10 px-5 py-2 rounded-2xl font-black border border-primary/20"
                    >
                      2021 – 2024
                    </motion.span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {educationItems.map((item, i) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.04 }}
                        whileHover={{ x: 4 }}
                        className="flex items-start gap-2 text-foreground/65 text-sm py-2 cursor-default"
                      >
                        <span className="mt-1.5 w-2 h-2 rounded-full bg-gradient-neon flex-shrink-0" />
                        <span className="font-medium">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Experience */}
            <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <SectionTitle icon={Briefcase} title={t("cv.experience.title")} />
              <div className="space-y-5">
                {experiences.map((exp, i) => (
                  <motion.div
                    key={exp.title}
                    initial={{ opacity: 0, x: dir === "rtl" ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, type: "spring" }}
                    whileHover={{ x: dir === "rtl" ? -6 : 6 }}
                    className="rounded-3xl glass-card-hover p-7 relative overflow-hidden group"
                  >
                    <div className={`absolute top-0 ${dir === "rtl" ? "right-0" : "left-0"} w-1 h-full bg-gradient-to-b from-primary via-secondary to-accent rounded-full`} />
                    
                    <div className={`flex flex-wrap justify-between items-start gap-4 mb-4 ${dir === "rtl" ? "pr-5" : "pl-5"}`}>
                      <div className="flex items-start gap-3">
                        <span className="p-2.5 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors mt-1">
                          <exp.icon size={20} className="text-primary" />
                        </span>
                        <div>
                          <h3 className="text-lg font-black text-foreground">{exp.title}</h3>
                          <p className="text-secondary font-bold text-sm">{exp.company}</p>
                        </div>
                      </div>
                      <span className="text-xs text-primary bg-primary/10 px-4 py-2 rounded-2xl font-black border border-primary/15">
                        {exp.date}
                      </span>
                    </div>
                    <ul className={`space-y-2 ${dir === "rtl" ? "pr-5" : "pl-5"}`}>
                      {exp.items.map((item) => (
                        <li key={item} className="text-foreground/60 text-sm flex items-center gap-2 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary/50 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Languages */}
            <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <SectionTitle icon={Languages} title={t("cv.languages.title")} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { lang: t("cv.lang.arabic"), level: t("cv.lang.arabic.level"), percent: 100 },
                  { lang: t("cv.lang.english"), level: t("cv.lang.english.level"), percent: 60 },
                ].map((item) => (
                  <motion.div
                    key={item.lang}
                    whileHover={{ scale: 1.03, y: -4 }}
                    className="rounded-3xl glass-card-hover p-7 text-center relative overflow-hidden group"
                  >
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/5 to-transparent h-1/2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <h4 className="text-2xl font-black text-foreground mb-2 relative z-10">{item.lang}</h4>
                    <p className="text-muted-foreground font-bold mb-4 relative z-10">{item.level}</p>
                    <div className="w-full h-2.5 bg-muted/50 rounded-full overflow-hidden relative z-10">
                      <motion.div
                        className="h-full bg-gradient-neon rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />
                    </div>
                    <span className="text-sm text-primary font-black mt-2 inline-block relative z-10">{item.percent}%</span>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Interests */}
            <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <SectionTitle icon={Heart} title={t("cv.interests.title")} />
              <div className="flex flex-wrap gap-3">
                {interests.map((item, i) => (
                  <motion.span
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, type: "spring" }}
                    whileHover={{ scale: 1.08, y: -3, boxShadow: "0 0 20px hsl(190 100% 50% / 0.15)" }}
                    className="flex items-center gap-2 glass-card-hover px-5 py-3 rounded-2xl font-bold text-foreground/80 cursor-default"
                  >
                    <item.icon size={16} className="text-primary" /> {item.label}
                  </motion.span>
                ))}
              </div>
            </motion.section>
          </div>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-between gap-4 mt-8"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px hsl(190 100% 50% / 0.4)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => window.print()}
            className="px-8 py-4 rounded-2xl bg-gradient-neon text-white font-black hover:scale-105 transition-transform flex items-center gap-2 glow-cyan shadow-lg"
          >
            <Download size={18} /> {t("cv.download")}
          </motion.button>
          <Link
            to="/"
            className="px-8 py-4 rounded-2xl border-2 border-primary/40 text-primary font-black hover:bg-primary/10 hover:border-primary hover:scale-105 transition-all flex items-center gap-2"
          >
            <BackArrow size={18} /> {t("cv.back")}
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

const SectionTitle = ({ icon: Icon, title }: { icon: React.ElementType; title: string }) => (
  <div className="flex items-center gap-3 mb-7">
    <span className="p-2.5 rounded-xl bg-gradient-neon shadow-lg shadow-primary/20">
      <Icon size={20} className="text-white" />
    </span>
    <h2 className="text-2xl font-black text-foreground">{title}</h2>
    <div className="flex-1 h-[2px] bg-gradient-to-l from-transparent via-primary/20 to-transparent mr-2" />
  </div>
);

export default CV;
