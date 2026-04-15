import { CONTACT_INFO } from "@/types";
import { Link } from "@tanstack/react-router";
import { ExternalLink, Mail, Phone } from "lucide-react";
import { Linkedin } from "lucide-react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";

const SOCIAL_LINKS = [
  {
    icon: SiFacebook,
    href: "#",
    label: "Facebook",
    ocid: "footer.facebook_link",
  },
  {
    icon: SiInstagram,
    href: "#",
    label: "Instagram",
    ocid: "footer.instagram_link",
  },
  {
    icon: Linkedin,
    href: "#",
    label: "LinkedIn",
    ocid: "footer.linkedin_link",
  },
  { icon: SiX, href: "#", label: "X / Twitter", ocid: "footer.twitter_link" },
];

export function Footer() {
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer className="bg-slate-900 mt-16">
      {/* Top gradient accent bar */}
      <div className="h-1 gradient-accent" />

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-5">
        {/* Row 1: Logo | Tagline | Social Icons */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 animate-click group"
            data-ocid="footer.logo_link"
          >
            <span className="font-display font-bold text-lg text-primary">
              Techline Solutions
            </span>
          </Link>

          {/* Tagline */}
          <p className="text-xs text-slate-400 hidden sm:block">
            Empowering businesses with cutting-edge technology.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map(({ icon: Icon, href, label, ocid }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-7 h-7 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-400/40 hover:bg-blue-400/10 transition-all duration-200 animate-click"
                data-ocid={ocid}
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-3" />

        {/* Row 2: Copyright | Email | Phone | Caffeine */}
        <div
          id="622bmd"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-400"
        >
          <span>© 2020 Techline Solutions. All rights reserved.</span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="flex items-center gap-1 hover:text-blue-400 transition-colors animate-click"
            data-ocid="footer.email_link"
          >
            <Mail className="w-3 h-3" />
            {CONTACT_INFO.email}
          </a>
          <span className="hidden sm:inline text-slate-600">|</span>
          <a
            href={`tel:+91${CONTACT_INFO.phone}`}
            className="flex items-center gap-1 hover:text-blue-400 transition-colors animate-click"
            data-ocid="footer.phone_link"
          >
            <Phone className="w-3 h-3" />
            +91 {CONTACT_INFO.phone}
          </a>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline animate-click inline-flex items-center gap-0.5"
            >
              caffeine.ai <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
