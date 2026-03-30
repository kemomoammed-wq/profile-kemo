import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, FileText, Image, Settings, LayoutDashboard, PenLine, Eye, Trash2, Plus, Search, Bell, Users, BarChart3, TrendingUp, Calendar, Tag, Clock, ChevronRight, CheckCircle2, AlertCircle, Edit3, X, Save, Bold, Italic, Link as LinkIcon, List, Code, Heading } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useToast } from "@/hooks/use-toast";

const posts = [
  { id: 1, title: "Getting Started with React 19", status: "Published", date: "Mar 1, 2026", views: 1243, category: "Tutorial", author: "Karim M." },
  { id: 2, title: "Building Scalable APIs with NestJS", status: "Draft", date: "Feb 28, 2026", views: 0, category: "Backend", author: "Karim M." },
  { id: 3, title: "Flutter vs React Native in 2026", status: "Published", date: "Feb 25, 2026", views: 3421, category: "Mobile", author: "Karim M." },
  { id: 4, title: "CSS Container Queries Deep Dive", status: "Published", date: "Feb 20, 2026", views: 892, category: "CSS", author: "Karim M." },
  { id: 5, title: "TypeScript 6.0 New Features", status: "Review", date: "Feb 18, 2026", views: 0, category: "TypeScript", author: "Karim M." },
  { id: 6, title: "Mastering Tailwind CSS v4", status: "Published", date: "Feb 15, 2026", views: 2156, category: "CSS", author: "Karim M." },
  { id: 7, title: "Docker for Frontend Developers", status: "Draft", date: "Feb 10, 2026", views: 0, category: "DevOps", author: "Karim M." },
];

const viewsData = [
  { day: "Mon", views: 320 }, { day: "Tue", views: 480 }, { day: "Wed", views: 390 },
  { day: "Thu", views: 620 }, { day: "Fri", views: 780 }, { day: "Sat", views: 540 }, { day: "Sun", views: 410 },
];

const sidebarItems = [
  { icon: <LayoutDashboard size={16} />, label: "Dashboard" },
  { icon: <FileText size={16} />, label: "Posts" },
  { icon: <Image size={16} />, label: "Media" },
  { icon: <PenLine size={16} />, label: "Pages" },
  { icon: <Users size={16} />, label: "Users" },
  { icon: <Tag size={16} />, label: "Categories" },
  { icon: <BarChart3 size={16} />, label: "Analytics" },
  { icon: <Settings size={16} />, label: "Settings" },
];

const recentActivity = [
  { action: "Published", title: "Getting Started with React 19", time: "2 hours ago", icon: <CheckCircle2 size={14} className="text-green-500" /> },
  { action: "Edited", title: "Flutter vs React Native in 2026", time: "5 hours ago", icon: <Edit3 size={14} className="text-primary" /> },
  { action: "Comment", title: "CSS Container Queries Deep Dive", time: "1 day ago", icon: <AlertCircle size={14} className="text-yellow-500" /> },
];

