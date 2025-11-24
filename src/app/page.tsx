import { Header } from "@/components/Header";
import { About } from "@/components/About";
import { ExperienceShowcase, ProjectShowcase, EducationShowcase, ExtracurricularShowcase, CertificationsShowcase } from "@/components/Showcases";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="container mx-auto flex-1 px-4">
        <About />
        <EducationShowcase />
        <ExperienceShowcase />
        <ProjectShowcase />
        <Skills />
        <CertificationsShowcase />
        <ExtracurricularShowcase />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
