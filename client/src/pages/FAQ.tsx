import { PageTransition } from "@/components/PageTransition";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      q: "Who can donate blood?",
      a: "Most healthy adults between 18 and 65 years old who weigh at least 50 kg can donate blood. You must be in good general health and not suffer from any transmittable diseases."
    },
    {
      q: "How often can I donate blood?",
      a: "Whole blood donors can typically donate every 56 days (8 weeks). This allows your body enough time to replenish its red blood cell supply."
    },
    {
      q: "Is it safe to donate blood?",
      a: "Yes. Donating blood is completely safe. New, sterile, disposable equipment is used for each donor, so there is no risk of contracting a blood-borne infection during the donation process."
    },
    {
      q: "How long does a blood donation take?",
      a: "The entire process, from registration to post-donation refreshments, takes about 45 minutes to an hour. The actual blood draw usually only takes 8-10 minutes."
    },
    {
      q: "What should I do to prepare for a donation?",
      a: "Get plenty of rest the night before, drink extra liquids (water or juice), and eat a healthy, low-fat meal before donating. Don't donate on an empty stomach."
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-12 md:py-20">
        <PageTransition className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <HelpCircle className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-lg text-muted-foreground">Find answers to common questions about blood donation.</p>
          </div>

          <Accordion type="single" collapsible className="w-full bg-card rounded-2xl border shadow-sm p-6">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="last:border-0">
                <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </PageTransition>
      </main>
      <Footer />
    </div>
  );
}
