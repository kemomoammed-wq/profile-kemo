import { motion } from "framer-motion";
import { CheckCircle, Briefcase, Sparkles, Award } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ExperienceSection = () => {
  const { t, dir, lang } = useLanguage();

  const experiences = [
    {
      title: t("exp1.title"),
      period: t("exp1.period"),
      items: [t("exp1.item1"), t("exp1.item2"), t("exp1.item3"), t("exp1.item4"), t("exp1.item5")],
      color: "primary",
    },
    {
      title: t("exp2.title"),
      period: t("exp2.period"),
      items: [t("exp2.item1"), t("exp2.item2"), t("exp2.item3"), t("exp2.item4"), t("exp2.item5")],
      color: "secondary",
    },
  ];

  return (
    <section id="experience" className="section-padding relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-0 w-[350px] h-[350px] rounded-full bg-primary/4 blur-[150px]" />
        <div className="absolute bottom-1/3 right-0 w-[350px] h-[350px] rounded-full bg-secondary/4 blur-[150px]" />
      </div>
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/8 border border-primary/15 text-primary text-xs font-bold mb-4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
          >
            <Award size={12} />
            {lang === "ar" ? "مسيرتي" : "My Journey"}
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-gradient-neon mb-3">
            {t("experience.title")}
          </h2>
          <div className="section-header-line" />
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <div className={`absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-secondary to-accent rounded-full ${dir === "rtl" ? "right-6" : "left-6"}`} />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ x: dir === "rtl" ? -30 : 30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5, type: "spring" }}
              className={`relative mb-12 ${dir === "rtl" ? "pr-14" : "pl-14"}`}
            >
              <motion.div
                className={`absolute top-3 w-4 h-4 rounded-full border-[3px] border-background ${i === 0 ? "bg-primary glow-cyan" : "bg-secondary glow-purple"} ${dir === "rtl" ? "right-[13px]" : "left-[13px]"}`}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 + 0.3, type: "spring", bounce: 0.5 }}
              />

              <motion.div
                whileHover={{ x: dir === "rtl" ? -6 : 6 }}
                className="rounded-2xl glass-card-hover p-7 group relative overflow-hidden"
              >
                <div className={`absolute top-0 ${dir === "rtl" ? "right-0" : "left-0"} w-[3px] h-full bg-gradient-to-b from-${exp.color} to-transparent rounded-full`} />

                <div className="flex items-start gap-3 mb-4">
                  <span className={`p-2.5 rounded-xl bg-${exp.color}/8 group-hover:bg-${exp.color}/15 transition-colors`}>
                    <Briefcase size={20} className={`text-${exp.color}`} />
                  </span>
                  <div className="flex-1">
                    <h4 className="text-lg font-black text-foreground">{exp.title}</h4>
                    <span className={`inline-flex items-center gap-1.5 mt-1 text-xs font-bold text-${exp.color}`}>
                      <Sparkles size={10} />
                      {exp.period}
                    </span>
                  </div>
                </div>
                <ul className="space-y-2.5">
                  {exp.items.map((item, j) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 + j * 0.05 }}
                      className="flex items-start gap-2.5 text-muted-foreground"
                    >
                      <CheckCircle size={14} className={`mt-0.5 shrink-0 text-${exp.color}/60`} />
                      <span className="text-xs font-medium leading-relaxed">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
