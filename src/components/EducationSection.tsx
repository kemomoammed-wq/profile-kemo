import { motion } from "framer-motion";
import { Check, GraduationCap, BookOpen } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const colorMap: Record<string, string> = {
  primary: "hsl(var(--primary))",
  secondary: "hsl(var(--secondary))",
  accent: "hsl(var(--accent))",
  "neon-gold": "hsl(var(--neon-gold))",
};

const EducationSection = () => {
  const { t, lang } = useLanguage();

  const categories = [
    { title: t("edu.programming"), color: "primary", items: ["C++", "C#", "HTML, CSS, JavaScript"] },
    { title: t("edu.appDev"), color: "secondary", items: ["Flutter Mobile", "Desktop Applications", "Web Applications (MVC)", "React & Next.js"] },
    { title: t("edu.database"), color: "accent", items: ["Database Design", "SQL", "Web API"] },
    { title: t("edu.cs"), color: "neon-gold", items: ["Computer Science", "Operating Systems", "Logic Circuits", "Hardware"] },
    { title: t("edu.security"), color: "primary", items: ["Cyber Security", "Software Testing"] },
    { title: t("edu.advanced"), color: "secondary", items: ["Problem Solving", "Multimedia & AI", "Figma Design"] },
  ];

  return (
    <section id="education" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-card/20 via-transparent to-card/20" />
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/8 border border-secondary/15 text-secondary text-xs font-bold mb-4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
          >
            <BookOpen size={12} />
            {lang === "ar" ? "رحلة التعلم" : "Learning Path"}
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-gradient-neon mb-3">
            {t("education.title")}
          </h2>
          <div className="section-header-line" />
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground mb-12 text-base font-semibold flex items-center justify-center gap-2"
        >
          <GraduationCap size={20} className="text-primary" />
          {t("education.subtitle")}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ y: 25, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, type: "spring" }}
              whileHover={{ y: -8 }}
              className="p-6 rounded-2xl glass-card-hover relative overflow-hidden group"
            >
              <div 
                className="absolute top-0 left-0 right-0 h-[2px] opacity-25 group-hover:opacity-70 transition-opacity duration-500"
                style={{ backgroundColor: colorMap[cat.color] }}
              />
              
              <h6 className={`font-black mb-4 text-${cat.color} flex items-center gap-2 text-base relative z-10`}>
                <span 
                  className="w-2.5 h-2.5 rounded-full animate-pulse"
                  style={{ backgroundColor: colorMap[cat.color] }}
                />
                {cat.title}
              </h6>
              <ul className="space-y-2.5">
                {cat.items.map((item) => (
                  <motion.li
                    key={item}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-2.5 text-muted-foreground font-medium cursor-default relative z-10"
                  >
                    <Check size={13} className={`text-${cat.color}/60`} />
                    <span className="text-xs">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
