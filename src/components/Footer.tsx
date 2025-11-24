
'use client';
import { Github, Twitter, Linkedin, Facebook, Instagram, Youtube } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

const socialLinks = [
    { icon: Twitter, href: "https://twitter.com/meraz_afridi", name: "Twitter" },
    { icon: Linkedin, href: "https://linkedin.com/in/meraz-afridi", name: "LinkedIn" },
    { icon: Github, href: "https://github.com/merazAfridi", name: "GitHub" },
    { icon: Facebook, href: "https://fb.com/merxzz.afridi", name: "Facebook" },
    { icon: Instagram, href: "https://instagram.com/merxzz.afridi", name: "Instagram" },
    { icon: Youtube, href: "https://www.youtube.com/c/@merazafridi1115", name: "Youtube" },
];


export function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full bg-background py-6 border-t">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          {year ? `© ${year} Gazi Meraz Mehedi. All rights reserved.` : `© ${new Date().getFullYear()} Gazi Meraz Mehedi. All rights reserved.`}
        </p>
        <div className="flex gap-4">
           {socialLinks.map(link => (
                <Link key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <link.icon size={20} />
                    <span className="sr-only">{link.name}</span>
                </Link>
           ))}
        </div>
      </div>
    </footer>
  );
}
