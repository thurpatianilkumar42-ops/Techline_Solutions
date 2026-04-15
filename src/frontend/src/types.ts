export interface NavLink {
  label: string;
  href: string;
  isAnchor?: boolean;
}

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  link: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  ceo: string;
}

export const CONTACT_INFO: ContactInfo = {
  email: "techlinesolutions42@gmail.com",
  phone: "8333066784",
  whatsapp: "918333066784",
  address: "Telangana, Sangareddy bypass 502296",
  ceo: "Thurpati Anil Kumar",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];
