import { motion, useInView } from "framer-motion";
import { Code, FolderKanban, Clock, Laptop } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useRef, useEffect, useState } from "react";

const AnimatedCounter = ({ value, inView }: { value: number; inView: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = duration / value;
    const timer = setInterval(() => {
      start++;
      setCount(start);
      if (start >= value) clearInterval(timer);
    }, step);
    return () => clearInterval(timer);
  }, [inView, value]);

  return <>{count}+</>;
};

const StatsSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const stats = [
    { icon: Code, value: 19, label: t("stats.subjects"), color: "primary", glow: "glow-cyan" },
    { icon: FolderKanban, value: 15, label: t("stats.projects"), color: "secondary", glow: "glow-purple" },
    { icon: Clock, value: 3, label: t("stats.years"), color: "accent", glow: "glow-pink" },
    { icon: Laptop, value: 16, label: t("stats.technologies"), color: "neon-gold", glow: "glow-gold" },
  ];

  return (
    <section className="py-16 px-4 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/2 to-background" />
      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, type: "spring" }}
              whileHover={{ y: -8, scale: 1.04 }}
              className="text-center p-6 md:p-8 rounded-2xl glass-card-hover group cursor-default relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-${stat.color} opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />

              <motion.div
                className="mx-auto mb-4 relative z-10"
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.4 }}
              >
                <div className={`inline-flex p-3.5 rounded-xl bg-${stat.color}/10 group-hover:bg-${stat.color}/15 transition-colors duration-500`}>
                  <stat.icon className={`text-${stat.color}`} size={28} />
                </div>
              </motion.div>
              <h3 className="text-4xl md:text-5xl font-black text-gradient-neon relative z-10 mb-1">
                <AnimatedCounter value={stat.value} inView={inView} />
              </h3>
              <p className="text-muted-foreground font-bold mt-1.5 relative z-10 text-xs tracking-wide uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
