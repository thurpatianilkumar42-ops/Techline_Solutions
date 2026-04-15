import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_INFO } from "@/types";
import {
  CheckCircle,
  ChevronDown,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Twitter,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Ripple VFX ───────────────────────────────────────────────────────────────

function handleRipple(e: React.MouseEvent<HTMLElement>) {
  const btn = e.currentTarget;
  const span = document.createElement("span");
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  span.style.cssText = `position:absolute;width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px;background:rgba(99,102,241,0.2);border-radius:50%;transform:scale(0);animation:ripple 0.6s linear;pointer-events:none;z-index:10`;
  btn.style.position = "relative";
  btn.style.overflow = "hidden";
  btn.appendChild(span);
  setTimeout(() => span.remove(), 700);
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const SERVICES = [
  "Website Development",
  "Mobile App Development",
  "SEO & Digital Marketing",
  "E-Commerce Development",
  "Custom Software",
  "Cloud & Hosting",
  "IT Consulting",
  "Other",
];

const SOCIAL_LINKS = [
  { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Twitter, label: "Twitter / X", href: "https://twitter.com" },
];

const WHATSAPP_URL = `https://wa.me/${CONTACT_INFO.whatsapp}`;

// ─── Info Card ────────────────────────────────────────────────────────────────

function InfoCard({
  icon: Icon,
  label,
  value,
  href,
  delay = 0,
  color = "#4f46e5",
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
  delay?: number;
  color?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.42, delay }}
      onClick={handleRipple}
      className="flex items-start gap-3 p-4 rounded-xl bg-white cursor-pointer relative overflow-hidden"
      style={{
        boxShadow:
          "0 2px 10px -2px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.04)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          `0 8px 24px -4px ${color}20`;
        (e.currentTarget as HTMLDivElement).style.transform =
          "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 2px 10px -2px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.04)";
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
      }}
    >
      <div
        className="p-2.5 rounded-lg shrink-0"
        style={{ background: `${color}15` }}
      >
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="text-slate-700 font-medium hover:text-indigo-600 transition-colors duration-200 break-all text-sm"
          >
            {value}
          </a>
        ) : (
          <p className="text-slate-700 font-medium break-words text-sm">
            {value}
          </p>
        )}
      </div>
    </motion.div>
  );
}

// ─── Map Placeholder ──────────────────────────────────────────────────────────

function MapPlaceholder() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="relative rounded-2xl overflow-hidden h-52"
      style={{ boxShadow: "0 4px 20px -4px rgba(0,0,0,0.1)" }}
    >
      <iframe
        title="Techline Solutions - Sangareddy, Telangana"
        src="https://maps.google.com/maps?q=Sangareddy+bypass+502296+Telangana&t=&z=14&ie=UTF8&iwloc=&output=embed"
        className="w-full h-full border-0"
        loading="lazy"
        allowFullScreen
      />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-white/40 via-transparent to-transparent" />
      <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-sm border border-slate-100">
        <MapPin className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
        <span className="text-xs font-semibold text-slate-700">
          Sangareddy, Telangana 502296
        </span>
      </div>
    </motion.div>
  );
}

// ─── Contact Form ─────────────────────────────────────────────────────────────

type FormValues = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};
const EMPTY_FORM: FormValues = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

