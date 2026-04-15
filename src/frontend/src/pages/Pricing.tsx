import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import {
  Check,
  Globe,
  MessageCircle,
  Palette,
  ShoppingCart,
  Smartphone,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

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

// ─── CountUp ──────────────────────────────────────────────────────────────────

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

// ─── Types ─────────────────────────────────────────────────────────────────────

interface PricingPlan {
  name: string;
  price: string;
  suffix?: string;
  features: string[];
  featured?: boolean;
  badge?: string;
}

interface Subsection {
  label: string;
  plans: PricingPlan[];
}

interface PricingSection {
  id: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  subsections?: Subsection[];
  plans?: PricingPlan[];
  addons?: { label: string; price: string }[];
}

// ─── Data ──────────────────────────────────────────────────────────────────────

const sections: PricingSection[] = [
  {
    id: "website",
    icon: <Globe className="w-6 h-6" />,
    title: "Website Development",
    subtitle: "Professional websites tailored for your business needs.",
    subsections: [
      {
        label: "Single Landing Page",
        plans: [
          {
            name: "Landing Page",
            price: "₹1,500",
            suffix: "/-",
            features: [
              "Single Page Website",
              "Mobile Friendly Design",
              "Floating WhatsApp Chat Icon",
            ],
          },
        ],
      },
      {
        label: "Professional Websites",
        plans: [
          {
            name: "Basic Website",
            price: "₹2,500",
            suffix: "/-",
            features: [
              "3 Page Website",
              "Home + Service + Contact/About",
              "Subdomain Included",
              "Dev + 1 Year Server",
              "Floating WhatsApp Chat Button",
              "Project Time: 7 Working Days",
              "Maintenance: ₹2,500/year",
            ],
          },
          {
            name: "Premium Website",
            price: "₹5,000",
            suffix: "/-",
            featured: true,
            badge: "Popular",
            features: [
              "5 Page Website",
              "Home / About / Services / Portfolio / Contact",
              ".in Domain (1 Year)",
              "2 Professional Email IDs",
              "Bug & Server Maintenance (1 Year)",
              "Floating WhatsApp Chat Button",
              "Project Time: 7 Working Days",
              "Maintenance: ₹2,500/year",
            ],
          },
        ],
      },
      {
        label: "E-Commerce Websites",
        plans: [
          {
            name: "Starter Store",
            price: "₹5,000",
            suffix: "/-",
            features: [
              "Subdomain Included",
              "User Friendly Interface",
              "Payment Gateway Integration",
              "Shipping Integration",
              "Home Page Banners",
              "AJAX Cart Checkout",
              "Bug & Server Maintenance (1 Year)",
              "Maintenance: ₹3,000/year",
              "All Legal Pages Included",
            ],
          },
          {
            name: "Advanced Store",
            price: "₹7,000",
            suffix: "/-",
            featured: true,
            badge: "Best Value",
            features: [
              ".in Domain (1 Year)",
              "Payment & Shipping Support",
              "Advertising Banners",
              "AJAX Cart Flow",
              "All Legal Pages",
              "Bug & Server Maintenance (1 Year)",
              "Maintenance: ₹3,000/year",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "app",
    icon: <Smartphone className="w-6 h-6" />,
    title: "Web & App Development",
    subtitle: "Scalable applications for your growing business.",
    plans: [
      {
        name: "E Commerce App",
        price: "₹30,000",
        suffix: "+",
        featured: true,
        badge: "Enterprise",
        features: [
          "Full E-Commerce Application",
          "Custom UI/UX Design",
          "Payment Gateway Integration",
          "Admin Dashboard",
          "Mobile Responsive",
          "Performance Optimized",
        ],
      },
    ],
    addons: [
      { label: "Extra Page (content based)", price: "₹500" },
      { label: "Chat Bot", price: "₹1,500" },
      { label: "Appointment Booking", price: "₹2,000" },
      { label: "Bulk Push Notifications", price: "₹1,500" },
      { label: "Business Email", price: "₹500/year" },
      { label: "Web App (Browser Download)", price: "₹3,000" },
    ],
  },
  {
    id: "marketing",
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Digital Marketing Services",
    subtitle: "Performance-driven marketing solutions to grow your business.",
    plans: [
      {
        name: "Only Maintenance",
        price: "₹3,000",
        suffix: "/Year",
        features: ["Profile Updates", "Regular Monitoring"],
      },
      {
        name: "Basic SEO Content",
        price: "₹5,000",
        suffix: "/Year",
        featured: true,
        badge: "Popular",
        features: [
          "2 SEO Contents per Month",
          "Keyword Optimized",
          "Local SEO Friendly",
        ],
      },
      {
        name: "Advanced SEO Content",
        price: "₹10,000",
        suffix: "/Year",
        badge: "Best Results",
        features: [
          "5 SEO Contents per Month",
          "High Ranking Focus",
          "Long-Term SEO Growth",
        ],
      },
    ],
  },
  {
    id: "other",
    icon: <Palette className="w-6 h-6" />,
    title: "Other Services & AI Solutions",
    subtitle:
      "Creative designs and smart automation to boost your brand presence.",
    subsections: [
      {
        label: "Design & Branding",
        plans: [
          {
            name: "Festival Poster Pack",
            price: "₹1,999",
            featured: true,
            badge: "Best Value",
            features: [
              "21 Festival Posters",
              "Custom Branding",
              "Social Media Ready",
            ],
          },
          {
            name: "Single Poster Design",
            price: "₹499",
            features: [
              "Custom Branded Design",
              "Social Media Ready",
              "High Resolution File",
            ],
          },
        ],
      },
      {
        label: "WhatsApp Business Automation",
        plans: [
          {
            name: "WhatsApp Business",
            price: "₹10,000",
            suffix: "/Year",
            featured: true,
            badge: "Automation",
            features: [
              "API Setup & Installation",
              "Business WhatsApp Integration",
              "Automated Messaging Support",
            ],
          },
        ],
      },
    ],
  },
];

// ─── Plan Card ────────────────────────────────────────────────────────────────

function PricingCard({ plan, index }: { plan: PricingPlan; index: number }) {
  const slug = plan.name.toLowerCase().replace(/\s+/g, "_");
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.42, delay: index * 0.09 }}
      className="h-full"
    >
      <div
        className="h-full flex flex-col relative overflow-hidden rounded-2xl"
        data-ocid={`pricing.plan_card.${slug}`}
        style={{
          background: plan.featured
            ? "linear-gradient(135deg, #4f46e5 0%, #0ea5e9 100%)"
            : "#ffffff",
          boxShadow: plan.featured
            ? "0 8px 32px -8px rgba(79,70,229,0.4), 0 0 0 1px rgba(79,70,229,0.2)"
            : "0 4px 16px -4px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)",
          transform: plan.featured ? "scale(1.03)" : "scale(1)",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.transform = plan.featured
            ? "scale(1.05) translateY(-4px)"
            : "scale(1.01) translateY(-4px)";
          (e.currentTarget as HTMLDivElement).style.boxShadow = plan.featured
            ? "0 20px 48px -8px rgba(79,70,229,0.5)"
            : "0 16px 40px -8px rgba(0,0,0,0.14)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.transform = plan.featured
            ? "scale(1.03)"
            : "scale(1)";
          (e.currentTarget as HTMLDivElement).style.boxShadow = plan.featured
            ? "0 8px 32px -8px rgba(79,70,229,0.4), 0 0 0 1px rgba(79,70,229,0.2)"
            : "0 4px 16px -4px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)";
        }}
      >
        {plan.featured && (
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full blur-3xl opacity-30"
              style={{ background: "white" }}
            />
          </div>
        )}

        <div className="p-5 pb-3">
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3
              className={`text-base font-display font-semibold leading-tight ${plan.featured ? "text-white" : "text-slate-800"}`}
            >
              {plan.name}
            </h3>
            {plan.badge && (
              <span
                className={`shrink-0 text-[10px] font-bold px-2 py-1 rounded-full ${plan.featured ? "bg-white/20 text-white border border-white/30" : "bg-indigo-50 text-indigo-600 border border-indigo-100"}`}
              >
                {plan.badge}
              </span>
            )}
          </div>
          <div className="flex items-baseline gap-1">
            <span
              className={`text-2xl font-display font-bold ${plan.featured ? "text-white" : "text-indigo-600"}`}
            >
              {plan.price}
            </span>
            {plan.suffix && (
              <span
                className={`text-sm ${plan.featured ? "text-white/70" : "text-slate-400"}`}
              >
                {plan.suffix}
              </span>
            )}
          </div>
        </div>

        <div className="px-5 pb-5 flex-1 flex flex-col gap-3">
          <ul className="space-y-1.5 flex-1">
            {plan.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-xs">
                <Check
                  className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${plan.featured ? "text-white" : "text-indigo-500"}`}
                />
                <span
                  className={`leading-snug ${plan.featured ? "text-white/85" : "text-slate-500"}`}
                >
                  {f}
                </span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={(e) =>
              handleRipple(e as unknown as React.MouseEvent<HTMLElement>)
            }
            className={`relative overflow-hidden w-full mt-3 py-2.5 px-4 rounded-xl font-semibold text-sm transition-all duration-200 ${plan.featured ? "bg-white text-indigo-600 hover:bg-white/90" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}
            data-ocid={`pricing.get_started.${slug}`}
          >
            <Link to="/contact" className="block w-full">
              Get Started
            </Link>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Grid wrapper ──────────────────────────────────────────────────────────────

function PlanGrid({ plans }: { plans: PricingPlan[] }) {
  const cols =
    plans.length === 1
      ? "grid-cols-1 max-w-sm"
      : "grid-cols-2 md:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={`grid gap-4 ${cols}`}>
      {plans.map((plan, i) => (
        <PricingCard key={plan.name} plan={plan} index={i} />
      ))}
    </div>
  );
}

// ─── Section header ────────────────────────────────────────────────────────────

function SectionHeader({
  icon,
  title,
  subtitle,
  delay,
}: { icon: React.ReactNode; title: string; subtitle: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay }}
      className="flex items-center gap-4 mb-7"
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-lg shrink-0"
        style={{ background: "linear-gradient(135deg, #4f46e5, #0ea5e9)" }}
      >
        {icon}
      </div>
      <div>
        <h2 className="text-xl font-display font-bold text-slate-800">
          {title}
        </h2>
        <p className="text-slate-500 text-sm mt-0.5">{subtitle}</p>
      </div>
    </motion.div>
  );
}

// ─── Subsection divider ────────────────────────────────────────────────────────

function SubLabel({ label }: { label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className="flex items-center gap-3 mb-4"
    >
      <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest whitespace-nowrap">
        {label}
      </span>
      <div className="flex-1 h-px bg-indigo-100" />
    </motion.div>
  );
}

// ─── Add-ons panel ────────────────────────────────────────────────────────────

function AddonsPanel({
  addons,
}: { addons: { label: string; price: string }[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="mt-8"
    >
      <div className="flex items-center gap-3 mb-4">
        <Zap className="w-4 h-4 text-indigo-500 shrink-0" />
        <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">
          Add-on Services
        </span>
        <div className="flex-1 h-px bg-indigo-100" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {addons.map((addon, i) => (
          <motion.div
            key={addon.label}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.28, delay: i * 0.05 }}
            onClick={handleRipple}
            className="flex items-center justify-between gap-2 rounded-xl bg-white px-4 py-3 cursor-pointer relative overflow-hidden"
            style={{
              boxShadow:
                "0 2px 8px -2px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.04)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.boxShadow =
                "0 6px 20px -4px rgba(79,70,229,0.2)";
              (e.currentTarget as HTMLDivElement).style.transform =
                "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.boxShadow =
                "0 2px 8px -2px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.04)";
              (e.currentTarget as HTMLDivElement).style.transform =
                "translateY(0)";
            }}
            data-ocid={`pricing.addon.${i + 1}`}
          >
            <span className="text-xs text-slate-600 leading-snug">
              {addon.label}
            </span>
            <span className="text-xs font-bold text-indigo-600 shrink-0">
              {addon.price}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Stats data ───────────────────────────────────────────────────────────────

const PRICING_STATS = [
  { value: 150, label: "Projects Done", suffix: "+" },
  { value: 50, label: "Happy Clients", suffix: "+" },
  { value: 5, label: "Years Active", suffix: "+" },
  { value: 98, label: "Satisfaction", suffix: "%" },
];

function PricingStat({
  value,
  label,
  suffix,
  active,
  delay,
}: {
  value: number;
  label: string;
  suffix: string;
  active: boolean;
  delay: number;
}) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let s = 0;
    const duration = 1600;
    const step = 16;
    const inc = value / (duration / step);
    const timer = setInterval(() => {
      s += inc;
      if (s >= value) {
        setCount(value);
        clearInterval(timer);
      } else setCount(Math.floor(s));
    }, step);
    return () => clearInterval(timer);
  }, [active, value]);
  return (
    <div
      className="flex flex-col items-center p-4 rounded-xl text-center"
      style={{
        background: "linear-gradient(135deg, #f8faff 0%, #f0f4ff 100%)",
        boxShadow: "0 2px 12px -2px rgba(79,70,229,0.08)",
        opacity: active ? 1 : 0,
        transform: active ? "translateY(0)" : "translateY(16px)",
        transition: `opacity 0.4s ease ${delay}ms, transform 0.4s ease ${delay}ms`,
      }}
    >
      <span className="text-2xl font-display font-bold text-indigo-600">
        {count}
        {suffix}
      </span>
      <span className="text-[11px] text-slate-500 mt-0.5">{label}</span>
    </div>
  );
}

export function PricingPage() {
  const statsSec = useInView(0.1);

  return (
    <div
      className="min-h-screen page-enter"
      style={{ background: "#f8fafc" }}
      data-ocid="pricing.page"
    >
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden py-20 px-4"
        style={{
          background:
            "linear-gradient(135deg, #ffffff 0%, #f0f4ff 50%, #e8f0fe 100%)",
        }}
        data-ocid="pricing.hero.section"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-16 left-1/4 h-64 w-64 rounded-full opacity-40 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #818cf8 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute top-0 right-1/4 h-48 w-48 rounded-full opacity-30 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #38bdf8 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute top-10 right-10 w-10 h-10 rounded-xl opacity-25 animate-bounce"
            style={{
              background: "linear-gradient(135deg, #4f46e5, #818cf8)",
              animationDuration: "3s",
            }}
          />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge
              variant="outline"
              className="mb-5 border-indigo-200 text-indigo-600 bg-indigo-50 text-xs tracking-widest uppercase"
              data-ocid="pricing.hero.badge"
            >
              Pricing Plans
            </Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-4xl md:text-5xl font-display font-bold text-slate-800 mb-5 leading-tight"
          >
            Transparent{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
              Pricing
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Transparent pricing for professional digital services. Choose from
            website, ecommerce, app development, marketing, branding, and
            automation services.
          </motion.p>
        </div>
      </section>

      {/* ── Stats ── */}
      <section
        ref={statsSec.ref}
        className="py-8 px-4"
        style={{ background: "#ffffff" }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {PRICING_STATS.map((stat, i) => (
              <PricingStat
                key={stat.label}
                value={stat.value}
                label={stat.label}
                suffix={stat.suffix}
                active={statsSec.visible}
                delay={i * 80}
              />
            ))}
          </div>
        </div>
      </section>

      <Separator className="bg-slate-100" />

      {/* ── Sections ── */}
      <div className="max-w-6xl mx-auto px-4 py-14 space-y-20">
        {sections.map((sec, sIdx) => (
          <section
            key={sec.id}
            id={sec.id}
            data-ocid={`pricing.${sec.id}.section`}
            className="bg-white rounded-2xl p-6 md:p-8"
            style={{
              boxShadow:
                "0 4px 24px -6px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.04)",
            }}
          >
            <SectionHeader
              icon={sec.icon}
              title={sec.title}
              subtitle={sec.subtitle}
              delay={sIdx * 0.04}
            />
            {sec.subsections?.map((sub) => (
              <div key={sub.label} className="mb-10">
                <SubLabel label={sub.label} />
                <PlanGrid plans={sub.plans} />
              </div>
            ))}
            {sec.plans && <PlanGrid plans={sec.plans} />}
            {sec.addons && <AddonsPanel addons={sec.addons} />}
          </section>
        ))}
      </div>

      {/* ── Bottom CTA ── */}
      <section
        className="relative overflow-hidden py-20 px-4"
        style={{
          background: "linear-gradient(135deg, #4f46e5 0%, #0ea5e9 100%)",
        }}
        data-ocid="pricing.cta.section"
      >
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute top-0 left-1/3 h-64 w-64 rounded-full opacity-20 blur-3xl"
            style={{ background: "white" }}
          />
          <div
            className="absolute bottom-0 right-1/4 h-48 w-48 rounded-full opacity-15 blur-2xl"
            style={{ background: "white" }}
          />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative max-w-3xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 border border-white/30 px-4 py-1.5 mb-6">
            <MessageCircle className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-medium">
              Free Consultation
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-5">
            Ready to <span className="text-white/80">Start?</span>
          </h2>
          <p className="text-white/75 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Get a professional website or digital solution tailored to your
            business goals. Let's build something powerful together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={(e) =>
                handleRipple(e as unknown as React.MouseEvent<HTMLElement>)
              }
              className="relative overflow-hidden px-8 py-3.5 rounded-xl font-semibold text-base bg-white text-indigo-600 hover:bg-white/90 transition-all duration-200 shadow-lg"
              data-ocid="pricing.cta.primary_button"
            >
              <Link to="/contact">Get Free Consultation</Link>
            </button>
            <a
              href="https://wa.me/918333066784?text=Hi%2C%20I%27m%20interested%20in%20your%20services"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleRipple}
              className="relative overflow-hidden flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-base border-2 border-white/40 text-white hover:bg-white/10 transition-all duration-200"
              data-ocid="pricing.cta.secondary_button"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
