import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Fleet", href: "/fleet" },
    { name: "Safety", href: "/safety" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled || isOpen ? "bg-background/90 backdrop-blur-md shadow-sm border-b border-border/40 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2 group cursor-pointer">
            <div className="relative">
               <Plane className={`h-8 w-8 transform -rotate-45 transition-colors duration-300 ${scrolled || isOpen ? "text-primary" : "text-white"}`} />
            </div>
            <span className={`font-display font-bold text-2xl tracking-tight transition-colors duration-300 ${scrolled || isOpen ? "text-foreground" : "text-white"}`}>
              SkyLimit<span className={scrolled || isOpen ? "text-primary" : "text-blue-300"}>Aviation</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === link.href 
                    ? "text-primary font-semibold" 
                    : scrolled ? "text-muted-foreground" : "text-white/90 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link href="/contact">
              <Button 
                variant={scrolled ? "default" : "secondary"}
                className={scrolled ? "" : "bg-white text-primary hover:bg-white/90 border-none"}
              >
                Book Now
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-colors ${
                scrolled || isOpen ? "text-foreground hover:bg-muted" : "text-white hover:bg-white/10"
              }`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute w-full bg-background border-b border-border/50 animate-in slide-in-from-top-5">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <div 
                  className={`block px-3 py-2 rounded-md text-base font-medium cursor-pointer ${
                    location === link.href
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-muted hover:text-primary"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </div>
              </Link>
            ))}
            <div className="pt-4 pb-2 px-3">
               <Link href="/contact" onClick={() => setIsOpen(false)}>
                <Button className="w-full">Book a Flight</Button>
               </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
