import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HelpCircle, CheckCircle2 } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { openWhatsAppForQuote } from "@/services/whatsappService";
import { useNavigate } from "react-router-dom";

const FAQSection = () => {
  const { ref: sectionRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '-50px',
  });
  const navigate = useNavigate();

  const faqs = [
    {
      question: "Who are the top suppliers or brands offering bulk A2 cow ghee in India?",
      answer: "There are many suppliers offering bulk A2 cow ghee and private-label services, but it's important to choose brands that work directly with farmers and operate in regions known for authentic indigenous cows. States like Gujarat and Rajasthan have strong populations of Gir, Tharparkar, and Rathi cows, increasing the likelihood of sourcing pure A2 desi cow ghee."
    },
    {
      question: "How can I verify the authenticity of A2 ghee in bulk orders? What certifications should I check before buying?",
      answer: "Since A2 ghee is pure fat, it cannot be verified through an A2 protein test alone. Instead, check:\n\n• The supplier's sourcing model (direct farm linkages)\n• The region they work in\n• The number of indigenous cows/farmers they are connected with\n• Their manufacturing process (Bilona vs. cream-based)\n\nFor purity, rely on FSSAI-approved tests, such as:\n\n• Nutritional analysis\n• Adulteration and contamination checks\n• Fat profile and quality parameters\n\nThese ensure the ghee meets authentic A2 and purity standards."
    },
    {
      question: "What is the fair wholesale price of A2 or A2 Bilona ghee in bulk?",
      answer: "Prices vary by region and brand, but a fair wholesale rate typically ranges between ₹900 to ₹1,400 per litre for authentic A2 or A2 Bilona ghee."
    },
    {
      question: "Is the ghee made using the Bilona process or a cream-based method? Which cow breeds are used, and why is A2 ghee more expensive?",
      answer: "Girej A2 Ghee is produced using the traditional Bilona method from pure Gir cows of Gujarat. We work directly with 5,000+ Gir cow farmers.\n\nIt takes 25–30 litres of A2 milk to produce 1 litre of Gir cow ghee, which is why authentic A2 ghee is naturally more expensive than regular or cream-based ghee."
    },
    {
      question: "Can I get samples before placing a bulk A2 ghee order?",
      answer: "Yes, we provide sample jars for evaluation before confirming a bulk order."
    },
    {
      question: "Do suppliers offer custom or private-label packaging for bulk A2 ghee?",
      answer: "Yes, we offer custom private-label and white-label packaging tailored to your brand requirements."
    },
    {
      question: "What is the shelf life of bulk A2 ghee?",
      answer: "When stored in a dry, cool environment in food-grade steel or glass containers, A2 cow ghee can easily remain fresh for up to one year."
    },
    {
      question: "What is the average delivery time for bulk A2 ghee orders?",
      answer: "Bulk A2 ghee orders typically take 7 to 10 days, depending on order size and packaging requirements."
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="faq" 
      className={`py-6 sm:py-8 lg:py-12 bg-background scroll-mt-20 md:scroll-mt-24 transition-all duration-1000 mobile-tight-spacing ${
        isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-8 lg:mb-12">
          <Badge variant="secondary" className="mb-3 sm:mb-4">
            FAQ
          </Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4 lg:mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Bulk A2 Ghee Supply – <span className="text-earth-green font-semibold">Girej</span>
          </p>
        </div>

        <div className="mb-8 sm:mb-10 lg:mb-12">
          <Accordion type="single" collapsible className="w-full space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border border-border rounded-lg px-4 sm:px-6 bg-card hover:bg-muted/30 transition-colors duration-200"
              >
                <AccordionTrigger className="text-left py-4 sm:py-5 hover:no-underline group">
                  <div className="flex items-start space-x-3 sm:space-x-4 flex-1">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-6 h-6 sm:w-7 sm:h-7 bg-earth-green/10 rounded-full flex items-center justify-center group-hover:bg-earth-green/20 transition-colors">
                        <HelpCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-earth-green" />
                      </div>
                    </div>
                    <span className="text-base sm:text-lg md:text-xl font-semibold text-foreground pr-4 sm:pr-6 leading-relaxed">
                      {faq.question}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-0 pb-4 sm:pb-5 px-0">
                  <div className="pl-9 sm:pl-11 pr-4 sm:pr-6">
                    <div className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
                      {faq.answer}
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-br from-earth-green/10 to-trust-blue/10 rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="flex items-center justify-center mb-4 sm:mb-6">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-earth-green/20 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7 text-earth-green" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-3 sm:mb-4">
            Still Have Questions?
          </h3>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
            Our team is here to help you with any questions about bulk A2 ghee supply, pricing, or custom requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-earth-green hover:bg-earth-green/90 text-white font-semibold py-3.5 px-6 sm:py-4 sm:px-8 lg:py-5 lg:px-10 text-base sm:text-lg lg:text-xl min-h-[52px] sm:min-h-[56px] lg:min-h-[60px] touch-manipulation shadow-elevated hover:shadow-trust transition-all duration-300 w-full sm:w-auto"
              onClick={() => navigate('/contact')}
            >
              Get in Touch
            </Button>
            <Button 
              variant="outline"
              size="lg" 
              className="border-earth-green text-earth-green hover:bg-earth-green hover:text-white font-semibold py-3.5 px-6 sm:py-4 sm:px-8 lg:py-5 lg:px-10 text-base sm:text-lg lg:text-xl min-h-[52px] sm:min-h-[56px] lg:min-h-[60px] touch-manipulation border-2 shadow-soft hover:shadow-elevated transition-all duration-300 w-full sm:w-auto"
              onClick={() => openWhatsAppForQuote()}
            >
              💬 Chat on WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

