import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Smartphone, Tablet, Monitor, Download, Star, ChevronRight, Heart, Zap, Shield, Wifi, Battery, Bell, Home, Search, User, Play, Globe, Code, MessageSquare, Settings, Camera, MapPin, Calendar, Music } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const features = [
  { icon: <Zap size={20} />, title: "Lightning Fast", desc: "60fps smooth animations across all platforms", color: "from-yellow-500/20 to-orange-500/20" },
  { icon: <Smartphone size={20} />, title: "Cross Platform", desc: "Android, iOS & Web from a single codebase", color: "from-blue-500/20 to-cyan-500/20" },
  { icon: <Shield size={20} />, title: "Secure by Default", desc: "Built-in encryption and secure storage", color: "from-green-500/20 to-emerald-500/20" },
  { icon: <Wifi size={20} />, title: "Offline First", desc: "Works seamlessly without internet", color: "from-purple-500/20 to-pink-500/20" },
];

const screens: Array<{ title: string; emoji: string; color: string; desc: string; content: React.ReactNode }> = [
  {
    title: "Home", emoji: "🏠", color: "from-blue-500/20 to-cyan-500/20", desc: "Main dashboard with quick actions",
    content: (
      <div className="space-y-3 px-4 w-full">
        <div className="text-left"><p className="text-xs font-black text-foreground">Good Morning 👋</p><p className="text-[9px] text-muted-foreground">Karim</p></div>
        <div className="grid grid-cols-2 gap-2">
          {[{ e: "📷", t: "Camera" }, { e: "🗺️", t: "Maps" }, { e: "📅", t: "Calendar" }, { e: "🎵", t: "Music" }].map(i => (
            <div key={i.t} className="p-2.5 rounded-xl bg-background/50 text-center"><span className="text-lg">{i.e}</span><p className="text-[8px] text-muted-foreground mt-0.5">{i.t}</p></div>
          ))}
        </div>
        <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20"><p className="text-[9px] font-bold text-primary">3 new notifications</p></div>
      </div>
    ),
  },
  {
    title: "Profile", emoji: "👤", color: "from-purple-500/20 to-pink-500/20", desc: "User profile & settings",
    content: (
      <div className="space-y-3 px-4 w-full text-center">
        <div className="w-14 h-14 rounded-full bg-primary/20 mx-auto flex items-center justify-center text-2xl">👤</div>
        <div><p className="text-xs font-black text-foreground">Karim Mohamed</p><p className="text-[9px] text-muted-foreground">Full-Stack Developer</p></div>
        <div className="grid grid-cols-3 gap-2">
          {[{ v: "128", l: "Posts" }, { v: "2.4K", l: "Followers" }, { v: "412", l: "Following" }].map(s => (
            <div key={s.l} className="p-2 rounded-lg bg-background/50"><p className="text-[10px] font-black text-foreground">{s.v}</p><p className="text-[7px] text-muted-foreground">{s.l}</p></div>
          ))}
        </div>
        <div className="p-2 rounded-xl bg-primary text-primary-foreground text-[9px] font-bold">Edit Profile</div>
      </div>
    ),
  },
  {
    title: "Explore", emoji: "🔍", color: "from-green-500/20 to-emerald-500/20", desc: "Discover new content",
    content: (
      <div className="space-y-3 px-4 w-full">
        <div className="p-2 rounded-lg bg-background/50 flex items-center gap-2"><Search size={10} className="text-muted-foreground" /><span className="text-[9px] text-muted-foreground">Search...</span></div>
        <div className="grid grid-cols-2 gap-1.5">
          {["🌄", "🏙️", "🌊", "🏔️"].map((e, i) => (
            <div key={i} className="h-16 rounded-lg bg-background/30 flex items-center justify-center text-2xl">{e}</div>
          ))}
        </div>
        <p className="text-[9px] font-bold text-foreground">Trending Today 🔥</p>
      </div>
    ),
  },
  {
    title: "Chat", emoji: "💬", color: "from-indigo-500/20 to-violet-500/20", desc: "Real-time messaging",
    content: (
      <div className="space-y-2 px-4 w-full">
        {[{ n: "Ahmed", m: "Hey! 👋", t: "2m" }, { n: "Sara", m: "See you later", t: "1h" }, { n: "Omar", m: "Thanks!", t: "3h" }].map(c => (
          <div key={c.n} className="flex items-center gap-2 p-2 rounded-lg bg-background/40">
            <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-[10px]">😊</div>
            <div className="flex-1 min-w-0"><p className="text-[9px] font-bold text-foreground">{c.n}</p><p className="text-[8px] text-muted-foreground truncate">{c.m}</p></div>
            <span className="text-[7px] text-muted-foreground">{c.t}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Settings", emoji: "⚙️", color: "from-orange-500/20 to-yellow-500/20", desc: "App configuration",
    content: (
      <div className="space-y-2 px-4 w-full">
        {["Account", "Notifications", "Privacy", "Theme", "Language"].map(s => (
          <div key={s} className="flex items-center justify-between p-2 rounded-lg bg-background/40">
            <span className="text-[9px] text-foreground font-medium">{s}</span>
            <ChevronRight size={10} className="text-muted-foreground" />
          </div>
        ))}
      </div>
    ),
  },
];

const techStack = [
  { name: "Flutter 3.x", icon: "📱", desc: "UI Framework" },
  { name: "Dart", icon: "🎯", desc: "Language" },
  { name: "Firebase", icon: "🔥", desc: "Backend" },
  { name: "Riverpod", icon: "🏗️", desc: "State Management" },
  { name: "Hive", icon: "📦", desc: "Local Storage" },
  { name: "REST API", icon: "🌐", desc: "Networking" },
  { name: "Material 3", icon: "🎨", desc: "Design System" },
  { name: "GoRouter", icon: "🧭", desc: "Navigation" },
];

const stats = [
  { label: "Downloads", value: "10K+", icon: <Download size={14} /> },
  { label: "Rating", value: "4.8", icon: <Star size={14} className="text-yellow-500 fill-yellow-500" /> },
  { label: "Reviews", value: "2.5K", icon: <Heart size={14} className="text-destructive" /> },
  { label: "Platforms", value: "3", icon: <Globe size={14} /> },
];

const FlutterWebApp = () => {
  const [activeScreen, setActiveScreen] = useState(0);
  const [activeDevice, setActiveDevice] = useState(2);

  const phoneWidth = activeDevice === 0 ? "w-80" : activeDevice === 1 ? "w-72" : "w-60";
  const phoneHeight = activeDevice === 0 ? "h-[420px]" : activeDevice === 1 ? "h-[460px]" : "h-[500px]";

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/#projects"><Button variant="ghost" size="icon"><ArrowLeft size={20} /></Button></Link>
            <div><h1 className="text-xl font-black"><span className="text-primary">📱</span> FlutterApp</h1><p className="text-[10px] text-muted-foreground">Cross-platform mobile app</p></div>
          </div>
          <div className="flex items-center gap-1.5 bg-muted/50 rounded-xl p-1">
            {[{ icon: Monitor, label: "Web" }, { icon: Tablet, label: "Tablet" }, { icon: Smartphone, label: "Phone" }].map((d, i) => (
              <button key={i} onClick={() => setActiveDevice(i)} className={`p-2 rounded-lg transition-all ${activeDevice === i ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}><d.icon size={14} /></button>
            ))}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center relative z-10">
          <motion.div className="inline-block mb-6" animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}>
            <span className="text-8xl block">📱</span>
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-black text-foreground mb-4 leading-tight">Built with <span className="text-primary">Flutter</span></h1>
          <p className="text-lg text-muted-foreground max-w-lg mx-auto mb-8">A high-performance cross-platform app with beautiful Material Design 3 UI and smooth 60fps animations.</p>
          <div className="flex items-center justify-center gap-3 mb-8">
            <Button className="rounded-xl px-8 gap-2 h-12"><Download size={16} /> Download APK</Button>
            <Button variant="outline" className="rounded-xl px-8 gap-2 h-12"><Play size={16} /> Live Demo</Button>
          </div>
          <div className="flex items-center justify-center gap-6">
            {stats.map(s => (
              <div key={s.label} className="flex items-center gap-1.5 text-sm">{s.icon}<span className="font-black text-foreground">{s.value}</span><span className="text-muted-foreground text-xs hidden sm:inline">{s.label}</span></div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-black text-foreground mb-6 text-center">Key Features</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} whileHover={{ y: -6, scale: 1.02 }} className={`p-6 rounded-2xl bg-gradient-to-br ${f.color} border border-border/30 text-center hover:border-primary/20 transition-all cursor-default group`}>
              <span className="inline-flex p-3 rounded-xl bg-background/50 backdrop-blur-sm text-primary mb-3 group-hover:scale-110 transition-transform">{f.icon}</span>
              <h3 className="font-bold text-foreground text-sm mb-1">{f.title}</h3>
              <p className="text-[11px] text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive Phone Mockup */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-black text-foreground mb-8 text-center">App Screens</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex justify-center">
            <motion.div layout className={`${phoneWidth} ${phoneHeight} rounded-[40px] bg-card border-4 border-foreground/10 overflow-hidden relative shadow-2xl shadow-primary/10`}>
              <div className="flex items-center justify-between px-6 py-2 bg-card">
                <span className="text-[9px] font-bold text-foreground">9:41</span>
                <div className="flex items-center gap-1"><Wifi size={10} className="text-foreground" /><Battery size={10} className="text-foreground" /></div>
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={activeScreen} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }} className={`h-[calc(100%-70px)] bg-gradient-to-br ${screens[activeScreen].color} flex flex-col items-center justify-center p-4`}>
                  {screens[activeScreen].content}
                </motion.div>
              </AnimatePresence>
              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-around py-3 bg-card/90 backdrop-blur-sm border-t border-border/50">
                {[Home, Search, MessageSquare, Bell, User].map((Icon, i) => (
                  <button key={i} onClick={() => setActiveScreen(i < screens.length ? i : 0)} className={`p-1.5 rounded-lg transition-colors ${(i === activeScreen || (i >= screens.length && activeScreen === 0)) ? "text-primary" : "text-muted-foreground"}`}><Icon size={16} /></button>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="space-y-3">
            {screens.map((screen, i) => (
              <motion.div key={screen.title} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} onClick={() => setActiveScreen(i)} className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all ${activeScreen === i ? "bg-primary/10 border border-primary/20 shadow-sm" : "bg-card border border-border/30 hover:border-primary/10"}`}>
                <span className="text-3xl">{screen.emoji}</span>
                <div className="flex-1"><h4 className="font-bold text-foreground text-sm">{screen.title}</h4><p className="text-[11px] text-muted-foreground">{screen.desc}</p></div>
                <ChevronRight size={14} className={activeScreen === i ? "text-primary" : "text-muted-foreground/30"} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-black text-foreground mb-6 text-center">Tech Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {techStack.map((tech, i) => (
            <motion.div key={tech.name} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} whileHover={{ y: -4, scale: 1.03 }} className="p-4 rounded-2xl bg-card border border-border/50 text-center hover:border-primary/20 transition-all cursor-default group">
              <span className="text-3xl block mb-2 group-hover:scale-110 transition-transform">{tech.icon}</span>
              <h4 className="font-bold text-foreground text-sm">{tech.name}</h4>
              <p className="text-[10px] text-muted-foreground">{tech.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-12">
        <div className="rounded-3xl bg-gradient-to-r from-primary/10 via-accent/5 to-secondary/10 border border-primary/10 p-10 text-center">
          <h3 className="text-2xl font-black text-foreground mb-3">Try It Yourself</h3>
          <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">Download the app or try the web version to experience the smooth Flutter performance.</p>
          <div className="flex justify-center gap-3">
            <Button className="rounded-xl px-8 gap-2"><Download size={16} /> Get the App</Button>
            <Button variant="outline" className="rounded-xl px-8 gap-2"><Code size={16} /> Source Code</Button>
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

export default FlutterWebApp;