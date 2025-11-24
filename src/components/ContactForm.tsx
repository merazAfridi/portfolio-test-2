'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Mail } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="w-full py-20 md:py-24 scroll-mt-24 animated-border">
      <div className="p-4 md:p-8">
        <div className="max-w-4xl text-center mx-auto">
          <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Get in Touch</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">I'm open to work, collaborations, and networking.</p>
          </div>
          
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
            If you have an exciting project in mind, want to collaborate, or simply wish to connect, let&apos;s initiate a conversation.
          </p>

          <div className="mt-8">
              <Button asChild variant="ghost" size="lg">
                  <Link href="mailto:meraz.afridi@gmail.com" className="flex items-center gap-2 text-lg text-primary hover:text-primary/90">
                      <Mail size={24} />
                      <span>meraz.afridi@gmail.com</span>
                  </Link>
              </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
