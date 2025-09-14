import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import type { PropsWithChildren } from "react";

export const Layout = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 md:px-8">
        {children}
      </main>
      <Footer />
    </div>
  );
};
