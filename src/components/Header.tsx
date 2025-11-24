
'use client';

import Link from "next/link";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { useState } from "react";
import { Menu } from "lucide-react";

export function Header() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#education", label: "Education" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#certifications", label: "Certifications" },
    { href: "#extracurricular", label: "Leadership" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="flex h-20 items-center justify-between px-4 md:px-10">
        <Link href="/" className="text-2xl font-bold text-foreground">
          Gazi Meraz
        </Link>
        <div className="flex-1"></div>
        <div className="hidden md:flex md:items-center md:gap-6">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} className="nav-link">{link.label}</Link>
            ))}
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <div className="flex flex-col gap-4 p-4">
              <Link href="/" className="text-2xl font-bold text-foreground mb-4" onClick={() => setOpen(false)}>
                Gazi Meraz
              </Link>
              {navLinks.map(link => (
                <Link key={link.href} href={link.href} className="nav-link-mobile" onClick={() => setOpen(false)}>{link.label}</Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </nav>
      <style jsx>{`
        .nav-link {
          display: inline-block;
          padding: 8px 16px;
          border: 1px solid hsl(var(--border));
          border-radius: 0.375rem; /* 6px */
          background-color: transparent;
          color: hsl(var(--foreground));
          text-decoration: none;
          font-weight: 500;
          font-size: 1rem;
          transition: all 0.2s ease-in-out;
          text-align: center;
        }
        .nav-link:hover, .nav-link:focus {
          background-color: hsl(var(--primary));
          color: hsl(var(--primary-foreground));
          border-color: hsl(var(--primary));
        }
        .nav-link-mobile {
          font-size: 1.25rem;
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          transition: background-color 0.2s ease-in-out;
        }
        .nav-link-mobile:hover {
          background-color: hsl(var(--accent));
        }
      `}</style>
    </header>
  );
}
