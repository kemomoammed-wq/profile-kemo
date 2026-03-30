import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, Sparkles, ExternalLink, Dribbble, Twitter, Star, Quote, Code, Palette, Monitor, Smartphone, ArrowLeft, CheckCircle2, Layers, Figma, PenTool } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const works = [
  { title: "Brand Identity", category: "Design", color: "from-pink-500/30 to-purple-500/30", emoji: "🎨", desc: "Complete brand overhaul for a tech startup" },
  { title: "Mobile App UI", category: "UI/UX", color: "from-blue-500/30 to-cyan-500/30", emoji: "📱", desc: "Fintech app design with 50+ screens" },
  { title: "E-commerce Redesign", category: "Web", color: "from-green-500/30 to-emerald-500/30", emoji: "🛍️", desc: "Conversion-focused online store redesign" },
  { title: "Dashboard Design", category: "UI/UX", color: "from-orange-500/30 to-yellow-500/30", emoji: "📊", desc: "Analytics dashboard with real-time data" },
  { title: "Logo Collection", category: "Design", color: "from-red-500/30 to-pink-500/30", emoji: "✏️", desc: "30+ logos for various brands" },
  { title: "Landing Page", category: "Web", color: "from-violet-500/30 to-indigo-500/30", emoji: "🚀", desc: "High-converting SaaS landing page" },
];

const categories = ["All", "Design", "UI/UX", "Web"];

const services = [
  { icon: <Palette size={20} />, title: "Brand Design", desc: "Visual identity & brand strategy", stats: "50+ brands" },
  { icon: <Monitor size={20} />, title: "Web Design", desc: "Responsive & modern websites", stats: "30+ sites" },
  { icon: <Smartphone size={20} />, title: "App Design", desc: "Mobile-first UI/UX design", stats: "20+ apps" },
  { icon: <Code size={20} />, title: "Development", desc: "Clean code implementation", stats: "Full-stack" },
];

const processSteps = [
  { num: "01", title: "Discovery", desc: "Understanding your goals and target audience", icon: "🔍" },
  { num: "02", title: "Design", desc: "Creating wireframes and visual mockups", icon: "🎨" },
  { num: "03", title: "Development", desc: "Building with clean, scalable code", icon: "💻" },
  { num: "04", title: "Launch", desc: "Testing, optimization and deployment", icon: "🚀" },
];

const testimonials = [
  { name: "Alex Johnson", role: "CEO at TechFlow", text: "Incredible design work! The attention to detail is unmatched. Our conversion rate went up 40% after the redesign.", avatar: "👨‍💼", rating: 5 },
  { name: "Maria Garcia", role: "Product Manager", text: "Delivered beyond expectations. Professional, fast, and truly talented. Will definitely work together again.", avatar: "👩‍💻", rating: 5 },
  { name: "David Kim", role: "Startup Founder", text: "Creative, professional, and fast. Transformed our brand identity completely. Highly recommended!", avatar: "👨‍🚀", rating: 5 },
];

const tools = [
  { name: "Figma", emoji: "🎨" }, { name: "React", emoji: "⚛️" }, { name: "TypeScript", emoji: "📘" },
  { name: "Tailwind", emoji: "🎯" }, { name: "Next.js", emoji: "▲" }, { name: "Node.js", emoji: "🟢" },
  { name: "Photoshop", emoji: "🖼️" }, { name: "Illustrator", emoji: "✏️" },
];