const CMSPlatform = () => {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [showEditor, setShowEditor] = useState(false);
  const [editorTitle, setEditorTitle] = useState("");
  const [editorContent, setEditorContent] = useState("");
  const { toast } = useToast();

  return (
    <div className="h-screen bg-background flex overflow-hidden">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-card border-r border-border/50">
        <div className="flex items-center gap-2 p-5 border-b border-border/50">
          <Link to="/#projects"><Button variant="ghost" size="icon"><ArrowLeft size={18} /></Button></Link>
          <h1 className="text-lg font-black">📝 ContentHub</h1>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {sidebarItems.map((item) => (
            <div key={item.label} onClick={() => { setActiveTab(item.label); setShowEditor(false); }} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-all ${activeTab === item.label ? "bg-primary/10 text-primary font-bold shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}>
              {item.icon}
              {item.label}
            </div>
          ))}
        </nav>
        <div className="p-4 m-3 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/10">
          <p className="text-xs font-bold text-foreground mb-1">Pro Plan</p>
          <p className="text-[10px] text-muted-foreground mb-3">48 of 100 posts used</p>
          <div className="w-full h-2 rounded-full bg-muted">
            <motion.div initial={{ width: 0 }} animate={{ width: "48%" }} transition={{ duration: 1, delay: 0.5 }} className="h-full rounded-full bg-gradient-to-r from-primary to-secondary" />
          </div>
          <Button size="sm" variant="outline" className="w-full mt-3 rounded-xl text-xs">Upgrade Plan</Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center justify-between px-6 py-3 border-b border-border/50 bg-card/50 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <Link to="/#projects" className="md:hidden"><Button variant="ghost" size="icon"><ArrowLeft size={18} /></Button></Link>
            <div>
              <h2 className="text-lg font-bold text-foreground">{showEditor ? "New Post" : activeTab}</h2>
              <p className="text-[10px] text-muted-foreground">Welcome back, Karim 👋</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
              <input className="pl-9 pr-4 py-2 rounded-xl bg-muted/50 border border-border/30 text-sm w-52 focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="Search..." />
            </div>
            <Button variant="ghost" size="icon" className="relative"><Bell size={18} /><span className="absolute top-1 right-1 w-2.5 h-2.5 bg-destructive rounded-full border-2 border-background" /></Button>
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">K</div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Editor Modal */}
          {showEditor ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm" className="gap-1" onClick={() => setShowEditor(false)}><ArrowLeft size={14} /> Back</Button>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="rounded-xl text-xs">Save Draft</Button>
                  <Button size="sm" className="rounded-xl text-xs gap-1" onClick={() => { setShowEditor(false); toast({ title: "Post Published! 🎉", description: editorTitle || "Untitled Post" }); }}><Save size={12} /> Publish</Button>
                </div>
              </div>
              <input value={editorTitle} onChange={e => setEditorTitle(e.target.value)} className="w-full text-3xl font-black bg-transparent border-none outline-none placeholder:text-muted-foreground/30" placeholder="Post title..." />
              <div className="flex items-center gap-1 p-2 rounded-xl bg-muted/30 border border-border/30">
                {[Bold, Italic, Heading, LinkIcon, List, Code].map((Icon, i) => (
                  <button key={i} className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors"><Icon size={14} /></button>
                ))}
              </div>
              <textarea value={editorContent} onChange={e => setEditorContent(e.target.value)} className="w-full min-h-[300px] bg-transparent border border-border/30 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" placeholder="Start writing your post..." />
            </motion.div>
          ) : (
            <>
              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Total Posts", value: "48", change: "+3 this week", icon: <FileText size={18} /> },
                  { label: "Total Views", value: "12.4K", change: "+18%", icon: <Eye size={18} /> },
                  { label: "Subscribers", value: "2,847", change: "+124", icon: <Users size={18} /> },
                  { label: "Avg Read Time", value: "4.2m", change: "Optimal", icon: <Clock size={18} /> },
                ].map((stat, i) => (
                  <motion.div key={stat.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/20 transition-colors group">
                    <div className="flex items-center justify-between mb-3">
                      <span className="p-2 rounded-xl bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">{stat.icon}</span>
                      <span className="flex items-center gap-1 text-[10px] font-bold text-green-500"><TrendingUp size={10} />{stat.change}</span>
                    </div>
                    <p className="text-3xl font-black text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Views Chart */}
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="rounded-2xl bg-card border border-border/50 p-5">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2"><BarChart3 size={16} className="text-primary" /> Weekly Views</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <AreaChart data={viewsData}>
                    <defs>
                      <linearGradient id="cmsGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
                    <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }} />
                    <Area type="monotone" dataKey="views" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#cmsGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Posts Table */}
                <div className="lg:col-span-2 rounded-2xl bg-card border border-border/50 overflow-hidden">
                  <div className="flex items-center justify-between p-4 border-b border-border/50">
                    <h3 className="font-bold text-foreground">Recent Posts</h3>
                    <Button size="sm" className="rounded-xl gap-1 text-xs" onClick={() => { setShowEditor(true); setEditorTitle(""); setEditorContent(""); }}><Plus size={12} /> New Post</Button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-[10px] text-muted-foreground border-b border-border/30 uppercase tracking-wider">
                          <th className="text-left p-4">Title</th>
                          <th className="text-left p-4 hidden sm:table-cell">Category</th>
                          <th className="text-left p-4">Status</th>
                          <th className="text-left p-4 hidden md:table-cell">Views</th>
                          <th className="text-left p-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {posts.map((post, i) => (
                          <motion.tr key={post.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="border-b border-border/20 last:border-0 hover:bg-muted/30 transition-colors">
                            <td className="p-4"><p className="font-bold text-foreground text-xs">{post.title}</p><p className="text-[10px] text-muted-foreground mt-0.5">{post.date}</p></td>
                            <td className="p-4 hidden sm:table-cell"><span className="px-2 py-1 rounded-lg bg-muted/50 text-[10px] font-bold">{post.category}</span></td>
                            <td className="p-4">
                              <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${post.status === "Published" ? "bg-green-500/10 text-green-500" : post.status === "Draft" ? "bg-muted text-muted-foreground" : "bg-yellow-500/10 text-yellow-500"}`}>{post.status}</span>
                            </td>
                            <td className="p-4 text-muted-foreground text-xs hidden md:table-cell">{post.views.toLocaleString()}</td>
                            <td className="p-4">
                              <div className="flex items-center gap-0.5">
                                <Button variant="ghost" size="icon" className="h-7 w-7"><Eye size={12} /></Button>
                                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => { setShowEditor(true); setEditorTitle(post.title); setEditorContent(`Content of "${post.title}"...`); }}><PenLine size={12} /></Button>
                                <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => toast({ title: "Post deleted", description: post.title })}><Trash2 size={12} /></Button>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Activity Feed */}
                <div className="rounded-2xl bg-card border border-border/50 p-5">
                  <h3 className="font-bold text-foreground mb-4">Recent Activity</h3>
                  <div className="space-y-4">
                    {recentActivity.map((activity, i) => (
                      <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="flex items-start gap-3 group cursor-pointer">
                        <span className="p-1.5 rounded-lg bg-muted/50 mt-0.5">{activity.icon}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-foreground"><span className="font-bold">{activity.action}</span></p>
                          <p className="text-[10px] text-muted-foreground truncate">{activity.title}</p>
                          <p className="text-[10px] text-muted-foreground/60">{activity.time}</p>
                        </div>
                        <ChevronRight size={12} className="text-muted-foreground/30 group-hover:text-primary transition-colors mt-1" />
                      </motion.div>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t border-border/30">
                    <h4 className="font-bold text-foreground text-xs mb-3">Quick Actions</h4>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full rounded-xl justify-start gap-2 text-xs" onClick={() => { setShowEditor(true); setEditorTitle(""); setEditorContent(""); }}><Plus size={12} /> New Post</Button>
                      <Button variant="outline" size="sm" className="w-full rounded-xl justify-start gap-2 text-xs"><Image size={12} /> Upload Media</Button>
                      <Button variant="outline" size="sm" className="w-full rounded-xl justify-start gap-2 text-xs"><BarChart3 size={12} /> View Analytics</Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center py-6">
                <p className="text-muted-foreground text-sm">Demo project by <span className="text-primary font-bold">Karim Mohamed Ragab</span></p>
                <Link to="/#projects" className="text-primary text-sm font-bold hover:underline inline-flex items-center gap-1 mt-1"><ArrowLeft size={12} /> Back to Portfolio</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CMSPlatform;