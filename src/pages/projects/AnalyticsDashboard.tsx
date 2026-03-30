import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp, TrendingDown, Users, DollarSign, Eye, ShoppingCart, BarChart3, Activity, Download, RefreshCw, Globe, Clock, Zap, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line } from "recharts";

const revenueData = [
  { month: "Jan", revenue: 4200, users: 2100, orders: 180 },
  { month: "Feb", revenue: 5800, users: 2800, orders: 240 },
  { month: "Mar", revenue: 4900, users: 2400, orders: 200 },
  { month: "Apr", revenue: 7200, users: 3600, orders: 310 },
  { month: "May", revenue: 6800, users: 3200, orders: 280 },
  { month: "Jun", revenue: 8900, users: 4100, orders: 370 },
  { month: "Jul", revenue: 9200, users: 4500, orders: 400 },
  { month: "Aug", revenue: 10500, users: 5200, orders: 450 },
];

const weeklyData = [
  { day: "Mon", visits: 1200, conversions: 85 },
  { day: "Tue", visits: 1800, conversions: 120 },
  { day: "Wed", visits: 1500, conversions: 95 },
  { day: "Thu", visits: 2200, conversions: 150 },
  { day: "Fri", visits: 2800, conversions: 190 },
  { day: "Sat", visits: 1900, conversions: 130 },
  { day: "Sun", visits: 1100, conversions: 70 },
];

const categoryData = [
  { name: "Electronics", value: 35 },
  { name: "Fashion", value: 25 },
  { name: "Home", value: 20 },
  { name: "Sports", value: 12 },
  { name: "Books", value: 8 },
];

const COLORS = ["hsl(var(--primary))", "hsl(var(--secondary))", "hsl(var(--accent))", "hsl(var(--muted-foreground))", "hsl(var(--destructive))"];

const recentOrders = [
  { id: "#3201", customer: "Ahmed Ali", amount: "$234.00", status: "Completed", time: "2 min ago", product: "MacBook Pro" },
  { id: "#3200", customer: "Sara Mohamed", amount: "$189.50", status: "Processing", time: "15 min ago", product: "AirPods Pro" },
  { id: "#3199", customer: "Omar Hassan", amount: "$567.00", status: "Completed", time: "1 hr ago", product: "iPhone 15" },
  { id: "#3198", customer: "Nora Khalid", amount: "$92.00", status: "Pending", time: "2 hr ago", product: "Keyboard" },
  { id: "#3197", customer: "Youssef Adel", amount: "$445.00", status: "Completed", time: "3 hr ago", product: "iPad Air" },
  { id: "#3196", customer: "Layla Ahmed", amount: "$129.00", status: "Shipped", time: "4 hr ago", product: "Headphones" },
];

const topPages = [
  { page: "/products", views: "12,423", bounce: "32%", time: "4:32" },
  { page: "/checkout", views: "8,912", bounce: "18%", time: "6:15" },
  { page: "/categories", views: "6,234", bounce: "45%", time: "2:48" },
  { page: "/deals", views: "4,891", bounce: "28%", time: "3:56" },
];

const conversionData = [
  { week: "W1", rate: 3.2 }, { week: "W2", rate: 3.8 }, { week: "W3", rate: 4.1 },
  { week: "W4", rate: 3.6 }, { week: "W5", rate: 4.5 }, { week: "W6", rate: 5.2 },
  { week: "W7", rate: 4.8 }, { week: "W8", rate: 5.6 },
];

// Animated counter hook
const useCounter = (end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);
  return count;
};

const StatCard = ({ label, value, change, up, icon, sub }: { label: string; value: string; change: string; up: boolean; icon: React.ReactNode; sub: string }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/20 transition-all group hover:shadow-lg hover:shadow-primary/5">
    <div className="flex items-center justify-between mb-3">
      <span className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">{icon}</span>
      <span className={`flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-lg ${up ? "text-green-500 bg-green-500/10" : "text-destructive bg-destructive/10"}`}>
        {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}{change}
      </span>
    </div>
    <p className="text-3xl font-black text-foreground">{value}</p>
    <p className="text-[10px] text-muted-foreground mt-1">{sub}</p>
  </motion.div>
);

