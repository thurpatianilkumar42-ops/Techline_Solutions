import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  AppWindow,
  ArrowRight,
  Award,
  BarChart2,
  CheckCircle2,
  ChevronRight,
  Globe,
  Megaphone,
  Palette,
  Search,
  ShoppingCart,
  Smartphone,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── Ripple VFX ───────────────────────────────────────────────────────────────

function handleRipple(e: React.MouseEvent<HTMLElement>) {
  const btn = e.currentTarget;
  const span = document.createElement("span");
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  span.style.cssText = `position:absolute;width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px;background:rgba(99,102,241,0.25);border-radius:50%;transform:scale(0);animation:ripple 0.6s linear;pointer-events:none;z-index:10`;
  btn.style.position = "relative";
  btn.style.overflow = "hidden";
  btn.appendChild(span);
  setTimeout(() => span.remove(), 700);
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const SERVICES = [
  {
    icon: Globe,
    title: "Business Website Development",
    description:
      "Premium company websites that build trust, explain your offer clearly, and turn visitors into enquiries.",
    tag: "Web",
    color: "#4f46e5",
  },
  {
    icon: AppWindow,
    title: "Custom Web Applications",
    description:
      "Portals, dashboards, booking systems, admin panels, and workflow tools tailored to your operations.",
    tag: "Apps",
    color: "#0ea5e9",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Development",
    description:
      "Stores with better product UX, cart flow, payments, shipping setup, and conversion-focused merchandising.",
    tag: "E-Commerce",
    color: "#10b981",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Cross-platform mobile apps with clean UI/UX design for iOS and Android.",
    tag: "Mobile",
    color: "#f59e0b",
  },
  {
    icon: Palette,
    title: "App UI/UX Designing",
    description:
      "Clean UI/UX design, wireframes, user journeys, design systems, and modern screen design for apps that feel premium.",
    tag: "Design",
    color: "#ec4899",
  },
  {
    icon: Megaphone,
    title: "Landing Page Design",
    description:
      "High-converting landing pages for paid ads, local campaigns, launches, and focused offers.",
    tag: "Marketing",
    color: "#8b5cf6",
  },
  {
    icon: Search,
    title: "SEO Services",
    description:
      "On-page SEO, local SEO, content planning, page structure improvements, and technical fixes for better visibility.",
    tag: "SEO",
    color: "#06b6d4",
  },
  {
    icon: BarChart2,
    title: "Digital Marketing",
    description:
      "Meta ads, Google ads, retargeting support, and campaign creative aligned with your website funnel.",
    tag: "Marketing",
    color: "#f97316",
  },
  {
    icon: Award,
    title: "Branding and Visual Identity",
    description:
      "Logo direction, brand tone, style systems, and visual assets that make your business look established.",
    tag: "Branding",
    color: "#14b8a6",
  },
];

const OUTCOMES = [
  {
    emoji: "🏆",
    title: "Better First Impression",
    description:
      "Your website or app immediately looks more credible and established.",
  },
  {
    emoji: "📈",
    title: "Higher Enquiry Rate",
    description:
      "Stronger page structure and clearer messaging lead to more calls and WhatsApp enquiries.",
  },
  {
    emoji: "🔍",
    title: "SEO-Ready Foundation",
    description:
      "We structure content for search visibility, local trust, and long-term organic growth.",
  },
];

const APP_FEATURES = [
  "User flow planning",
  "Wireframes and prototypes",
  "Modern UI systems",
  "Design handoff support",
];

const STATS = [
  { value: 150, label: "Projects Delivered", suffix: "+" },
  { value: 50, label: "Happy Clients", suffix: "+" },
  { value: 5, label: "Years Experience", suffix: "+" },
  { value: 98, label: "Satisfaction Rate", suffix: "%" },
];

// ─── useInView Hook ────────────────────────────────────────────────────────────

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

// ─── CountUp ──────────────────────────────────────────────────────────────────

function CountUp({
  target,
  suffix,
  active,
}: { target: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [active, target]);
  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

// ─── ServiceCard ──────────────────────────────────────────────────────────────

function ServiceCard({
  service,
  index,
  visible,
}: { service: (typeof SERVICES)[number]; index: number; visible: boolean }) {
  const Icon = service.icon;
  return (
    <div
      data-ocid={`services.item.${index + 1}`}
      className="group relative flex flex-col gap-4 rounded-2xl bg-white p-5"
      style={{
        transitionDelay: `${index * 55}ms`,
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0) rotateY(0deg)"
          : "translateY(28px) rotateY(8deg)",
        transition: `opacity 0.5s ease ${index * 55}ms, transform 0.5s ease ${index * 55}ms`,
        boxShadow:
          "0 4px 6px -1px rgba(0,0,0,0.07), 0 10px 24px -4px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.04)",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform =
          "translateY(-6px) rotateY(-2deg) scale(1.01)";
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          `0 20px 40px -8px rgba(0,0,0,0.14), 0 0 0 1px rgba(0,0,0,0.04), 0 0 24px ${service.color}22`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform =
          "translateY(0) rotateY(0deg) scale(1)";
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 4px 6px -1px rgba(0,0,0,0.07), 0 10px 24px -4px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.04)";
      }}
    >
      {/* top color bar */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
        style={{ background: service.color }}
      />

      <div className="flex items-start justify-between gap-2">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl shrink-0"
          style={{ background: `${service.color}15` }}
        >
          <Icon className="w-5 h-5" style={{ color: service.color }} />
        </div>
        <Badge
          variant="secondary"
          className="text-[10px] font-semibold shrink-0 bg-slate-100 text-slate-500 border-0"
        >
          {service.tag}
        </Badge>
      </div>

      <div className="flex flex-col gap-1.5 flex-1">
        <h3 className="font-display font-semibold text-sm leading-snug text-slate-800 group-hover:text-indigo-600 transition-colors duration-200">
          {service.title}
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          {service.description}
        </p>
      </div>

      <div
        className="flex items-center gap-1 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200 mt-auto"
        style={{ color: service.color }}
      >
        Learn more{" "}
        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function ServicesPage() {
  const heroSec = useInView(0.1);
  const statsSec = useInView(0.1);
  const gridSec = useInView(0.06);
  const outcomeSec = useInView(0.06);
  const highlightSec = useInView(0.1);
  const ctaSec = useInView(0.1);

  return (
    <div className="min-h-screen page-enter" style={{ background: "#f8fafc" }}>
      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section
        ref={heroSec.ref}
        className="relative overflow-hidden py-20 md:py-28"
        style={{
          background:
            "linear-gradient(135deg, #ffffff 0%, #f0f4ff 50%, #e8f0fe 100%)",
        }}
        data-ocid="services.header_section"
      >
        {/* 3D floating orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-20 left-1/4 h-72 w-72 rounded-full opacity-40 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #818cf8 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute top-10 right-1/4 h-56 w-56 rounded-full opacity-30 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #38bdf8 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-0 left-1/2 h-48 w-80 rounded-full opacity-20 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #a78bfa 0%, transparent 70%)",
            }}
          />
          {/* floating 3D shapes */}
          <div
            className="absolute top-16 right-16 w-12 h-12 rounded-xl opacity-30 animate-bounce"
            style={{
              background: "linear-gradient(135deg, #4f46e5, #818cf8)",
              animationDuration: "3s",
            }}
          />
          <div
            className="absolute bottom-20 left-20 w-8 h-8 rounded-lg opacity-20 animate-bounce"
            style={{
              background: "linear-gradient(135deg, #0ea5e9, #38bdf8)",
              animationDuration: "2.5s",
              animationDelay: "0.5s",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <nav
            className="mb-5 flex items-center justify-center gap-1.5 text-sm text-slate-400"
            aria-label="Breadcrumb"
            style={{
              opacity: heroSec.visible ? 1 : 0,
              transform: heroSec.visible ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.5s ease, transform 0.5s ease",
            }}
          >
            <Link
              to="/"
              data-ocid="services.breadcrumb_home"
              className="hover:text-indigo-600 transition-colors duration-200"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            <span className="text-slate-700 font-medium">Services</span>
          </nav>

          <h1
            className="font-display font-bold text-4xl md:text-6xl tracking-tight text-slate-800"
            style={{
              opacity: heroSec.visible ? 1 : 0,
              transform: heroSec.visible ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s",
            }}
          >
            Our{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
              Services
            </span>
          </h1>

          <p
            className="mx-auto mt-5 max-w-2xl text-lg text-slate-500 leading-relaxed"
            style={{
              opacity: heroSec.visible ? 1 : 0,
              transform: heroSec.visible ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s",
            }}
          >
            Modern web and app services built to make your business look
            stronger and sell easier.
          </p>
        </div>
      </section>

      {/* ── STATS COUNTER ─────────────────────────────────────────── */}
      <section
        ref={statsSec.ref}
        className="py-10 px-6"
        style={{ background: "#ffffff" }}
        data-ocid="services.stats_section"
      >
        <div className="mx-auto max-w-4xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center p-5 rounded-2xl text-center"
                style={{
                  background:
                    "linear-gradient(135deg, #f8faff 0%, #f0f4ff 100%)",
                  boxShadow:
                    "0 2px 12px -2px rgba(79,70,229,0.1), 0 0 0 1px rgba(79,70,229,0.06)",
                  opacity: statsSec.visible ? 1 : 0,
                  transform: statsSec.visible
                    ? "translateY(0)"
                    : "translateY(20px)",
                  transition: `opacity 0.5s ease ${i * 100}ms, transform 0.5s ease ${i * 100}ms`,
                }}
                data-ocid={`services.stat.${i + 1}`}
              >
                <span className="text-3xl font-display font-bold text-indigo-600">
                  <CountUp
                    target={stat.value}
                    suffix={stat.suffix}
                    active={statsSec.visible}
                  />
                </span>
                <span className="text-xs text-slate-500 font-medium mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ─────────────────────────────────────────── */}
      <section
        ref={gridSec.ref}
        className="py-16 px-6"
        style={{ background: "#f8fafc" }}
        data-ocid="services.grid_section"
      >
        <div className="mx-auto max-w-6xl">
          <div
            className="mb-10 text-center"
            style={{
              opacity: gridSec.visible ? 1 : 0,
              transform: gridSec.visible ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <Badge
              variant="outline"
              className="mb-3 border-indigo-200 text-indigo-600 bg-indigo-50 text-xs tracking-widest uppercase"
            >
              What We Build
            </Badge>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-800">
              Everything you need to grow online
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map((service, i) => (
              <ServiceCard
                key={service.title}
                service={service}
                index={i}
                visible={gridSec.visible}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── OUTCOMES ──────────────────────────────────────────────── */}
      <section
        ref={outcomeSec.ref}
        className="py-16 px-6"
        style={{ background: "#ffffff" }}
        data-ocid="services.outcomes_section"
      >
        <div className="mx-auto max-w-5xl">
          <div
            className="mb-10 text-center"
            style={{
              opacity: outcomeSec.visible ? 1 : 0,
              transform: outcomeSec.visible
                ? "translateY(0)"
                : "translateY(24px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <Badge
              variant="outline"
              className="mb-3 border-indigo-200 text-indigo-600 bg-indigo-50 text-xs tracking-widest uppercase"
            >
              Outcomes
            </Badge>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-800">
              What You Get
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {OUTCOMES.map((card, i) => (
              <div
                key={card.title}
                data-ocid={`services.outcome.${i + 1}`}
                className="group flex flex-col gap-3 rounded-2xl bg-white p-6 text-center"
                style={{
                  opacity: outcomeSec.visible ? 1 : 0,
                  transform: outcomeSec.visible
                    ? "translateY(0)"
                    : "translateY(28px)",
                  transition: `opacity 0.5s ease ${i * 80}ms, transform 0.5s ease ${i * 80}ms`,
                  boxShadow:
                    "0 4px 16px -4px rgba(79,70,229,0.12), 0 0 0 1px rgba(79,70,229,0.06)",
                  overflow: "hidden",
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform =
                    "translateY(-5px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 16px 40px -8px rgba(79,70,229,0.2)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform =
                    "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 4px 16px -4px rgba(79,70,229,0.12), 0 0 0 1px rgba(79,70,229,0.06)";
                }}
              >
                <div className="text-3xl mx-auto transition-transform duration-200 group-hover:scale-110">
                  {card.emoji}
                </div>
                <h3 className="font-display font-semibold text-base text-slate-800">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APP DESIGNING HIGHLIGHT ───────────────────────────────── */}
      <section
        ref={highlightSec.ref}
        className="py-16 px-6"
        style={{ background: "#f8fafc" }}
        data-ocid="services.highlight_section"
      >
        <div className="mx-auto max-w-5xl">
          <div
            className="rounded-2xl bg-white overflow-hidden"
            style={{
              opacity: highlightSec.visible ? 1 : 0,
              transform: highlightSec.visible
                ? "translateY(0)"
                : "translateY(28px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
              boxShadow:
                "0 8px 32px -8px rgba(79,70,229,0.15), 0 0 0 1px rgba(79,70,229,0.08)",
            }}
          >
            <div className="grid md:grid-cols-2 gap-0">
              <div className="flex flex-col justify-center gap-5 p-8 md:p-10">
                <Badge
                  variant="outline"
                  className="w-fit border-indigo-200 text-indigo-600 bg-indigo-50 text-xs tracking-widest uppercase"
                >
                  App Designing
                </Badge>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-slate-800 leading-tight">
                  We design apps that feel intuitive, premium, and ready for
                  scale.
                </h2>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Our app designing process covers structure, wireframes, UX
                  logic, onboarding, feature prioritization, UI systems, and
                  polished screen design.
                </p>
                <ul className="flex flex-col gap-2.5">
                  {APP_FEATURES.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2.5 text-sm"
                    >
                      <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                      <span className="text-slate-700">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className="relative hidden md:flex flex-col items-center justify-center gap-5 p-10 min-h-[300px]"
                style={{
                  background:
                    "linear-gradient(135deg, #4f46e5 0%, #0ea5e9 100%)",
                }}
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1),transparent_70%)]" />
                <div className="grid grid-cols-2 gap-4 w-full max-w-xs relative">
                  {[
                    { Icon: Palette, label: "palette" },
                    { Icon: Smartphone, label: "smartphone" },
                    { Icon: Globe, label: "globe" },
                    { Icon: AppWindow, label: "appwindow" },
                  ].map(({ Icon, label }) => (
                    <div
                      key={label}
                      className="flex flex-col items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm p-5 border border-white/30"
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  ))}
                </div>
                <p className="relative text-xs text-center text-white/80 max-w-[200px] leading-relaxed">
                  Every screen designed with purpose — from wireframe to final
                  handoff.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ────────────────────────────────────────────── */}
      <section
        ref={ctaSec.ref}
        className="py-20 px-6 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #4f46e5 0%, #0ea5e9 100%)",
        }}
        data-ocid="services.cta_section"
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
        <div
          className="relative mx-auto max-w-2xl text-center"
          style={{
            opacity: ctaSec.visible ? 1 : 0,
            transform: ctaSec.visible ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-white/70 mb-3">
            Get Started
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-white/80 mb-10 text-lg leading-relaxed">
            Let's build your digital solution together
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" data-ocid="services.contact_button">
              <Button
                onClick={handleRipple}
                className="relative overflow-hidden h-12 px-8 rounded-xl font-semibold text-base bg-white text-indigo-600 hover:bg-white/90 shadow-lg transition-all duration-200"
                size="lg"
              >
                Contact Us <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link to="/pricing" data-ocid="services.pricing_button">
              <Button
                onClick={handleRipple}
                variant="outline"
                className="relative overflow-hidden h-12 px-8 rounded-xl font-semibold text-base border-white/40 text-white hover:bg-white/10 transition-all duration-200"
                size="lg"
              >
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
