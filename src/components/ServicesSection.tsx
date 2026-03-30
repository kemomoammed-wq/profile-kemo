import { motion } from "framer-motion";
import { Smartphone, Monitor, Globe, ArrowUpRight, Sparkles, Zap } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ServicesSection = () => {
  const { t, lang } = useLanguage();

  const services = [
    {
      icon: Smartphone,
      title: t("service1.title"),
      desc: "Flutter • Dart • Mobile Apps • Cross-Platform",
      color: "primary",
      features: ["Android & iOS", "Cross-Platform", "Material Design", "API Integration"],
      emoji: "📱",
    },
    {
      icon: Monitor,
      title: t("service2.title"),
      desc: "C# • .NET Framework • Desktop Applications • Windows Forms",
      color: "secondary",
      features: ["Windows Forms", "WPF", "Database", "Reports"],
      emoji: "🖥️",
    },
    {
      icon: Globe,
      title: t("service3.title"),
      desc: "ASP.NET MVC • HTML/CSS/JS • React • Web API • Database",
      color: "accent",
      features: ["Full-Stack", "REST APIs", "Responsive", "SEO"],
      emoji: "🌐",
    },
  ];

  return (
    <section id="services" className="section-padding relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/3 blur-[180px]" />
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
            <Zap size={12} />
            {lang === "ar" ? "ما أقدمه" : "What I Offer"}
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-gradient-neon mb-3">
            {t("services.title")}
          </h2>
          <div className="section-header-line" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, type: "spring" }}
              whileHover={{ y: -10 }}
              className="relative text-center p-8 md:p-10 rounded-3xl glass-card-hover group overflow-hidden"
            >
              <div className={`absolute top-0 left-1/4 right-1/4 h-[2px] bg-${service.color} rounded-full opacity-30 group-hover:opacity-80 group-hover:left-0 group-hover:right-0 transition-all duration-500`} />
              
              <div className={`absolute inset-0 bg-${service.color}/2 opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

              <div className="absolute top-5 right-5 text-5xl opacity-5 group-hover:opacity-10 transition-opacity">
                {service.emoji}
              </div>

              <motion.div
                whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
                className={`inline-flex p-5 rounded-2xl bg-${service.color}/8 mb-6 relative z-10 group-hover:bg-${service.color}/15 transition-colors`}
              >
                <service.icon className={`text-${service.color}`} size={32} />
              </motion.div>
              <h5 className="text-xl font-black text-foreground mb-3 relative z-10">{service.title}</h5>
              <p className="text-muted-foreground font-medium relative z-10 mb-6 text-xs leading-relaxed">{service.desc}</p>
              
              <div className="flex flex-wrap justify-center gap-2 relative z-10">
                {service.features.map((f) => (
                  <span key={f} className={`px-3 py-1 rounded-lg text-[10px] font-bold bg-${service.color}/6 text-${service.color}/80 border border-${service.color}/10 group-hover:border-${service.color}/25 transition-colors`}>
                    {f}
                  </span>
                ))}
              </div>

              <motion.div
                className={`mt-6 inline-flex items-center gap-2 text-${service.color} font-bold text-xs relative z-10`}
                whileHover={{ x: 4 }}
              >
                <Sparkles size={12} />
                <ArrowUpRight size={16} />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
