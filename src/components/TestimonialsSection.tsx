import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, MessageSquareQuote, Users, Plus, Send, X, Loader2, Trash2, Shield, TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Review {
  id: string;
  name: string;
  role: string | null;
  text: string;
  stars: number;
  created_at: string;
}

const TestimonialsSection = () => {
  const { t, lang } = useLanguage();
  const { toast } = useToast();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", role: "", text: "", stars: 5 });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [adminPassword, setAdminPassword] = useState("");
  const [deleting, setDeleting] = useState(false);

  const fetchReviews = async () => {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setReviews(data);
    setLoading(false);
  };

  useEffect(() => { fetchReviews(); }, []);

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.text.trim()) return;
    setSubmitting(true);
    const { error } = await supabase.from("reviews").insert({
      name: form.name.trim().slice(0, 100),
      role: form.role.trim().slice(0, 100) || null,
      text: form.text.trim().slice(0, 500),
      stars: form.stars,
    });
    if (error) {
      toast({ title: lang === "ar" ? "حدث خطأ" : "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: lang === "ar" ? "شكراً لك!" : "Thank you!", description: lang === "ar" ? "تم إرسال تقييمك بنجاح" : "Your review has been submitted" });
      setForm({ name: "", role: "", text: "", stars: 5 });
      setShowForm(false);
      fetchReviews();
    }
    setSubmitting(false);
  };

  const handleDelete = async () => {
    if (!deleteTarget || !adminPassword.trim()) return;
    setDeleting(true);
    try {
      const { data, error } = await supabase.functions.invoke("delete-review", {
        body: { reviewId: deleteTarget, password: adminPassword },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      toast({ title: lang === "ar" ? "تم الحذف" : "Deleted", description: lang === "ar" ? "تم حذف التقييم بنجاح" : "Review deleted successfully" });
      setDeleteTarget(null);
      setAdminPassword("");
      fetchReviews();
    } catch (e: any) {
      toast({ title: lang === "ar" ? "خطأ" : "Error", description: e.message || "Failed to delete", variant: "destructive" });
    }
    setDeleting(false);
  };

  const avgStars = reviews.length > 0 ? (reviews.reduce((a, r) => a + r.stars, 0) / reviews.length).toFixed(1) : "0";

  return (
    <section id="testimonials" className="section-padding relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-secondary/5 blur-[200px]" />
      </div>
      <div className="container mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neon-gold/8 border border-neon-gold/15 text-neon-gold text-xs font-bold mb-4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
          >
            <Users size={12} />
            {lang === "ar" ? "ماذا يقولون" : "What They Say"}
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-gradient-neon mb-3">
            {t("testimonials.title")}
          </h2>
          <div className="section-header-line" />
        </motion.div>

        {/* Stats Bar */}
        {reviews.length > 0 && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center justify-center gap-6 mb-10"
          >
            <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-card border border-border/30">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={14} className={s <= Math.round(Number(avgStars)) ? "text-neon-gold fill-neon-gold" : "text-muted/30"} />
                ))}
              </div>
              <span className="text-lg font-black text-foreground">{avgStars}</span>
              <span className="text-xs text-muted-foreground font-medium">
                {lang === "ar" ? "متوسط التقييم" : "avg rating"}
              </span>
            </div>
            <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-card border border-border/30">
              <TrendingUp size={16} className="text-primary" />
              <span className="text-lg font-black text-foreground">{reviews.length}</span>
              <span className="text-xs text-muted-foreground font-medium">
                {lang === "ar" ? "تقييم" : "reviews"}
              </span>
            </div>
          </motion.div>
        )}

        {/* Add Review Button */}
        <div className="flex justify-center mb-10">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button onClick={() => setShowForm(true)} className="rounded-2xl px-8 h-14 gap-3 text-base font-bold shadow-lg">
              <Plus size={18} />
              {lang === "ar" ? "أضف تقييمك" : "Add Your Review"}
            </Button>
          </motion.div>
        </div>

        {/* Review Form Modal */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
              onClick={() => setShowForm(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-3xl bg-card border border-border/50 p-7 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <MessageSquareQuote size={18} className="text-primary" />
                    </div>
                    <h3 className="text-lg font-black text-foreground">
                      {lang === "ar" ? "أضف تقييمك" : "Add Your Review"}
                    </h3>
                  </div>
                  <button onClick={() => setShowForm(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                    <X size={20} />
                  </button>
                </div>
                <div className="space-y-4">
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={lang === "ar" ? "اسمك *" : "Your Name *"} maxLength={100} className="w-full rounded-xl bg-muted/50 border border-border/50 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors" />
                  <input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder={lang === "ar" ? "منصبك / شركتك (اختياري)" : "Your Role / Company (optional)"} maxLength={100} className="w-full rounded-xl bg-muted/50 border border-border/50 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors" />
                  <textarea value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} placeholder={lang === "ar" ? "اكتب تقييمك هنا... *" : "Write your review here... *"} maxLength={500} rows={4} className="w-full rounded-xl bg-muted/50 border border-border/50 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 resize-none transition-colors" />
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground font-medium">{lang === "ar" ? "التقييم" : "Rating"}</p>
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <motion.button key={s} onClick={() => setForm({ ...form, stars: s })} whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                          <Star size={28} className={`cursor-pointer transition-all duration-200 ${s <= form.stars ? "text-neon-gold fill-neon-gold drop-shadow-sm" : "text-muted/30 hover:text-muted/50"}`} />
                        </motion.button>
                      ))}
                    </div>
                  </div>
                  <Button onClick={handleSubmit} disabled={!form.name.trim() || !form.text.trim() || submitting} className="w-full rounded-xl h-12 gap-2 font-bold text-base">
                    {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                    {lang === "ar" ? "إرسال التقييم" : "Submit Review"}
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {deleteTarget && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
              onClick={() => { setDeleteTarget(null); setAdminPassword(""); }}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm rounded-3xl bg-card border border-border/50 p-7 shadow-2xl"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                    <Shield size={18} className="text-destructive" />
                  </div>
                  <h3 className="text-lg font-black text-foreground">
                    {lang === "ar" ? "تأكيد الحذف" : "Confirm Delete"}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  {lang === "ar" ? "أدخل باسورد الأدمن لحذف هذا التقييم" : "Enter admin password to delete this review"}
                </p>
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder={lang === "ar" ? "باسورد الأدمن" : "Admin Password"}
                  className="w-full rounded-xl bg-muted/50 border border-border/50 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-destructive/50 mb-4 transition-colors"
                  onKeyDown={(e) => e.key === "Enter" && handleDelete()}
                />
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => { setDeleteTarget(null); setAdminPassword(""); }} className="flex-1 rounded-xl h-11">
                    {lang === "ar" ? "إلغاء" : "Cancel"}
                  </Button>
                  <Button variant="destructive" onClick={handleDelete} disabled={!adminPassword.trim() || deleting} className="flex-1 rounded-xl h-11 gap-2">
                    {deleting ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                    {lang === "ar" ? "حذف" : "Delete"}
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews Grid */}
        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 size={32} className="animate-spin text-muted-foreground" />
          </div>
        ) : reviews.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center py-20">
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
              <MessageSquareQuote size={56} className="mx-auto text-muted/20 mb-5" />
            </motion.div>
            <p className="text-muted-foreground text-base font-medium">
              {lang === "ar" ? "لا توجد تقييمات بعد. كن أول من يضيف تقييمه!" : "No reviews yet. Be the first to add yours!"}
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {reviews.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, type: "spring", stiffness: 100 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="rounded-3xl p-7 glass-card-hover relative overflow-hidden group"
              >
                {/* Delete button */}
                <button
                  onClick={() => setDeleteTarget(item.id)}
                  className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-xl hover:bg-destructive/10 text-muted-foreground hover:text-destructive z-20"
                  title={lang === "ar" ? "حذف (أدمن)" : "Delete (Admin)"}
                >
                  <Trash2 size={14} />
                </button>

                <MessageSquareQuote className="absolute top-5 right-5 text-primary/5 group-hover:text-primary/10 transition-colors" size={52} />

                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }, (_, j) => (
                    <Star key={j} size={15} className={j < item.stars ? "text-neon-gold fill-neon-gold" : "text-muted/30"} />
                  ))}
                </div>

                <p className="text-foreground/85 text-sm mb-7 leading-relaxed relative z-10 font-medium italic">
                  "{item.text}"
                </p>

                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-3">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-12 h-12 rounded-2xl bg-gradient-neon flex items-center justify-center text-sm font-black text-primary-foreground shadow-lg"
                    >
                      {item.name[0]?.toUpperCase()}
                    </motion.div>
                    <div>
                      <h6 className="font-black text-foreground text-sm">{item.name}</h6>
                      {item.role && <small className="text-muted-foreground font-semibold text-xs">{item.role}</small>}
                    </div>
                  </div>
                  <span className="text-[10px] text-muted-foreground/50 font-medium">
                    {new Date(item.created_at).toLocaleDateString()}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;
