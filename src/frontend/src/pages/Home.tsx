import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CONTACT_INFO } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Cloud,
  Globe,
  Settings,
  ShoppingCart,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────
const SERVICES = [
  {
    id: "web-dev",
    icon: Globe,
    title: "Website Development",
    description:
      "Modern, responsive, fast-loading, and SEO-optimized websites built to convert visitors into customers.",
  },
  {
    id: "app-dev",
    icon: Smartphone,
    title: "Mobile & Web App Development",
    description:
      "Cross-platform mobile apps and progressive web apps using the latest technologies.",
  },
  {
    id: "digital-marketing",
    icon: TrendingUp,
    title: "Digital Marketing & SEO",
    description:
      "SEO, Google Ads, social media marketing, and local SEO strategies that drive traffic and business growth.",
  },
  {
    id: "custom-software",
    icon: Settings,
    title: "Custom Software Solutions",
    description:
      "CRM, ERP, automation tools, and custom business software tailored to your workflow.",
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    title: "E-Commerce Development",
    description:
      "Scalable e-commerce platforms with secure payments, inventory management, and performance optimization.",
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud, Hosting & Maintenance",
    description:
      "Secure hosting, cloud deployment, performance monitoring, backups, and ongoing website maintenance.",
  },
];

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Connect",
    description:
      "Start with a free consultation where we understand your goals, challenges, and vision.",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We design a customized digital strategy aligned with your business objectives.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Our expert team develops your solution using the latest technologies and best practices.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We deploy, test, and launch your solution with ongoing support to ensure success.",
  },
];

// ─── Hooks ────────────────────────────────────────────────────────────────────
// Global scroll reveal setup hook
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    const els = document.querySelectorAll(
      ".scroll-reveal, .scroll-reveal-left, .scroll-reveal-right",
    );
    for (const el of els) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
}

// ─── Ripple Button ───────────────────────────────────────────────────────────
interface RippleButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  "data-ocid"?: string;
  type?: "button" | "submit" | "reset";
  style?: React.CSSProperties;
  disabled?: boolean;
}

function RippleButton({
  children,
  className = "",
  onClick,
  "data-ocid": dataOcid,
  type = "button",
  style,
  disabled,
}: RippleButtonProps) {
  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const btn = e.currentTarget;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      const span = document.createElement("span");
      span.className = "ripple-span";
      span.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255,255,255,0.35);
      `;
      btn.appendChild(span);
      span.addEventListener("animationend", () => span.remove());
      onClick?.(e);
    },
    [onClick],
  );

  return (
    <button
      type={type}
      className={`btn-vfx animate-click ${className}`}
      onClick={handleClick}
      data-ocid={dataOcid}
      style={style}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function SectionHeading({
  title,
  subtitle,
  badge,
  light,
}: {
  title: string;
  subtitle: string;
  badge?: string;
  light?: boolean;
}) {
  return (
    <div className="text-center mb-12 scroll-reveal">
      {badge && (
        <Badge
          variant="outline"
          className={
            light
              ? "border-white/30 text-white bg-white/10 mb-4"
              : "border-primary/30 text-primary bg-primary/10 mb-4"
          }
        >
          {badge}
        </Badge>
      )}
      <h2
        className={`font-display font-bold text-3xl sm:text-4xl mb-3 leading-tight ${
          light ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      <p
        className={`text-base max-w-2xl mx-auto ${
          light ? "text-white/75" : "text-muted-foreground"
        }`}
      >
        {subtitle}
      </p>
    </div>
  );
}

