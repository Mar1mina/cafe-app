import Link from "next/link";
import { Coffee, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-amber-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-amber-600 rounded-full flex items-center justify-center">
                <Coffee className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">
                Café<span className="text-amber-500">Aroma</span>
              </span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">
              Where every cup tells a story. Crafted with passion, served with love since 2010.
            </p>
            <div className="flex gap-4 mt-5">
              <a href="#" className="text-stone-400 hover:text-amber-400 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-stone-400 hover:text-amber-400 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-stone-400 hover:text-amber-400 transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-amber-400 font-semibold mb-4 text-sm uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Menu" },
                { href: "/news", label: "News" },
                { href: "/delivery", label: "Order Delivery" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-stone-400 hover:text-amber-300 text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-amber-400 font-semibold mb-4 text-sm uppercase tracking-widest">Opening Hours</h3>
            <ul className="space-y-2 text-sm text-stone-400">
              <li className="flex justify-between"><span>Mon – Fri</span><span className="text-amber-200">7am – 10pm</span></li>
              <li className="flex justify-between"><span>Saturday</span><span className="text-amber-200">8am – 11pm</span></li>
              <li className="flex justify-between"><span>Sunday</span><span className="text-amber-200">9am – 9pm</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-amber-400 font-semibold mb-4 text-sm uppercase tracking-widest">Contact</h3>
            <ul className="space-y-3 text-sm text-stone-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-amber-500 shrink-0" />
                <span>123 Coffee Lane, Brew City, BC 10001</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span>hello@cafearoma.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-stone-500 text-xs">&copy; {new Date().getFullYear()} CaféAroma. All rights reserved.</p>
          <p className="text-stone-600 text-xs">Made with ♥ for coffee lovers</p>
        </div>
      </div>
    </footer>
  );
}
