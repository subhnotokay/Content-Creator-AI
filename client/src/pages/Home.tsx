import { PageTransition } from "@/components/PageTransition";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Droplet, Activity, ShieldCheck, HeartPulse } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const steps = [
    { icon: <ShieldCheck className="h-8 w-8 text-primary" />, title: "Register", desc: "Sign up as a donor with basic health info." },
    { icon: <Activity className="h-8 w-8 text-primary" />, title: "Health Check", desc: "Quick screening to ensure you're fit to donate." },
    { icon: <Droplet className="h-8 w-8 text-accent" />, title: "Donate", desc: "A safe, 15-minute blood donation process." },
    { icon: <HeartPulse className="h-8 w-8 text-primary" />, title: "Save Lives", desc: "Your blood is tested and given to a patient in need." },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5 -z-10" />
          <div className="container mx-auto px-4 text-center max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6">
                Be a Hero Today
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
                Donate Blood, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70">
                  Save Lives
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                A single drop of your blood can give someone a second chance at life. Join our community of life-savers.
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <Button asChild size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-lg px-8 h-14 rounded-full shadow-lg shadow-primary/25">
                  <Link href="/donate">Become a Donor</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 h-14 rounded-full border-2">
                  <Link href="/request">Request Blood</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-white border-y">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border">
              {[
                { label: "Active Donors", value: "2,500+" },
                { label: "Lives Saved", value: "7,000+" },
                { label: "Hospitals Partnered", value: "45" },
                { label: "Blood Units Collected", value: "12,000+" },
              ].map((stat, i) => (
                <div key={i} className="text-center px-4">
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">{stat.value}</h3>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                The donation process is simple, fast, and highly rewarding. Here's what to expect when you step into our clinics.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, i) => (
                <PageTransition key={i} className="bg-card p-8 rounded-2xl shadow-sm border text-center hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                </PageTransition>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
