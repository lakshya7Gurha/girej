import { Outlet } from "react-router-dom";
import Navigation from "@/components/Navigation";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-farmer-brown text-white py-8 sm:py-10 lg:py-12 safe-area-bottom">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <h3 className="text-xl sm:text-2xl font-bold text-golden-accent mb-3 sm:mb-4">GIREJ</h3>
          <p className="text-white/80 mb-3 sm:mb-4 text-sm sm:text-base">
            India's first A2 dairy social enterprise, committed to ethical sourcing and farmer welfare.
          </p>
          <div className="text-xs sm:text-sm text-white/60">
            © 2024 GIREJ. All rights reserved.
          </div>
        </div>
        <div>
          <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Quick Links</h4>
          <div className="space-y-2 text-white/80 text-sm sm:text-base">
            <div>
              <Link to="/about" className="hover:text-golden-accent transition-colors min-h-[44px] flex items-center">
                About Us
              </Link>
            </div>
            <div>
              <Link to="/about#impact" className="hover:text-golden-accent transition-colors min-h-[44px] flex items-center">
                Our Impact
              </Link>
            </div>
            <div>
              <Link to="/products" className="hover:text-golden-accent transition-colors min-h-[44px] flex items-center">
                Products
              </Link>
            </div>
            <div>
              <Link to="/faq" className="hover:text-golden-accent transition-colors min-h-[44px] flex items-center">
                FAQ
              </Link>
            </div>
            <div>
              <Link to="/contact" className="hover:text-golden-accent transition-colors min-h-[44px] flex items-center">
                Contact
              </Link>
            </div>
            <div>
              <Link to="/sitemap" className="hover:text-golden-accent transition-colors min-h-[44px] flex items-center">
                Sitemap
              </Link>
            </div>
            <div>
              <a
                href="https://a2.girej.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-golden-accent transition-colors min-h-[44px] flex items-center gap-1.5 text-golden-accent/90 font-medium"
              >
                🥛 A2 Milk ↗
              </a>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Contact</h4>
          <div className="space-y-2 text-white/80 text-sm sm:text-base">
            <div className="break-words">krishi.naturals@gmail.com</div>
            <div>+91 9004850052</div>
            <div className="break-words">Makarpura GIDC, Vadodara, Gujarat 390010</div>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

const Layout = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Skip Navigation Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-earth-green text-white px-4 py-2 rounded-md z-[100] font-medium transition-all duration-200"
        aria-label="Skip to main content"
      >
        Skip to main content
      </a>
      <Navigation />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
};

export default Layout;
