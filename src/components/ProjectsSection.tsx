import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight, Layers, FolderKanban } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";

const ProjectsSection = () => {
  const { t, lang } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { key: "all", label: t("projects.all") },
    { key: "Frontend", label: "Frontend" },
    { key: "Full-Stack", label: "Full-Stack" },
    { key: "Flutter", label: "Flutter" },
  ];

  const projects = [
    { titleKey: "project1.title", tech: "Next.js 14 • TypeScript • NestJS • PostgreSQL", descKey: "project1.desc", gradient: "from-primary/70 to-secondary/70", category: "Full-Stack", icon: "🛒", link: "/projects/ecommerce" },
    { titleKey: "project2.title", tech: "React • Next.js • Sanity.io • Tailwind CSS", descKey: "project2.desc", gradient: "from-accent/70 to-secondary/70", category: "Frontend", icon: "📝", link: "/projects/cms" },
    { titleKey: "project3.title", tech: "Flutter Web • Dart • Firebase • Provider", descKey: "project3.desc", gradient: "from-primary/70 to-accent/50", category: "Flutter", icon: "📱", link: "/projects/flutter-app" },
    { titleKey: "project4.title", tech: "React • D3.js • Node.js • MongoDB", descKey: "project4.desc", gradient: "from-secondary/70 to-neon-gold/50", category: "Full-Stack", icon: "📊", link: "/projects/dashboard" },
    { titleKey: "project5.title", tech: "Next.js • Socket.io • Redis • PostgreSQL", descKey: "project5.desc", gradient: "from-neon-gold/50 to-primary/70", category: "Full-Stack", icon: "💬", link: "/projects/chat" },
    { titleKey: "project6.title", tech: "React • GSAP • Three.js • Framer Motion", descKey: "project6.desc", gradient: "from-accent/50 to-primary/50", category: "Frontend", icon: "🎨", link: "/projects/portfolio" },
  ];

  const filtered = activeFilter === "all" ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-card/20 via-transparent to-card/20" />
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/8 border border-primary/15 text-primary text-xs font-bold mb-4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
          >
            <FolderKanban size={12} />
            {lang === "ar" ? "أعمالي" : "My Work"}
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-gradient-neon mb-3">
            {t("projects.title")}
          </h2>
          <div className="section-header-line" />
        </motion.div>

        {/* Filters */}
        <div className="flex justify-center gap-2.5 mb-12 flex-wrap">
          {filters.map((f) => (
            <motion.button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`px-6 py-2.5 rounded-xl font-bold text-xs transition-all ${
                activeFilter === f.key
                  ? "bg-gradient-neon text-primary-foreground glow-cyan"
                  : "glass-card text-muted-foreground hover:text-primary hover:border-primary/30"
              }`}
            >
              {f.label}
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.titleKey}
                layout
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.3, type: "spring" }}
                whileHover={{ y: -8 }}
                className="group rounded-2xl overflow-hidden glass-card-hover"
              >
                <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                  <motion.span
                    className="text-7xl relative z-10 filter drop-shadow-lg"
                    whileHover={{ scale: 1.2, rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.3 }}
                  >
                    {project.icon}
                  </motion.span>
                  
                  <div className="absolute inset-0 bg-background/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                    <Link to={project.link}>
                      <motion.span whileHover={{ scale: 1.1 }} className="p-3 rounded-xl bg-primary text-primary-foreground glow-cyan cursor-pointer inline-flex">
                        <ExternalLink size={18} />
                      </motion.span>
                    </Link>
                    <motion.span whileHover={{ scale: 1.1 }} className="p-3 rounded-xl glass-card text-foreground cursor-pointer">
                      <Github size={18} />
                    </motion.span>
                  </div>

                  <div className="absolute top-3 right-3 flex items-center gap-1 px-3 py-1.5 rounded-lg bg-background/50 backdrop-blur-sm text-[10px] font-bold text-foreground/70">
                    <Layers size={10} />
                    {project.category}
                  </div>
                </div>

                <Link to={project.link} className="block p-6">
                  <h5 className="text-base font-black text-foreground mb-2 flex items-center justify-between">
                    {t(project.titleKey)}
                    <ArrowUpRight size={16} className="text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </h5>
                  <p className="text-primary text-[10px] font-bold mb-2 tracking-wider">{project.tech}</p>
                  <p className="text-muted-foreground text-xs leading-relaxed">{t(project.descKey)}</p>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
