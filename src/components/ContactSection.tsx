import { motion } from "framer-motion";
import { MessageCircle, MapPin, User, Mail, Send, Phone, Zap, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";

const ContactSection = () => {
  const { t, lang } = useLanguage();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Name: ${formData.name}%0AEmail: ${formData.email}%0AMessage: ${formData.message}`;
    window.open(`https://wa.me/201040513621?text=${whatsappMessage}`, "_blank");
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-card/20 via-transparent to-card/20" />
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/8 border border-primary/15 text-primary text-xs font-bold mb-4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
          >
            <Sparkles size={12} />
            {lang === "ar" ? "تواصل معي" : "Get in Touch"}
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-gradient-neon mb-3">
            {t("contact.title")}
          </h2>
          <div className="section-header-line" />
        </motion.div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ x: -25, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <Zap className="text-primary" size={24} />
              <p className="text-xl md:text-2xl font-black text-foreground">{t("contact.ready")}</p>
            </div>
            <p className="text-muted-foreground leading-relaxed text-base">
              {t("contact.readyDesc") || t("contact.ready")}
            </p>

            <div className="space-y-3">
              {[
                { icon: Phone, text: "01040513621", color: "primary" },
                { icon: MapPin, text: t("contact.location"), color: "accent" },
                { icon: User, text: t("hero.name"), color: "secondary" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ x: -15, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-3 p-4 rounded-xl glass-card-hover cursor-default"
                >
                  <div className={`p-2.5 rounded-lg bg-${item.color}/8`}>
                    <item.icon size={18} className={`text-${item.color}`} />
                  </div>
                  <span className="text-foreground font-bold text-sm">{item.text}</span>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="https://wa.me/201040513621"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-neon text-primary-foreground font-bold text-base glow-cyan"
            >
              <MessageCircle size={20} />
              {t("contact.whatsapp")}
            </motion.a>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ x: 25, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl glass-card-premium p-7 md:p-8 space-y-5 relative overflow-hidden"
          >
            <div className="relative z-10 space-y-5">
              {[
                { icon: User, label: t("contact.nameLabel") || (lang === "ar" ? "الاسم" : "Name"), type: "text", key: "name" as const },
                { icon: Mail, label: t("contact.emailLabel") || (lang === "ar" ? "البريد" : "Email"), type: "email", key: "email" as const },
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-xs font-bold text-foreground/70 mb-2 block flex items-center gap-2">
                    <field.icon size={12} className="text-primary" />
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    value={formData[field.key]}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                    className="w-full px-5 py-3.5 rounded-xl bg-background/40 border border-border/40 focus:border-primary/40 focus:ring-2 focus:ring-primary/15 outline-none text-foreground transition-all font-medium text-sm"
                    required
                  />
                </div>
              ))}
              <div>
                <label className="text-xs font-bold text-foreground/70 mb-2 block flex items-center gap-2">
                  <MessageCircle size={12} className="text-primary" />
                  {t("contact.messageLabel") || (lang === "ar" ? "الرسالة" : "Message")}
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-xl bg-background/40 border border-border/40 focus:border-primary/40 focus:ring-2 focus:ring-primary/15 outline-none text-foreground transition-all resize-none font-medium text-sm"
                  required
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-3.5 rounded-xl bg-gradient-neon text-primary-foreground font-bold text-base flex items-center justify-center gap-2.5 glow-cyan"
              >
                <Send size={18} />
                {t("contact.send") || (lang === "ar" ? "إرسال" : "Send Message")}
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