const AnalyticsDashboard = () => {
  const [timeRange, setTimeRange] = useState("This Month");
  const activeUsers = useCounter(847, 2000);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/#projects"><Button variant="ghost" size="icon"><ArrowLeft size={20} /></Button></Link>
            <div>
              <h1 className="text-xl font-black"><span className="text-primary">📊</span> DataPulse</h1>
              <p className="text-[10px] text-muted-foreground">Real-time analytics dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-muted/50 border border-border/30">
              {["Today", "This Week", "This Month"].map(t => (
                <button key={t} onClick={() => setTimeRange(t)} className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${timeRange === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{t}</button>
              ))}
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-green-500/10 border border-green-500/20">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-green-500 font-bold">{activeUsers} online</span>
            </div>
            <Button variant="ghost" size="icon"><RefreshCw size={16} /></Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Revenue" value="$48,200" change="+12.5%" up={true} icon={<DollarSign size={18} />} sub="vs last month" />
          <StatCard label="Active Users" value="12,849" change="+8.2%" up={true} icon={<Users size={18} />} sub="currently active" />
          <StatCard label="Page Views" value="284K" change="+23.1%" up={true} icon={<Eye size={18} />} sub="this month" />
          <StatCard label="Orders" value="1,429" change="-2.4%" up={false} icon={<ShoppingCart size={18} />} sub="vs last month" />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2 p-5 rounded-2xl bg-card border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-foreground flex items-center gap-2"><Activity size={16} className="text-primary" /> Revenue Overview</h3>
              <Button variant="ghost" size="sm" className="text-xs gap-1"><Download size={12} /> Export</Button>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} /><stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} /></linearGradient>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.2} /><stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }} />
                <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
                <Area type="monotone" dataKey="users" stroke="hsl(var(--secondary))" fillOpacity={1} fill="url(#colorUsers)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="p-5 rounded-2xl bg-card border border-border/50">
            <h3 className="font-bold text-foreground flex items-center gap-2 mb-4"><BarChart3 size={16} className="text-primary" /> Categories</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={45} outerRadius={80} paddingAngle={4} dataKey="value">
                  {categoryData.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {categoryData.map((cat, i) => (
                <div key={cat.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} /><span className="text-xs text-foreground font-medium">{cat.name}</span></div>
                  <span className="text-xs text-muted-foreground font-bold">{cat.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Weekly + Conversion + Top Pages */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="p-5 rounded-2xl bg-card border border-border/50">
            <h3 className="font-bold text-foreground flex items-center gap-2 mb-4"><Globe size={16} className="text-primary" /> Weekly Traffic</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="visits" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                <Bar dataKey="conversions" fill="hsl(var(--secondary))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="p-5 rounded-2xl bg-card border border-border/50">
            <h3 className="font-bold text-foreground flex items-center gap-2 mb-4"><TrendingUp size={16} className="text-primary" /> Conversion Rate</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={conversionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} unit="%" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }} />
                <Line type="monotone" dataKey="rate" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ fill: "hsl(var(--primary))", r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="p-5 rounded-2xl bg-card border border-border/50">
            <h3 className="font-bold text-foreground flex items-center gap-2 mb-4"><Zap size={16} className="text-primary" /> Top Pages</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-4 text-[10px] text-muted-foreground font-bold uppercase tracking-wider pb-2 border-b border-border/30">
                <span>Page</span><span>Views</span><span>Bounce</span><span>Avg Time</span>
              </div>
              {topPages.map((page, i) => (
                <motion.div key={page.page} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + i * 0.1 }} className="grid grid-cols-4 text-xs items-center py-2 hover:bg-muted/30 rounded-lg px-1 transition-colors">
                  <span className="font-bold text-foreground">{page.page}</span>
                  <span className="text-muted-foreground">{page.views}</span>
                  <span className="text-muted-foreground">{page.bounce}</span>
                  <span className="text-muted-foreground flex items-center gap-1"><Clock size={10} />{page.time}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recent Orders */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="p-5 rounded-2xl bg-card border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-foreground">Recent Orders</h3>
            <Button variant="ghost" size="sm" className="text-xs">View All <ArrowUpRight size={12} /></Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-muted-foreground text-[10px] border-b border-border/30 uppercase tracking-wider">
                  <th className="text-left pb-3">Order</th><th className="text-left pb-3">Customer</th><th className="text-left pb-3 hidden sm:table-cell">Product</th><th className="text-left pb-3">Amount</th><th className="text-left pb-3">Status</th><th className="text-left pb-3 hidden md:table-cell">Time</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-border/20 last:border-0 hover:bg-muted/20 transition-colors">
                    <td className="py-3 font-bold text-primary text-xs">{order.id}</td>
                    <td className="py-3 text-foreground text-xs">{order.customer}</td>
                    <td className="py-3 text-muted-foreground text-xs hidden sm:table-cell">{order.product}</td>
                    <td className="py-3 font-bold text-foreground text-xs">{order.amount}</td>
                    <td className="py-3"><span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${order.status === "Completed" ? "bg-green-500/10 text-green-500" : order.status === "Processing" ? "bg-primary/10 text-primary" : order.status === "Shipped" ? "bg-secondary/10 text-secondary" : "bg-yellow-500/10 text-yellow-500"}`}>{order.status}</span></td>
                    <td className="py-3 text-muted-foreground text-[10px] hidden md:table-cell">{order.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="text-center py-4">
          <p className="text-muted-foreground text-sm">Demo project by <span className="text-primary font-bold">Karim Mohamed Ragab</span></p>
          <Link to="/#projects" className="text-primary text-sm font-bold hover:underline inline-flex items-center gap-1 mt-1"><ArrowLeft size={12} /> Back to Portfolio</Link>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;