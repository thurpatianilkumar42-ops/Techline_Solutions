import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CONTACT_INFO } from "@/types";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Award, MapPin, Star, Target, Users } from "lucide-react";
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

function CountUp({
  target,
  suffix = "",
  prefix = "",
  active,
}: { target: number; suffix?: string; prefix?: string; active: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let s = 0;
    const dur = 1800;
    const step = 16;
    const inc = target / (dur / step);
    const t = setInterval(() => {
      s += inc;
      if (s >= target) {
        setCount(target);
        clearInterval(t);
      } else setCount(Math.floor(s));
    }, step);
    return () => clearInterval(t);
  }, [active, target]);
  return (
    <span>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const CORE_VALUES = [
  {
    icon: Star,
    title: "Innovation First",
    description:
      "We stay ahead of technology trends to give our clients a competitive edge.",
    color: "#f59e0b",
  },
  {
    icon: Target,
    title: "Result Oriented",
    description:
      "Every engagement is measured by the business outcomes we create for our clients.",
    color: "#4f46e5",
  },
  {
    icon: Users,
    title: "Client Centric",
    description:
      "Your success is our success. We build long-term partnerships, not just transactions.",
    color: "#0ea5e9",
  },
  {
    icon: Award,
    title: "Quality Assured",
    description:
      "ISO-aligned development processes ensuring reliability, security, and performance.",
    color: "#10b981",
  },
];

const MILESTONES = [
  {
    year: "2020",
    event: "Techline Solutions founded in Sangareddy, Telangana",
  },
  { year: "2021", event: "Expanded to 20+ engineers, launched cloud practice" },
  {
    year: "2022",
    event: "Crossed ₹1 Crore ARR, ISO 27001 compliance achieved",
  },
  { year: "2023", event: "Opened Data Analytics & AI division" },
  {
    year: "2024",
    event: "50+ enterprise clients, expanded to PAN India delivery",
  },
  {
    year: "2025",
    event: "150+ projects delivered, award-winning cybersecurity team",
  },
];

const STATS = [
  { value: 150, label: "Projects Delivered", suffix: "+", prefix: "" },
  { value: 50, label: "Enterprise Clients", suffix: "+", prefix: "" },
  { value: 5, label: "Years in Business", suffix: "+", prefix: "" },
  { value: 1, label: "Crore ARR Crossed", suffix: "Cr+", prefix: "₹" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export function AboutPage() {
  const statsSec = useInView(0.1);

  return (
    <div className="pt-24 pb-16 page-enter" style={{ background: "#f8fafc" }}>
      {/* ── Header ── */}
      <section
        className="py-16 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #ffffff 0%, #f0f4ff 50%, #e8f0fe 100%)",
        }}
        data-ocid="about.header_section"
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
            className="absolute top-8 right-12 w-9 h-9 rounded-xl opacity-20 animate-bounce"
            style={{
              background: "linear-gradient(135deg, #4f46e5, #818cf8)",
              animationDuration: "3s",
            }}
          />
          <div
            className="absolute bottom-10 left-12 w-6 h-6 rounded-lg opacity-15 animate-bounce"
            style={{
              background: "linear-gradient(135deg, #0ea5e9, #38bdf8)",
              animationDuration: "2.5s",
              animationDelay: "0.5s",
            }}
          />
        </div>
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge
              variant="outline"
              className="border-indigo-200 text-indigo-600 bg-indigo-50 mb-4"
            >
              Who We Are
            </Badge>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-slate-800 mb-5">
              About Us
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              A passionate team of IT professionals on a mission to make
              world-class technology accessible to Indian enterprises.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section
        ref={statsSec.ref}
        className="py-10 px-6"
        style={{ background: "#ffffff" }}
      >
        <div className="container max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="flex flex-col items-center p-5 rounded-2xl text-center"
                style={{
                  background:
                    "linear-gradient(135deg, #f8faff 0%, #f0f4ff 100%)",
                  boxShadow: "0 2px 12px -2px rgba(79,70,229,0.08)",
                  opacity: statsSec.visible ? 1 : 0,
                  transform: statsSec.visible
                    ? "translateY(0)"
                    : "translateY(20px)",
                  transition: `opacity 0.5s ease ${i * 100}ms, transform 0.5s ease ${i * 100}ms`,
                }}
              >
                <span className="text-2xl font-display font-bold text-indigo-600">
                  <CountUp
                    target={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                    active={statsSec.visible}
                  />
                </span>
                <span className="text-xs text-slate-500 mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Story ── */}
      <section
        className="py-16"
        style={{ background: "#f8fafc" }}
        data-ocid="about.story_section"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-8"
              style={{
                boxShadow:
                  "0 4px 24px -6px rgba(79,70,229,0.1), 0 0 0 1px rgba(79,70,229,0.06)",
              }}
            >
              <h2 className="font-display font-bold text-3xl text-slate-800 mb-5">
                Our Story
              </h2>
              <div className="space-y-4 text-slate-500 leading-relaxed text-sm">
                <p>
                  Founded in 2020 in Sangareddy, Telangana, Techline Solutions
                  was born from a simple belief: every business — regardless of
                  size — deserves enterprise-grade IT infrastructure and
                  support.
                </p>
                <p>
                  What started as a small consulting firm has grown into a
                  full-service IT company delivering cloud, security, analytics,
                  and application development services to 50+ clients across
                  India.
                </p>
                <p>
                  Under the leadership of CEO{" "}
                  <strong className="text-slate-800">{CONTACT_INFO.ceo}</strong>
                  , we've built a culture of excellence, transparency, and
                  relentless innovation that puts our clients first.
                </p>
              </div>
              <div className="flex items-center gap-2 mt-6 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-indigo-500 shrink-0" />
                <span>Headquartered at {CONTACT_INFO.address}</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-white rounded-2xl p-8"
              style={{
                boxShadow:
                  "0 4px 24px -6px rgba(79,70,229,0.1), 0 0 0 1px rgba(79,70,229,0.06)",
              }}
            >
              <h3 className="font-display font-semibold text-lg text-slate-800 mb-5">
                Our Journey
              </h3>
              <div className="relative pl-5 border-l-2 border-indigo-100 space-y-5">
                {MILESTONES.map((m, i) => (
                  <motion.div
                    key={m.year}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="relative"
                    data-ocid={`about.milestone.${i + 1}`}
                  >
                    <div className="absolute -left-[1.45rem] w-2.5 h-2.5 rounded-full bg-indigo-500 border-2 border-white" />
                    <p className="text-xs font-bold text-indigo-600 mb-0.5">
                      {m.year}
                    </p>
                    <p className="text-sm text-slate-600">{m.event}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section
        className="py-16 px-6"
        style={{ background: "#ffffff" }}
        data-ocid="about.values_section"
      >
        <div className="container max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-display font-bold text-3xl text-slate-800 mb-3">
              Our Core Values
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto text-sm">
              The principles that guide every decision, every project, and every
              client relationship.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_VALUES.map((val, i) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  onClick={handleRipple}
                  className="rounded-2xl p-5 text-center cursor-pointer relative overflow-hidden bg-white"
                  style={{
                    boxShadow:
                      "0 4px 16px -4px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.04)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform =
                      "translateY(-5px)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      `0 16px 40px -8px ${val.color}25`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform =
                      "translateY(0)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 4px 16px -4px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.04)";
                  }}
                  data-ocid={`about.value_card.${i + 1}`}
                >
                  {/* top color line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                    style={{ background: val.color }}
                  />
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-3"
                    style={{ background: `${val.color}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: val.color }} />
                  </div>
                  <h3 className="font-display font-semibold text-sm text-slate-800 mb-2">
                    {val.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {val.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="py-14 px-6 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #4f46e5 0%, #0ea5e9 100%)",
        }}
        data-ocid="about.cta_section"
      >
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute top-0 left-1/3 h-56 w-56 rounded-full opacity-20 blur-3xl"
            style={{ background: "white" }}
          />
        </div>
        <div className="container max-w-4xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-3xl text-white mb-4">
              Ready to work with us?
            </h2>
            <p className="text-white/75 mb-8">
              Join 50+ businesses that trust Techline Solutions for their IT
              needs.
            </p>
            <Link to="/contact" data-ocid="about.cta_button">
              <Button
                onClick={handleRipple}
                className="relative overflow-hidden bg-white text-indigo-600 hover:bg-white/90 h-12 px-8 text-base font-semibold gap-2 shadow-lg"
              >
                Get in Touch <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
