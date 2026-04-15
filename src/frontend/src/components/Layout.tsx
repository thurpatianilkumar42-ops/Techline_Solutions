import { Toaster } from "@/components/ui/sonner";
import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { WhatsAppButton } from "./WhatsAppButton";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col dark">
      <Navbar />
      <main className="flex-1 page-enter">{children}</main>
      <Footer />
      <WhatsAppButton />
      <Toaster position="top-right" theme="dark" />
    </div>
  );
}
