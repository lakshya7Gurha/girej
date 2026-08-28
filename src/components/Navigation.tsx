import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { name: "Home", to: "/" },
  { name: "About Us", to: "/about" },
  { name: "Products", to: "/products" },
  { name: "Bulk Supply", to: "/bulk-supply" },
  { name: "In Media", to: "/media" },
  { name: "FAQ", to: "/faq" },
  { name: "Contact Us", to: "/contact" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsScrolled(window.scrollY > 10);
      }, 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    // Scroll to top on page navigation
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const isActive = (to: string) => {
    if (to === "/") return location.pathname === "/";
    return location.pathname.startsWith(to);
  };

  return (
    <nav
      className={`fixed top-0 w-full transition-all duration-300 z-[60] ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-soft"
          : "bg-background/90 backdrop-blur-sm border-b border-border/20 shadow-soft"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-18">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" aria-label="GIREJ Home">
              <img
                src="/lovable-uploads/261dc2c9-3f90-4de4-955b-daf93b4c18f4.png"
                alt="GIREJ - A2 Cow Milk Products, Established 2014"
                className="h-10 sm:h-12 lg:h-14 w-auto transition-transform duration-200 hover:scale-105"
                width="56"
                height="56"
                loading="eager"
                decoding="async"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-1 xl:space-x-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.to}
                  className={`px-3 py-2 text-sm xl:text-base font-medium transition-all duration-200 rounded-lg ${
                    isActive(item.to)
                      ? "text-earth-green bg-earth-green/10 font-semibold"
                      : "text-foreground hover:text-earth-green hover:bg-earth-green/5"
                  }`}
                  aria-current={isActive(item.to) ? "page" : undefined}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* A2 Milk Sister Site */}
          <div className="hidden lg:block">
            <a
              href="https://a2.girej.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold rounded-full bg-golden-accent/20 text-farmer-brown border border-golden-accent/40 hover:bg-golden-accent/35 hover:border-golden-accent/70 transition-all duration-200 shadow-sm"
              aria-label="Visit A2 Milk by GIREJ"
            >
              <span className="w-2 h-2 rounded-full bg-golden-accent animate-pulse inline-block" />
              A2 Milk ↗
            </a>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button
              variant="hero"
              size="sm"
              className="min-h-[48px] sm:min-h-[52px] px-5 xl:px-6 text-sm xl:text-base font-semibold shadow-soft hover:shadow-elevated transition-all duration-300"
              onClick={() => navigate("/contact")}
              aria-label="Get a quote for A2 cow ghee"
            >
              Get Quote
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="min-h-[44px] min-w-[44px] p-2 touch-manipulation"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden animate-fade-in z-[70] relative">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background/98 backdrop-blur-md border-t border-border rounded-b-xl shadow-elevated">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.to}
                  className={`block px-4 py-4 text-base font-medium transition-all duration-200 rounded-lg min-h-[48px] touch-manipulation ${
                    isActive(item.to)
                      ? "text-earth-green bg-earth-green/10 font-semibold"
                      : "text-foreground hover:text-earth-green hover:bg-earth-green/5"
                  }`}
                  aria-current={isActive(item.to) ? "page" : undefined}
                >
                  {item.name}
                </Link>
              ))}
              <a
                href="https://a2.girej.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-4 text-base font-semibold text-farmer-brown bg-golden-accent/15 border border-golden-accent/30 rounded-xl min-h-[48px] touch-manipulation hover:bg-golden-accent/25 transition-all duration-200"
                onClick={() => setIsOpen(false)}
                aria-label="Visit A2 Milk by GIREJ"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-golden-accent animate-pulse" />
                🥛 A2 Milk — a2.girej.com
                <span className="ml-auto text-farmer-brown/60 text-sm">↗</span>
              </a>
              <div className="pt-4 pb-2">
                <Button
                  variant="hero"
                  size="lg"
                  className="w-full min-h-[52px] text-base sm:text-lg font-semibold py-3.5 px-6 touch-manipulation shadow-soft"
                  onClick={() => navigate("/contact")}
                  aria-label="Get a quote for A2 cow ghee"
                >
                  Get Quote
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;