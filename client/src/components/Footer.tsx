import { Link } from "wouter";
import { Heart, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t py-12 mt-20">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <Link href="/" className="flex items-center gap-2 text-primary font-display text-xl font-bold mb-4">
            <Heart className="h-6 w-6 text-accent fill-accent/20" />
            <span>LifeSource</span>
          </Link>
          <p className="text-muted-foreground text-sm max-w-sm">
            Connecting generous blood donors with patients in need. Every drop counts. Join our mission to save lives today.
          </p>
        </div>
        
        <div>
          <h4 className="font-display font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/donate" className="hover:text-primary transition-colors">Become a Donor</Link></li>
            <li><Link href="/request" className="hover:text-primary transition-colors">Request Blood</Link></li>
            <li><Link href="/faq" className="hover:text-primary transition-colors">FAQs</Link></li>
            <li><Link href="/admin/login" className="hover:text-primary transition-colors">Admin Portal</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-display font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> 1-800-DONATE-NOW</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> support@lifesource.org</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> 123 Health Ave, Medical District</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 pt-8 mt-8 border-t border-border text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} LifeSource Blood Donation. All rights reserved.
      </div>
    </footer>
  );
}
