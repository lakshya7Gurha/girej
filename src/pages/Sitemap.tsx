import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ArrowRight, Home, Users, Leaf, Truck, Newspaper, HelpCircle, PhoneCall, FileCode, ExternalLink, Milk } from "lucide-react";

const sitePages = [
  {
    title: "Main Pages",
    description: "Primary landing pages and information hubs",
    links: [
      { name: "Home", path: "/", desc: "Main landing page with overview & key value propositions", icon: Home },
      { name: "About Us", path: "/about", desc: "Our history, mission, farmer empowerment & certifications", icon: Users },
      { name: "Products", path: "/products", desc: "A2 Gir cow ghee range, packaging specs & supply chain", icon: Leaf },
      { name: "Bulk Supply", path: "/bulk-supply", desc: "B2B wholesale, MOQs, packaging & private label supply", icon: Truck },
      { name: "In Media", path: "/media", desc: "Press articles, features & recognition (YourStory, Upaya)", icon: Newspaper },
      { name: "FAQ", path: "/faq", desc: "Frequently asked questions regarding orders, quality & delivery", icon: HelpCircle },
      { name: "Contact Us", path: "/contact", desc: "Request bulk quotes, sample inquiries & reach out directly", icon: PhoneCall },
    ],
  },
  {
    title: "Product & Partnership Offerings",
    description: "Specialized offerings for wholesalers, brands & exporters",
    links: [
      { name: "15 KG Bulk Tin Supply", path: "/products", desc: "Standard commercial volume for food manufacturers & distributors", icon: Leaf },
      { name: "Private Label Packaging", path: "/bulk-supply", desc: "Custom branding & jar sizes (500ml & 1L) for retail brands", icon: Truck },
      { name: "Ethical Supply Chain", path: "/products", desc: "Transparent 4-stage processing from Gir cow farmers to final delivery", icon: Leaf },
      { name: "Farmer Welfare & Social Impact", path: "/about", desc: "Supporting over 5,000+ indigenous dairy farmers in Gujarat", icon: Users },
    ],
  },
];

const Sitemap = () => {
  return (
    <div className="pt-24 sm:pt-28 pb-16 lg:pb-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <Badge variant="secondary" className="mb-3">
            Index & Navigation
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            GIREJ <span className="text-earth-green">Site Map</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Easily navigate and explore all pages, resources, and B2B solutions across GIREJ.
          </p>
        </div>

        {/* XML Sitemap Callout for Webmasters / Google Console */}
        <Card className="p-6 sm:p-8 bg-gradient-to-r from-earth-green/10 via-background to-golden-accent/10 border-earth-green/20 mb-12 shadow-soft">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-earth-green/15 text-earth-green flex items-center justify-center flex-shrink-0 mt-1 sm:mt-0">
                <FileCode className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-foreground mb-1">
                  Google Search Console XML Sitemap
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  For search engines and crawlers to index all live routes:
                  <code className="ml-1.5 px-2 py-0.5 rounded bg-muted font-mono text-xs text-foreground">
                    https://girej.com/sitemap.xml
                  </code>
                </p>
              </div>
            </div>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-earth-green hover:bg-earth-green/90 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all shadow-sm hover:shadow whitespace-nowrap"
            >
              View XML Sitemap
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </Card>

        {/* Category Sections */}
        <div className="space-y-12">
          {sitePages.map((section, idx) => (
            <div key={idx}>
              <div className="mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">{section.title}</h2>
                <p className="text-sm text-muted-foreground">{section.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {section.links.map((link, linkIdx) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={linkIdx}
                      to={link.path}
                      className="group p-5 rounded-2xl border border-border/80 bg-card hover:border-earth-green/40 hover:shadow-elevated transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="w-10 h-10 rounded-lg bg-earth-green/10 text-earth-green flex items-center justify-center">
                            <Icon className="w-5 h-5" />
                          </div>
                          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-earth-green group-hover:translate-x-1 transition-all" />
                        </div>
                        <h3 className="text-base font-semibold text-foreground group-hover:text-earth-green transition-colors mb-1">
                          {link.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {link.desc}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-border/50 text-xs font-mono text-muted-foreground">
                        {link.path}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Sister Ecosystem */}
          <div>
            <div className="mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">Sister Initiatives</h2>
              <p className="text-sm text-muted-foreground">Ecosystem brands and sister domains</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <a
                href="https://a2.girej.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl border border-golden-accent/30 bg-golden-accent/5 hover:border-golden-accent/60 hover:shadow-elevated transition-all duration-200 flex items-start justify-between"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-golden-accent/20 text-farmer-brown flex items-center justify-center flex-shrink-0">
                    <Milk className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground group-hover:text-farmer-brown transition-colors mb-1">
                      GIREJ A2 Milk (a2.girej.com)
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      Farm-fresh pure A2 Gir cow milk doorstep delivery directly from our farmer network.
                    </p>
                    <div className="mt-3 text-xs font-mono text-golden-accent">
                      https://a2.girej.com/ ↗
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-farmer-brown group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sitemap;
