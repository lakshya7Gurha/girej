import HeroSection from "@/components/HeroSection";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Leaf, Newspaper, PhoneCall, HelpCircle, Truck, ExternalLink } from "lucide-react";

const teasers = [
  {
    icon: Users,
    title: "About Us",
    description: "India's first A2 dairy social enterprise — our story, mission, and the farmers we empower.",
    to: "/about",
    color: "bg-earth-green/10 text-earth-green border-earth-green/20",
    iconColor: "text-earth-green",
  },
  {
    icon: Leaf,
    title: "Our Products",
    description: "FSSAI-certified A2 Gir cow ghee in bulk. See our range, certifications, and supply chain.",
    to: "/products",
    color: "bg-trust-blue/10 text-trust-blue border-trust-blue/20",
    iconColor: "text-trust-blue",
  },
  {
    icon: Truck,
    title: "Bulk Supply",
    description: "Flexible packaging, MOQs, private label options — built for B2B buyers and exporters.",
    to: "/bulk-supply",
    color: "bg-golden-accent/10 text-farmer-brown border-golden-accent/20",
    iconColor: "text-farmer-brown",
  },
  {
    icon: Newspaper,
    title: "In the Media",
    description: "Press coverage from YourStory, Upaya and more — see what the world says about GIREJ.",
    to: "/media",
    color: "bg-earth-green/10 text-earth-green border-earth-green/20",
    iconColor: "text-earth-green",
  },
  {
    icon: HelpCircle,
    title: "FAQ",
    description: "Common questions about pricing, minimum orders, delivery, and certifications.",
    to: "/faq",
    color: "bg-trust-blue/10 text-trust-blue border-trust-blue/20",
    iconColor: "text-trust-blue",
  },
  {
    icon: PhoneCall,
    title: "Contact Us",
    description: "Ready to place a bulk order? Get a custom quote within 24 hours.",
    to: "/contact",
    color: "bg-golden-accent/10 text-farmer-brown border-golden-accent/20",
    iconColor: "text-farmer-brown",
  },
];

const Index = () => {
  return (
    <>
      <HeroSection />

      {/* Quick Navigation Teasers */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3">
              Explore <span className="text-earth-green">GIREJ</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about partnering with India's most trusted A2 ghee supplier.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {teasers.map((teaser) => {
              const Icon = teaser.icon;
              return (
                <Link
                  key={teaser.to}
                  to={teaser.to}
                  className={`group block rounded-2xl border p-6 transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 ${teaser.color}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-white/60 flex items-center justify-center shadow-sm">
                      <Icon className={`w-5 h-5 ${teaser.iconColor}`} />
                    </div>
                    <ArrowRight
                      className={`w-5 h-5 ${teaser.iconColor} opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300`}
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{teaser.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{teaser.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* A2 Milk Sister Site Banner */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-golden-accent/10 via-background to-earth-green/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-farmer-brown to-farmer-brown/80 shadow-2xl">
            {/* Decorative circles */}
            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-golden-accent/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-earth-green/20 blur-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 p-8 sm:p-10 lg:p-14">
              {/* Left content */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start lg:items-center gap-5 text-center sm:text-left">
                {/* Milk icon */}
                <div className="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shadow-xl backdrop-blur-sm">
                  <span className="text-4xl sm:text-5xl" role="img" aria-label="A2 Milk">🥛</span>
                </div>

                <div>
                  <div className="inline-flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-golden-accent animate-pulse" />
                    <span className="text-golden-accent text-xs sm:text-sm font-semibold uppercase tracking-widest">
                      Sister Brand
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2 leading-tight">
                    GIREJ A2 Milk
                  </h2>
                  <p className="text-white/75 text-sm sm:text-base lg:text-lg max-w-lg leading-relaxed">
                    Fresh, pure A2 milk from our network of 5,000+ Gir cow farmers — now available for home delivery. Same trust, same farmers, same purity.
                  </p>
                  <p className="mt-2 text-golden-accent/90 text-sm font-medium">
                    a2.girej.com
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="flex-shrink-0">
                <a
                  href="https://a2.girej.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 bg-golden-accent hover:bg-golden-accent/90 text-farmer-brown font-bold text-base sm:text-lg px-7 sm:px-9 py-4 sm:py-5 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5 min-h-[56px] touch-manipulation whitespace-nowrap"
                  aria-label="Visit GIREJ A2 Milk website"
                >
                  Visit A2 Milk
                  <ExternalLink className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;

