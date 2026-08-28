import HeroSection from "@/components/HeroSection";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Leaf, Newspaper, PhoneCall, HelpCircle, Truck } from "lucide-react";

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
    </>
  );
};

export default Index;
