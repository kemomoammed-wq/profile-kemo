import { motion } from "framer-motion";
import { Github, Linkedin, Facebook, Heart, ArrowUp, Sparkles, Code } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t, lang } = useLanguage();

  const socials = [
    { href: "https://www.linkedin.com/in/karim-muhammad", icon: Linkedin, label: "LinkedIn" },
    { href: "https://github.com/karim-muhammad", icon: Github, label: "GitHub" },
    { href: "https://www.facebook.com/karim.muhammad.dev", icon: Facebook, label: "Facebook" },
  ];

  return (
    <footer className="py-16 border-t border-border/20 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-primary/3 blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center gap-8">
          <motion.a
            href="#home"
            whileHover={{ scale: 1.04 }}
            className="text-3xl font-black text-gradient-neon flex items-center gap-2.5"
          >
            <Sparkles size={20} className="text-primary" />
            {t("footer.name")}
          </motion.a>

          <p className="text-muted-foreground text-center max-w-sm font-medium text-sm flex items-center gap-2 justify-center">
            <Code size={14} className="text-primary" />
            {t("footer.role")}
          </p>

          <div className="flex gap-3">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 rounded-xl glass-card-hover text-muted-foreground hover:text-primary"
              >
                <s.icon size={18} />
              </motion.a>
            ))}
          </div>

          <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" />

          <div className="flex items-center gap-2.5 text-xs text-muted-foreground font-medium">
            <span>© 2026</span>
            <span>{t("footer.name")}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              {lang === "ar" ? "صنع بـ" : "Made with"} <Heart size={12} className="text-accent fill-accent animate-pulse" />
            </span>
          </div>
        </div>
      </div>

      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        whileHover={{ y: -4, scale: 1.08 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 p-3 rounded-xl bg-gradient-neon text-primary-foreground glow-cyan z-50"
      >
        <ArrowUp size={18} />
      </motion.button>
    </footer>
  );
};

export default Footer;
