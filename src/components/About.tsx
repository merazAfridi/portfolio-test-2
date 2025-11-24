
'use client';
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export function About() {
  return (
    <section id="about" className="flex items-center justify-center py-20 md:py-32 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up text-center md:text-left" style={{ animationDelay: '0.2s' }}>
            <h1 className="text-5xl md:text-6xl font-bold whitespace-nowrap">Hi, I’m Gazi Meraz Mehedi</h1>
            <h2 className="text-xl font-semibold mt-2">
              <span className="text-gradient">Aspiring Machine Learning Engineer</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              I am a Computer Science and Engineering graduate with experience in <b>Machine Learning</b>, <b>Computer Vision</b>, <b>Data Science</b> and <b>Natural Language Processing</b>. I have worked on projects involving predictive modeling, pattern recognition, image processing, cloud platforms and full-stack development. I have developed skills in predictive analytics, image processing, cloud deployment and full-stack development.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
                I'm a good communicator, a team player and someone who enjoys taking the lead when needed. I have experience in event management and also enjoy graphic design. I am always open to learning new things, working on meaningful projects and collaborating with others to create useful and impactful solutions.
            </p>
            <div className="mt-8 flex justify-center md:justify-start gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-4 text-lg shadow-lg shadow-primary/20 transition-all hover:scale-105">
                <Link href="#projects">Explore my work</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Image 
              src="/images/meraz.jpg" 
              alt="Gazi Meraz Mehedi" 
              width={500} 
              height={500}
              className="object-cover rounded-full shadow-2xl shadow-primary/20"
              data-ai-hint="professional portrait developer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
