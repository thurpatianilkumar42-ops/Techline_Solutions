import { X } from "lucide-react";
import { useState } from "react";
import { SiWhatsapp } from "react-icons/si";

export function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);
  const whatsappUrl =
    "https://wa.me/918333066784?text=Hello%2C%20I%27m%20interested%20in%20your%20IT%20services.";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Tooltip */}
      {showTooltip && (
        <div
          className="bg-card border border-border rounded-xl px-4 py-3 shadow-elevated animate-slideIn flex items-center gap-3 max-w-[220px]"
          data-ocid="whatsapp.tooltip"
        >
          <div className="w-2 h-2 rounded-full bg-green-500 shrink-0 animate-pulse" />
          <div className="min-w-0">
            <p className="text-xs font-semibold text-foreground leading-tight">
              Chat with us
            </p>
            <p className="text-xs text-muted-foreground">
              Typically replies in minutes
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowTooltip(false)}
            className="text-muted-foreground hover:text-foreground transition-colors shrink-0 animate-click"
            aria-label="Close tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label="Chat with us on WhatsApp"
        className="animate-whatsapp animate-click w-14 h-14 rounded-full flex items-center justify-center shadow-elevated"
        style={{
          background: "linear-gradient(135deg, #25d366 0%, #128c7e 100%)",
        }}
        data-ocid="whatsapp.button"
      >
        <SiWhatsapp className="w-7 h-7 text-white" />
      </a>
    </div>
  );
}
