import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import profileImg from "@/assets/profile.jpg";
import { useLanguage } from "@/contexts/LanguageContext";
import { Github, Linkedin, Facebook, Download, ArrowRight, Sparkles, Code2 } from "lucide-react";

const HeroSection = () => {
  const { t, lang } = useLanguage();
  const [typedText, setTypedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const fullText = t("hero.title");

  useEffect(() => {
    setTypedText("");
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [fullText]);

  useEffect(() => {
    const cursorInterval = setInterval(() => setShowCursor((v) => !v), 530);
    return () => clearInterval(cursorInterval);
  }, []);

  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 12 + 6,
    delay: Math.random() * 5,
  }));

  return (
    <section
      id="home"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-32 md:pt-36"
    >
      {/* Parallax background layers */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }}>
        <div className="absolute top-1/4 right-1/4 w-[700px] h-[700px] rounded-full bg-primary/8 blur-[200px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-secondary/8 blur-[180px] animate-pulse-glow" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[150px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
        <div className="absolute top-10 left-10 w-[250px] h-[250px] rounded-full bg-neon-gold/4 blur-[120px]" />
      </motion.div>

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary/15"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [-25, 25, -25],
            x: [-10, 10, -10],
            opacity: [0.05, 0.5, 0.05],
            scale: [1, 1.8, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <motion.div style={{ opacity }} className="container mx-auto text-center relative z-10 px-4">
        {/* Profile image */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, type: "spring", bounce: 0.25 }}
          className="mx-auto mb-12 mt-10 relative w-52 h-52 md:w-60 md:h-60"
        >
          {/* Outer breathing glow */}
          <motion.div
            className="absolute -inset-10 rounded-full"
            style={{ background: "var(--gradient-neon)", opacity: 0.08 }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Secondary pulse */}
          <motion.div
            className="absolute -inset-14 rounded-full"
            style={{ background: "var(--gradient-neon)", opacity: 0.04 }}
            animate={{ scale: [1.15, 0.95, 1.15] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* Rotating dashed ring */}
          <motion.div
            className="absolute -inset-5 rounded-full border-2 border-dashed border-primary/25"
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
          {/* Counter ring */}
          <motion.div
            className="absolute -inset-9 rounded-full border border-secondary/12"
            animate={{ rotate: -360 }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          />
          {/* Third ring */}
          <motion.div
            className="absolute -inset-14 rounded-full border border-accent/8"
            style={{ borderStyle: "dotted" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Orbiting dots */}
          <motion.div
            className="absolute -inset-5 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-primary glow-cyan" />
          </motion.div>
          <motion.div
            className="absolute -inset-9 rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-secondary glow-purple" />
          </motion.div>
          <motion.div
            className="absolute -inset-14 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent glow-pink" />
          </motion.div>

          {/* Image container */}
          <div className="w-full h-full mx-auto rounded-full bg-gradient-neon p-[3px] relative overflow-hidden shadow-2xl shadow-primary/20 animate-glow-breathe">
            <img src={profileImg} alt={t("hero.name")} className="w-full h-full rounded-full object-cover" />
            <div className="absolute inset-0 rounded-full shimmer" />
          </div>

          {/* Status badge */}
          <motion.div
            className="absolute -bottom-3 right-0 px-4 py-2 rounded-2xl bg-card/90 backdrop-blur-md border border-border/50 flex items-center gap-2 text-xs font-bold shadow-xl"
            initial={{ scale: 0, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ delay: 1.2, type: "spring" }}
          >
            <motion.div
              className="w-2.5 h-2.5 rounded-full bg-emerald-500"
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-foreground/80">
              {lang === "ar" ? "متاح للعمل" : "Available for hire"}
            </span>
          </motion.div>
        </motion.div>

        {/* Greeting badge */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-primary/8 border border-primary/15 text-primary text-sm font-bold mb-8 backdrop-blur-sm"
        >
          <Sparkles size={14} className="animate-pulse" />
          {lang === "ar" ? "مرحباً، أنا" : "Hello, I'm"}
          <Code2 size={14} />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-5 text-gradient-neon leading-tight tracking-tight"
        >
          {t("hero.name")}
        </motion.h1>

        {/* Typing animation */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground/85 mb-8 min-h-[1.8em]"
        >
          {typedText}
          <span className={`inline-block w-[3px] h-7 bg-primary ml-1 align-middle rounded-full ${showCursor ? "opacity-100" : "opacity-0"}`} />
        </motion.div>

        {/* Tech badges */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-2 mb-8 max-w-xl mx-auto"
        >
          {["Flutter", "C#", "ASP.NET", "React", "SQL", "Figma"].map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8 + i * 0.06, type: "spring" }}
              whileHover={{ scale: 1.12, y: -2 }}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-muted/50 text-foreground/70 border border-border/50 hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all cursor-default backdrop-blur-sm"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>

        {/* Experience text */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="text-primary font-bold text-lg md:text-xl mb-12 text-glow"
        >
          {t("hero.experience")}
        </motion.p>

        {/* Social links */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex justify-center gap-3 mb-10"
        >
          {[
            { icon: Github, href: "https://github.com/karim-muhammad", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/karim-muhammad", label: "LinkedIn" },
            { icon: Facebook, href: "https://www.facebook.com/karim.muhammad.dev", label: "Facebook" },
          ].map((social, i) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.1 + i * 0.08, type: "spring" }}
              whileHover={{ y: -5, scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              className="p-3.5 rounded-xl glass-card-hover text-muted-foreground hover:text-primary"
            >
              <social.icon size={20} />
            </motion.a>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3.5 rounded-2xl bg-gradient-neon text-primary-foreground font-bold text-base glow-cyan flex items-center gap-2 group"
          >
            {t("hero.viewProjects")}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3.5 rounded-2xl border-2 border-primary/40 text-primary font-bold text-base hover:bg-primary/8 transition-all hover:border-primary/60"
          >
            {t("hero.contactMe")}
          </motion.a>
          <motion.a
            href="/cv"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3.5 rounded-2xl glass-card text-foreground font-bold text-base hover:border-secondary/40 flex items-center gap-2 transition-all"
          >
            <Download size={18} />
            {lang === "ar" ? "السيرة الذاتية" : "Resume"}
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
