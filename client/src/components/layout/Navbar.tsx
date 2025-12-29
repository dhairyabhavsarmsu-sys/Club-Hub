import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import logo from "@assets/generated_images/code_vimarsh_logo_orange_white.png";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/recruitment", label: "Recruitment" },
    { href: "/learning", label: "Resources" },
    { href: "/events/live", label: "Events" },
    { href: "/news", label: "News" },
    { href: "/team", label: "Team" },
  ];

  return (
    <nav className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container flex h-16 max-w-screen-2xl items-center px-4">
        <Link href="/">
          <a className="mr-6 flex items-center space-x-2">
            <img src={logo} alt="Code Vimarsh" className="h-8 w-8 object-contain" />
            <span className="hidden font-heading font-bold sm:inline-block text-primary text-xl tracking-tighter">
              CODE VIMARSH
            </span>
          </a>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-4 md:justify-end">
          <nav className="flex items-center space-x-6 text-sm font-medium hidden md:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  className={cn(
                    "transition-colors hover:text-primary",
                    location === link.href || (link.href !== "/" && location.startsWith(link.href))
                      ? "text-primary"
                      : "text-foreground/60"
                  )}
                >
                  {link.label}
                </a>
              </Link>
            ))}
          </nav>
          <Button
            variant="ghost"
            className="px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </div>
      </div>
      {isOpen && (
        <div className="container md:hidden pb-4">
          <nav className="flex flex-col space-y-4">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    location === link.href ? "text-primary" : "text-foreground/60"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </nav>
  );
}