const PortfolioWebsite = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const filtered = activeFilter === "All" ? works : works.filter(w => w.category === activeFilter);

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/#projects"><Button variant="ghost" size="icon"><ArrowLeft size={20} /></Button></Link>
            <h1 className="text-lg font-black">🎨 CreativeFlow</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#hero" className="text-foreground">Home</a>
            <a href="#work" className="hover:text-foreground transition-colors">Work</a>
            <a href="#process" className="hover:text-foreground transition-colors">Process</a>
            <a href="#testimonials" className="hover:text-foreground transition-colors">Reviews</a>
          </nav>
          <Button size="sm" className="rounded-xl">Hire Me</Button>
        </div>
      </header>

      {/* Hero */}
      <section id="hero" className="pt-28 pb-20 container mx-auto px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl relative z-10">
          <motion.div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-xs font-bold mb-6" animate={{ scale: [1, 1.03, 1] }} transition={{ duration: 2, repeat: Infinity }}>
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />Available for freelance
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-foreground leading-tight mb-6">Creative<br /><span className="text-primary">Designer</span> &<br />Developer</h1>
          <p className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed">I craft beautiful digital experiences that blend stunning design with clean, maintainable code. Let's build something amazing together.</p>
          <div className="flex items-center gap-3 mb-8">
            <Button className="rounded-xl px-8 h-12 gap-2"><Sparkles size={16} /> View Work</Button>
            <Button variant="outline" className="rounded-xl px-8 h-12">Say Hello</Button>
          </div>
          <div className="flex items-center gap-3">
            {[Github, Linkedin, Dribbble, Twitter, Mail].map((Icon, i) => (
              <motion.span key={i} whileHover={{ y: -3, scale: 1.1 }} className="p-2.5 rounded-xl bg-muted/50 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all cursor-pointer border border-border/30"><Icon size={18} /></motion.span>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="grid grid-cols-3 gap-4 mt-16 max-w-2xl">
          {[{ value: "50+", label: "Projects" }, { value: "30+", label: "Happy Clients" }, { value: "5+", label: "Years Exp" }].map(s => (
            <div key={s.label} className="p-4 rounded-2xl bg-card border border-border/30 text-center"><p className="text-2xl font-black text-primary">{s.value}</p><p className="text-[10px] text-muted-foreground">{s.label}</p></div>
          ))}
        </motion.div>
      </section>

      {/* Services */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-black text-foreground mb-8 text-center">What I Do</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} whileHover={{ y: -6 }} className="p-6 rounded-2xl bg-card border border-border/50 text-center hover:border-primary/20 transition-all group cursor-default">
              <span className="inline-flex p-3 rounded-xl bg-primary/10 text-primary mb-3 group-hover:bg-primary/20 group-hover:scale-110 transition-all">{s.icon}</span>
              <h3 className="font-bold text-foreground text-sm mb-1">{s.title}</h3>
              <p className="text-[11px] text-muted-foreground mb-2">{s.desc}</p>
              <span className="text-[10px] font-bold text-primary">{s.stats}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-black text-foreground mb-2 text-center">My Process</h2>
        <p className="text-muted-foreground text-sm mb-8 text-center">From idea to launch in 4 simple steps</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {processSteps.map((step, i) => (
            <motion.div key={step.num} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} className="p-5 rounded-2xl bg-card border border-border/50 relative overflow-hidden group hover:border-primary/20 transition-all">
              <span className="absolute -top-2 -right-2 text-5xl font-black text-muted/30 group-hover:text-primary/10 transition-colors">{step.num}</span>
              <span className="text-3xl mb-3 block">{step.icon}</span>
              <h3 className="font-bold text-foreground text-sm mb-1">{step.title}</h3>
              <p className="text-[11px] text-muted-foreground">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Work */}
      <section id="work" className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-black text-foreground mb-2 text-center">Selected Work</h2>
        <p className="text-muted-foreground text-sm mb-8 text-center">A showcase of my best creative projects</p>
        <div className="flex justify-center gap-2 mb-8">
          {categories.map(c => (
            <button key={c} onClick={() => setActiveFilter(c)} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeFilter === c ? "bg-primary text-primary-foreground" : "bg-muted/50 text-muted-foreground hover:text-foreground"}`}>{c}</button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((work, i) => (
              <motion.div key={work.title} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: i * 0.05 }} whileHover={{ y: -8 }} className="group rounded-2xl bg-card border border-border/50 overflow-hidden cursor-pointer hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all">
                <div className={`h-52 bg-gradient-to-br ${work.color} flex items-center justify-center relative`}>
                  <motion.span className="text-6xl group-hover:scale-110 transition-transform" whileHover={{ rotate: [0, -5, 5, 0] }}>{work.emoji}</motion.span>
                  <div className="absolute inset-0 bg-background/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-3">
                    <motion.span whileHover={{ scale: 1.1 }} className="p-3 rounded-xl bg-primary text-primary-foreground cursor-pointer"><ExternalLink size={16} /></motion.span>
                    <motion.span whileHover={{ scale: 1.1 }} className="p-3 rounded-xl bg-card border border-border/50 text-foreground cursor-pointer"><Github size={16} /></motion.span>
                  </div>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-background/60 backdrop-blur-sm text-[10px] font-bold text-foreground">{work.category}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-foreground flex items-center justify-between">{work.title}<ArrowUpRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors" /></h3>
                  <p className="text-xs text-muted-foreground mt-1">{work.desc}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Tools */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-black text-foreground mb-8 text-center">Tools & Skills</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {tools.map((tool, i) => (
            <motion.div key={tool.name} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} whileHover={{ y: -4, scale: 1.05 }} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card border border-border/50 hover:border-primary/20 transition-all cursor-default">
              <span className="text-lg">{tool.emoji}</span>
              <span className="text-xs font-bold text-foreground">{tool.name}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-black text-foreground mb-8 text-center">Client Reviews</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/20 transition-colors">
              <Quote size={20} className="text-primary/30 mb-3" />
              <p className="text-sm text-foreground/80 mb-4 leading-relaxed italic">"{t.text}"</p>
              <div className="flex mb-3">{[...Array(t.rating)].map((_, s) => <Star key={s} size={12} className="text-yellow-500 fill-yellow-500" />)}</div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">{t.avatar}</span>
                <div><h4 className="text-sm font-bold text-foreground">{t.name}</h4><p className="text-[10px] text-muted-foreground">{t.role}</p></div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16">
        <div className="rounded-3xl bg-gradient-to-r from-primary/10 via-accent/5 to-secondary/10 border border-primary/10 p-10 md:p-16 text-center">
          <h3 className="text-3xl font-black text-foreground mb-3">Let's Work Together</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">Have a project in mind? I'd love to hear about it. Let's create something beautiful.</p>
          <div className="flex justify-center gap-3">
            <Button className="rounded-xl px-8 h-12 gap-2"><Mail size={16} /> Get in Touch</Button>
            <Button variant="outline" className="rounded-xl px-8 h-12">View Resume</Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 text-center border-t border-border/30">
        <p className="text-muted-foreground text-sm">Demo project by <span className="text-primary font-bold">Karim Mohamed Ragab</span></p>
        <Link to="/#projects" className="text-primary text-sm font-bold hover:underline inline-flex items-center gap-1 mt-1"><ArrowLeft size={12} /> Back to Portfolio</Link>
      </div>
    </div>
  );
};

export default PortfolioWebsite;