function ServiceCardItem({
  svc,
  index,
}: {
  svc: (typeof SERVICES)[number];
  index: number;
}) {
  const Icon = svc.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.09,
        duration: 0.5,
        ease: [0.34, 1.56, 0.64, 1],
      }}
      className="relative card-3d p-5 group cursor-pointer"
      data-ocid={`home.service_card.${index + 1}`}
    >
      <div className="absolute top-0 right-0 w-16 h-16 rounded-tr-2xl rounded-bl-full opacity-5 group-hover:opacity-15 transition-opacity duration-300 gradient-accent" />
      <div className="relative z-10">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl gradient-accent text-white mb-3 shadow-glow group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="font-display font-semibold text-base text-foreground mb-1.5 group-hover:text-blue-600 transition-colors duration-200">
          {svc.title}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed mb-3">
          {svc.description}
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          data-ocid={`home.service_learn_more.${index + 1}`}
          onClick={(e) => e.stopPropagation()}
        >
          Learn More <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </motion.div>
  );
}

function ProcessStep({
  step,
  index,
}: {
  step: (typeof PROCESS_STEPS)[number];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.12,
        duration: 0.5,
        ease: [0.34, 1.56, 0.64, 1],
      }}
      className="relative group flex-1 min-w-[140px]"
      data-ocid={`home.process.item.${index + 1}`}
    >
      {index < PROCESS_STEPS.length - 1 && (
        <div className="hidden lg:block absolute top-7 left-full w-full h-px bg-blue-100 z-0 translate-x-3" />
      )}
      <div className="relative card-3d p-5 h-full group-hover:border-blue-200 transition-colors duration-300">
        <div
          className="inline-flex items-center justify-center w-11 h-11 rounded-full mb-4 text-white text-sm font-bold font-display shadow-md"
          style={{
            background: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
          }}
        >
          {step.number}
        </div>
        <h3 className="font-display font-bold text-sm text-foreground mb-1.5">
          {step.title}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export function HomePage() {
  useScrollReveal();

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="flex flex-col" data-ocid="home.page">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-16 overflow-hidden hero-gradient-bg"
        data-ocid="home.hero_section"
      >
        {/* Floating blobs */}
        <div
          className="animate-blob-1 absolute top-1/4 left-1/4 w-72 h-72 rounded-full opacity-20 pointer-events-none blur-3xl"
          style={{ background: "rgba(255,255,255,0.25)" }}
        />
        <div
          className="animate-blob-2 absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-15 pointer-events-none blur-3xl"
          style={{ background: "rgba(196, 181, 253, 0.3)" }}
        />
        <div
          className="animate-blob-3 absolute top-1/2 right-1/6 w-48 h-48 rounded-full opacity-20 pointer-events-none blur-2xl"
          style={{ background: "rgba(147, 197, 253, 0.35)" }}
        />

        {/* Dot grid overlay */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <Badge
                variant="outline"
                className="border-white/30 text-white bg-white/15 mb-5 backdrop-blur-sm"
                data-ocid="home.hero_badge"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white mr-2 animate-pulse" />
                Trusted IT Partner Since 2020
              </Badge>

              <h1
                className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight mb-5"
                style={{ textShadow: "0 2px 20px rgba(0,0,0,0.25)" }}
              >
                <span className="text-white">Digital Solutions</span>{" "}
                <span className="block text-white/90">• IT Services</span>
                <span className="block text-blue-200">• Business Growth</span>
              </h1>

              <p className="text-base text-white/85 leading-relaxed mb-7 max-w-lg">
                We build powerful websites, applications, and digital marketing
                solutions that help businesses grow faster in the digital era.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link to="/contact" data-ocid="home.hero.primary_button">
                  <RippleButton className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold font-display h-11 px-6 text-sm rounded-xl shadow-lg hover:shadow-xl hover:bg-white/95 transition-all duration-200">
                    Get Free Consultation
                    <ArrowRight className="w-4 h-4" />
                  </RippleButton>
                </Link>
                <RippleButton
                  onClick={() => scrollTo("services")}
                  className="inline-flex items-center gap-2 bg-white/15 text-white font-semibold font-display h-11 px-6 text-sm rounded-xl border border-white/30 hover:bg-white/25 transition-all duration-200 backdrop-blur-sm"
                  data-ocid="home.hero.secondary_button"
                >
                  View Our Services
                </RippleButton>
              </div>

              <div className="flex flex-wrap gap-6 mt-8 pt-7 border-t border-white/20">
                {[
                  { n: "10+", l: "Digital Services" },
                  { n: "100%", l: "Client Satisfaction" },
                  { n: "24/7", l: "Support" },
                ].map((s) => (
                  <div key={s.l} className="flex items-center gap-2">
                    <span className="font-display font-bold text-white text-lg">
                      {s.n}
                    </span>
                    <span className="text-white/70 text-xs">{s.l}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hero service preview cards */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              className="hidden lg:grid grid-cols-2 gap-3"
            >
              {SERVICES.slice(0, 4).map((svc, i) => {
                const Icon = svc.icon;
                return (
                  <motion.div
                    key={svc.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.3 + i * 0.1,
                      duration: 0.5,
                      ease: [0.34, 1.56, 0.64, 1],
                    }}
                    className="bg-white/15 backdrop-blur-md border border-white/25 rounded-xl p-4 hover:bg-white/22 transition-all duration-300 cursor-pointer group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white/25 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <p className="font-display font-semibold text-xs text-white mb-1">
                      {svc.title}
                    </p>
                    <p className="text-xs text-white/65 line-clamp-2">
                      {svc.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats / Numbers ───────────────────────────────── */}

      {/* ── Our Services ─────────────────────────────────── */}
      <section
        id="services"
        className="py-20 bg-white"
        data-ocid="home.services_section"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Our Services"
            subtitle="Complete digital and IT solutions under one roof"
            badge="What We Do"
          />

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {SERVICES.map((svc, i) => (
              <ServiceCardItem key={svc.id} svc={svc} index={i} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/services" data-ocid="home.view_all_services_button">
              <RippleButton className="inline-flex items-center gap-2 btn-gradient text-white font-semibold font-display h-11 px-7 text-sm rounded-xl shadow-md">
                View All Services <ArrowRight className="w-4 h-4" />
              </RippleButton>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────── */}
      <section className="py-20 bg-white" data-ocid="home.process_section">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Your Journey to Digital Excellence"
            subtitle="A simple, transparent process designed to transform your ideas into scalable digital success."
            badge="How We Work"
          />

          <div className="flex flex-wrap gap-4 justify-center">
            {PROCESS_STEPS.map((step, i) => (
              <ProcessStep key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ───────────────────────────────────── */}
      <section
        className="py-20 relative overflow-hidden cta-gradient-bg"
        data-ocid="home.cta_section"
      >
        {/* Dot overlay */}
        <div
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Glow orb */}
        <div
          className="animate-glow-pulse absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(196,181,253,0.4) 0%, transparent 70%)",
          }}
        />

        <div className="container max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <div className="scroll-reveal">
            <Badge
              variant="outline"
              className="border-white/30 text-white bg-white/15 mb-5 backdrop-blur-sm"
            >
              Get Started Today
            </Badge>
            <h2
              className="font-display font-bold text-3xl sm:text-4xl text-white mb-4 leading-tight"
              style={{ textShadow: "0 2px 20px rgba(0,0,0,0.2)" }}
            >
              Ready to Transform Your{" "}
              <span className="text-blue-200">Digital Presence?</span>
            </h2>
            <p className="text-base text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              Partner with Techline Solutions to build powerful websites,
              scalable applications, and result-driven digital marketing
              strategies.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/contact" data-ocid="home.cta.primary_button">
                <RippleButton className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold font-display h-12 px-8 text-sm rounded-xl shadow-lg hover:shadow-xl hover:bg-white/95 transition-all duration-200">
                  Get Free Consultation <ArrowRight className="w-4 h-4" />
                </RippleButton>
              </Link>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="home.cta.whatsapp_button"
              >
                <RippleButton className="inline-flex items-center gap-2 bg-white/15 text-white font-semibold font-display h-12 px-8 text-sm rounded-xl border border-white/30 hover:bg-white/25 transition-all duration-200 backdrop-blur-sm">
                  WhatsApp Us
                </RippleButton>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
