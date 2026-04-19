import { ReactNode, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AnimatedGrid from "./AnimatedGrid";
import ScrollToTop from "./ScrollToTop";
import { useLocation } from "react-router-dom";

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen relative flex flex-col">
      <AnimatedGrid />
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <ScrollToTop />
      <Footer />
    </div>
  );
}
