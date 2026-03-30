import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Sparkles, MapPin, GraduationCap, Code2, Heart, Zap } from "lucide-react";

const badges = ["Flutter", "C#", "ASP.NET", "Desktop Apps", "Web Development", "Mobile Apps"];

const AboutSection = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="about" className="section-padding relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/4 blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-secondary/4 blur-[150px]" />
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
            <Sparkles size={12} />
            {lang === "ar" ? "تعرف عليّ" : "Get to know me"}
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-gradient-neon mb-3">
            {t("about.title")}
          </h2>
          <div className="section-header-line" />
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto rounded-3xl glass-card-premium p-8 md:p-12 relative overflow-hidden group"
        >
          <div className="absolute -top-32 -right-32 w-64 h-64 rounded-full bg-primary/5 blur-[100px] group-hover:bg-primary/10 transition-colors duration-700" />
          <div className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full bg-secondary/5 blur-[100px] group-hover:bg-secondary/10 transition-colors duration-700" />

          <div className="relative z-10">
            <Zap size={36} className="text-primary/15 mb-5" />

            <p className="text-base md:text-lg leading-[2.2] text-foreground/85 font-medium mb-5">
              {t("about.text1")}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 text-sm">
              {t("about.text2")}
            </p>

            {/* Info chips */}
            <div className="flex flex-wrap justify-center gap-2.5 mb-8">
              {[
                { icon: MapPin, text: lang === "ar" ? "القاهرة، مصر" : "Cairo, Egypt", color: "primary" },
                { icon: GraduationCap, text: lang === "ar" ? "3 سنوات دراسة" : "3 Years Study", color: "secondary" },
                { icon: Code2, text: lang === "ar" ? "16+ تقنية" : "16+ Technologies", color: "accent" },
                { icon: Heart, text: lang === "ar" ? "شغوف بالبرمجة" : "Passionate Coder", color: "neon-gold" },
              ].map((item) => (
                <motion.span
                  key={item.text}
                  whileHover={{ scale: 1.06, y: -2 }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-${item.color}/8 text-${item.color} text-xs font-bold border border-${item.color}/12 hover:border-${item.color}/25 transition-all cursor-default`}
                >
                  <item.icon size={14} /> {item.text}
                </motion.span>
              ))}
            </div>

            {/* Tech badges */}
            <div className="flex flex-wrap justify-center gap-2">
              {badges.map((badge, i) => (
                <motion.span
                  key={badge}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.08, y: -2 }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-muted/40 text-foreground/60 border border-border/40 hover:border-primary/30 hover:text-primary hover:bg-primary/5 transition-all cursor-default"
                >
                  {badge}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