function ContactForm() {
  const [form, setForm] = useState<FormValues>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function set(field: keyof FormValues, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const subject = encodeURIComponent(
      `[Techline Solutions] ${form.service || "Enquiry"} – ${form.name}`,
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\n\nMessage:\n${form.message}`,
    );
    await new Promise((r) => setTimeout(r, 800));
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitting(false);
    setSubmitted(true);
    toast.success("Email client opened! We'll reply within 4 hours.", {
      duration: 5000,
    });
  }

  const isValid =
    form.name.trim() &&
    form.email.trim() &&
    form.service &&
    form.message.trim();

  return (
    <motion.div
      initial={{ opacity: 0, x: 28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className="bg-white rounded-2xl p-6 md:p-8 relative overflow-hidden"
      style={{
        boxShadow:
          "0 8px 32px -8px rgba(79,70,229,0.15), 0 0 0 1px rgba(79,70,229,0.06)",
      }}
    >
      {/* blue glow */}
      <div
        className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, #818cf8, transparent)" }}
      />

      <h2 className="text-xl font-display font-bold text-slate-800 mb-1 relative">
        Send Us a Message
      </h2>
      <p className="text-sm text-slate-500 mb-6 relative">
        Fill in the details — we'll respond within 24 hours.
      </p>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center text-center gap-4 py-10"
            data-ocid="contact.form.success_state"
          >
            <CheckCircle className="w-12 h-12 text-[#25D366]" />
            <h3 className="text-lg font-display font-bold text-slate-800">
              Message Ready!
            </h3>
            <p className="text-slate-500 text-sm max-w-xs">
              Your email client has been opened. Or reach us instantly on
              WhatsApp.
            </p>
            <div className="flex gap-3 flex-wrap justify-center mt-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleRipple}
                className="relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] text-white font-semibold text-sm"
                data-ocid="contact.form.whatsapp_button"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm(EMPTY_FORM);
                }}
                className="relative overflow-hidden px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-500 hover:text-slate-800 hover:border-indigo-300 transition-colors duration-200"
                data-ocid="contact.form.reset_button"
              >
                Send Another
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-4 relative"
            data-ocid="contact.form"
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label
                  htmlFor="cf-name"
                  className="text-[10px] font-bold uppercase tracking-widest text-slate-400"
                >
                  Full Name *
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <Input
                    id="cf-name"
                    placeholder="Anil Kumar"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    required
                    className="pl-9 bg-slate-50 border-slate-200 h-10 focus:border-indigo-400 focus:ring-indigo-400/20 text-slate-800"
                    data-ocid="contact.name_input"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="cf-email"
                  className="text-[10px] font-bold uppercase tracking-widest text-slate-400"
                >
                  Email Address *
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <Input
                    id="cf-email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    required
                    className="pl-9 bg-slate-50 border-slate-200 h-10 focus:border-indigo-400 text-slate-800"
                    data-ocid="contact.email_input"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label
                  htmlFor="cf-phone"
                  className="text-[10px] font-bold uppercase tracking-widest text-slate-400"
                >
                  Phone Number
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <Input
                    id="cf-phone"
                    type="tel"
                    placeholder="+91 83330 66784"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    className="pl-9 bg-slate-50 border-slate-200 h-10 focus:border-indigo-400 text-slate-800"
                    data-ocid="contact.phone_input"
                  />
                </div>
              </div>
              <div className="space-y-1.5 relative">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Service Required *
                </Label>
                <select
                  value={form.service}
                  onChange={(e) => set("service", e.target.value)}
                  required
                  className="w-full h-10 px-3 rounded-md bg-slate-50 border border-slate-200 text-sm text-slate-700 focus:outline-none focus:border-indigo-400 transition-colors duration-200 appearance-none"
                  data-ocid="contact.service_select"
                  style={{ backgroundImage: "none" }}
                >
                  <option value="">Select a service…</option>
                  {SERVICES.map((svc) => (
                    <option key={svc} value={svc}>
                      {svc}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 bottom-2.5 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="cf-message"
                className="text-[10px] font-bold uppercase tracking-widest text-slate-400"
              >
                Message / Project Description *
              </Label>
              <Textarea
                id="cf-message"
                placeholder="Tell us about your project, timeline, and requirements…"
                value={form.message}
                onChange={(e) => set("message", e.target.value)}
                required
                rows={4}
                className="bg-slate-50 border-slate-200 resize-none focus:border-indigo-400 text-slate-700"
                data-ocid="contact.message_textarea"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <motion.button
                type="submit"
                disabled={!isValid || submitting}
                whileHover={{ scale: isValid ? 1.02 : 1 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) =>
                  handleRipple(e as unknown as React.MouseEvent<HTMLElement>)
                }
                className="relative overflow-hidden flex-1 flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: "linear-gradient(135deg, #4f46e5, #0ea5e9)",
                }}
                data-ocid="contact.form.submit_button"
              >
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </motion.button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleRipple}
                className="relative overflow-hidden flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] text-white font-semibold text-sm hover:bg-[#20C05C] transition-colors duration-200"
                data-ocid="contact.form.whatsapp_alt_button"
              >
                <MessageCircle className="w-4 h-4" /> Chat Instead
              </a>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Quick Contact Section ────────────────────────────────────────────────────

function QuickContactSection() {
  return (
    <section
      className="py-14"
      style={{ background: "#f0f4ff" }}
      data-ocid="contact.quick.section"
    >
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.48 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl font-display font-bold text-slate-800 mb-2">
            Reach Us Instantly
          </h2>
          <p className="text-slate-500 text-sm">
            Pick your preferred channel — we respond quickly across all of them.
          </p>
        </motion.div>
        <div className="flex flex-wrap justify-center gap-3">
          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0 }}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRipple}
            className="relative overflow-hidden flex items-center gap-3 px-7 py-3.5 rounded-2xl font-bold text-base bg-[#25D366] text-white shadow-lg"
            data-ocid="contact.quick.whatsapp_button"
          >
            <MessageCircle className="w-5 h-5" /> WhatsApp Us Now
          </motion.a>
          <motion.a
            href={`mailto:${CONTACT_INFO.email}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRipple}
            className="relative overflow-hidden flex items-center gap-3 px-7 py-3.5 rounded-2xl font-bold text-base text-white shadow-lg"
            style={{ background: "linear-gradient(135deg, #4f46e5, #0ea5e9)" }}
            data-ocid="contact.quick.email_button"
          >
            <Mail className="w-5 h-5" /> Email Us
          </motion.a>
          <motion.a
            href={`tel:+91${CONTACT_INFO.phone}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRipple}
            className="relative overflow-hidden flex items-center gap-3 px-7 py-3.5 rounded-2xl font-bold text-base bg-white text-slate-700 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600 transition-all duration-200"
            data-ocid="contact.quick.call_button"
          >
            <Phone className="w-5 h-5" /> Call Us
          </motion.a>
        </div>
      </div>
    </section>
  );
}

// ─── Bottom CTA ───────────────────────────────────────────────────────────────

function BottomCTA() {
  const consultMsg = encodeURIComponent(
    "Hi Techline Solutions! I'd like to book a free 15-minute consultation.",
  );
  return (
    <section
      className="py-16 bg-white relative overflow-hidden"
      data-ocid="contact.cta.section"
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #4f46e5, transparent)" }}
      />
      <div className="max-w-3xl mx-auto px-6 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-5 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest bg-indigo-50 text-indigo-600 border-indigo-100">
            Free Consultation
          </Badge>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-800 mb-4">
            Not sure where to start?
          </h2>
          <p className="text-lg text-slate-500 mb-10 max-w-xl mx-auto">
            Schedule a free 15-minute consultation call with our team. We'll
            understand your goals and suggest the best technology solution — no
            commitment needed.
          </p>
          <motion.a
            href={`${WHATSAPP_URL}?text=${consultMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRipple}
            className="relative overflow-hidden inline-flex items-center gap-3 px-10 py-4 rounded-2xl font-bold text-lg bg-[#25D366] text-white shadow-lg animate-whatsapp"
            data-ocid="contact.cta.book_button"
          >
            <MessageCircle className="w-6 h-6" />
            Book Free Consultation
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function ContactPage() {
  return (
    <div
      className="pt-24 pb-0 page-enter"
      style={{ background: "#f8fafc" }}
      data-ocid="contact.page"
    >
      {/* Hero */}
      <section
        className="relative overflow-hidden py-16 md:py-24"
        style={{
          background:
            "linear-gradient(135deg, #ffffff 0%, #f0f4ff 50%, #e8f0fe 100%)",
        }}
        data-ocid="contact.hero.section"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-12 left-1/4 h-56 w-56 rounded-full opacity-40 blur-3xl"
            style={{
              background: "radial-gradient(circle, #818cf8, transparent)",
            }}
          />
          <div
            className="absolute top-8 right-1/4 h-48 w-48 rounded-full opacity-30 blur-3xl"
            style={{
              background: "radial-gradient(circle, #38bdf8, transparent)",
            }}
          />
          <div
            className="absolute top-10 right-12 w-9 h-9 rounded-xl opacity-20 animate-bounce"
            style={{
              background: "linear-gradient(135deg, #4f46e5, #818cf8)",
              animationDuration: "3s",
            }}
          />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Badge className="mb-5 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest bg-indigo-50 text-indigo-600 border-indigo-100">
              Contact Us
            </Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-extrabold text-slate-800 mb-5 leading-tight"
          >
            Get In{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
              Touch
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="text-lg text-slate-500 max-w-2xl mx-auto"
          >
            Ready to start your project? Let's talk about your goals and how we
            can help you build something exceptional.
          </motion.p>
        </div>
      </section>

      {/* Main two-column layout */}
      <section
        className="py-12"
        style={{ background: "#f8fafc" }}
        data-ocid="contact.main.section"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left: Info */}
            <div className="space-y-3">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.42 }}
              >
                <h2 className="text-xl font-display font-bold text-slate-800 mb-1">
                  Contact Information
                </h2>
                <p className="text-sm text-slate-500">
                  Reach us through any of the channels below.
                </p>
              </motion.div>

              <div className="grid grid-cols-2 gap-2">
                <InfoCard
                  icon={Mail}
                  label="Email"
                  value={CONTACT_INFO.email}
                  href={`mailto:${CONTACT_INFO.email}`}
                  delay={0.04}
                  color="#4f46e5"
                />
                <InfoCard
                  icon={Phone}
                  label="Phone"
                  value={`+91 ${CONTACT_INFO.phone}`}
                  href={`tel:+91${CONTACT_INFO.phone}`}
                  delay={0.08}
                  color="#0ea5e9"
                />
                <InfoCard
                  icon={MessageCircle}
                  label="WhatsApp"
                  value="Chat with us"
                  href={WHATSAPP_URL}
                  delay={0.12}
                  color="#25D366"
                />
                <InfoCard
                  icon={MapPin}
                  label="Address"
                  value={CONTACT_INFO.address}
                  delay={0.16}
                  color="#f59e0b"
                />
                <InfoCard
                  icon={User}
                  label="CEO"
                  value={CONTACT_INFO.ceo}
                  delay={0.2}
                  color="#8b5cf6"
                />
                <InfoCard
                  icon={Clock}
                  label="Hours"
                  value="Mon–Sat, 9 AM – 6 PM"
                  delay={0.24}
                  color="#ec4899"
                />
              </div>

              {/* Social */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.42, delay: 0.28 }}
              >
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                  Follow Us
                </p>
                <div className="flex gap-2">
                  {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      whileHover={{ scale: 1.12, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleRipple}
                      className="relative overflow-hidden p-2.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 hover:text-indigo-600 text-slate-500 transition-all duration-200"
                      data-ocid={`contact.social.${label.toLowerCase().split(" ")[0]}_link`}
                    >
                      <Icon className="w-4 h-4" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>

              <MapPlaceholder />
            </div>

            {/* Right: Form */}
            <ContactForm />
          </div>
        </div>
      </section>

      <QuickContactSection />
      <BottomCTA />
    </div>
  );
}
