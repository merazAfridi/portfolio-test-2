'use client';

import { useState, useEffect } from 'react';
import type { Project, Experience, Certification } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import { Skeleton } from './ui/skeleton';
import { placeholderProjects, placeholderExperiences, placeholderEducation, placeholderExtracurricular, placeholderCertifications } from '@/lib/placeholder-data';
import { useInView } from 'react-intersection-observer';
import { Github, ArrowUpRight, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';

function ProjectCard({ project }: { project: Project }) {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });
  return (
    <div ref={ref} className={`bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
        <div className="relative h-64 w-full">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover"
            data-ai-hint={project.imageHint}
          />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2 text-primary min-h-[56px]">{project.title}</h3>
          <p className="text-muted-foreground mb-4 min-h-[100px]">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <div key={tag} className="text-xs bg-secondary text-secondary-foreground rounded-full px-3 py-1">
                {tag}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4">
              <Link href={project.github || '#'} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Github size={24} />
              </Link>
              <Link href={project.link} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <ArrowUpRight size={24} />
              </Link>
          </div>
        </div>
    </div>
  );
}

function ExperienceCard({ experience }: { experience: Experience }) {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });
  return (
     <div ref={ref} className={`w-full md:w-4/5 lg:w-3/4 ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
        <div className="bg-background p-6 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:border-l-4 border-primary">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-1">
                <h5 className="font-bold text-lg text-foreground">{experience.title}</h5>
                <p className="text-sm text-muted-foreground font-medium">{experience.period}</p>
            </div>
            <h6 className="text-primary font-semibold mb-2">{experience.company}</h6>
            <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                {experience.description.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    </div>
  );
}

function EducationCard({ experience }: { experience: Experience }) {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });
  return (
    <div ref={ref} className={`w-full md:w-4/5 lg:w-3/4 ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
      <div className="bg-background p-6 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:border-l-4 border-primary">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-1">
            <h5 className="font-bold text-lg text-foreground">{experience.title}</h5>
            <h6 className="text-sm text-muted-foreground font-medium">{experience.period}</h6>
          </div>
          <p className="text-primary font-semibold mb-2">{experience.company}</p>
          {experience.grade && <p className="text-sm font-semibold text-muted-foreground mt-2">{experience.grade}</p>}
          {experience.description && experience.description.length > 0 &&
            <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground mt-1">
                {experience.description.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
          }
      </div>
    </div>
  );
}

function ProjectSkeleton() {
  return (
    <div className="bg-card rounded-xl overflow-hidden shadow-lg">
      <Skeleton className="h-64 w-full" />
      <div className="p-6">
        <Skeleton className="h-6 w-3/4 mb-4" />
        <Skeleton className="h-4 w-full mb-1" />
        <Skeleton className="h-4 w-5/6 mb-4" />
         <div className="flex flex-wrap gap-2">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-24 rounded-full" />
        </div>
      </div>
    </div>
  )
}

export function ProjectShowcase() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setProjects(placeholderProjects);
      } catch (error) {
        console.error("Error fetching data: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="projects" className="w-full py-20 md:py-24 scroll-mt-24 animated-border">
      <div className="p-4 md:p-8">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">My Projects</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">A showcase of my projects.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => <ProjectSkeleton key={i} />)
          ) : projects.length > 0 ? (
            projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : (
            <p className="col-span-full text-center text-muted-foreground">No projects found.</p>
          )}
        </div>
        <div className="text-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-4 text-lg shadow-lg shadow-primary/20 transition-all hover:scale-105">
                <Link href="https://github.com/merazAfridi" target="_blank" rel="noopener noreferrer">
                    View more projects on GitHub
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}

export function EducationShowcase() {
  const [education, setEducation] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setEducation(placeholderEducation);
      } catch (error) {
        console.error("Error fetching data: ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <section id="education" className="w-full py-20 md:py-24 scroll-mt-24 animated-border">
      <div className="p-4 md:p-8">
       <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Education</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">My educational journey and academic achievements.</p>
        </div>
        <div className="flex flex-col items-center gap-8">
          {loading ? (
             Array.from({ length: 2 }).map((_, i) => <Skeleton key={i} className="h-36 w-full md:w-4/5 lg:w-3/4 rounded-lg" />)
          ) : education.length > 0 ? (
            education.map((item) => (
              <EducationCard key={item.id} experience={item} />
            ))
          ) : (
             <p className="col-span-full text-center text-muted-foreground">No education found.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export function ExperienceShowcase() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setExperiences(placeholderExperiences);
      } catch (error) {
        console.error("Error fetching data: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <section id="experience" className="w-full py-20 md:py-24 scroll-mt-24 animated-border">
      <div className="p-4 md:p-8">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">My Experience</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">A showcase of my professional experience.</p>
        </div>

        <div className="flex flex-col items-center gap-8">
            {loading ? (
                Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-40 w-full md:w-4/5 lg:w-3/4 rounded-lg" />)
            ) : experiences.length > 0 ? (
                experiences.map((experience) => (
                <ExperienceCard key={experience.id} experience={experience} />
                ))
            ) : (
                <p className="col-span-full text-center text-muted-foreground">No experiences found.</p>
            )}
        </div>
      </div>
    </section>
  );
}

export function ExtracurricularShowcase() {
  const [activities, setActivities] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setActivities(placeholderExtracurricular);
      } catch (error) {
        console.error("Error fetching data: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <section id="extracurricular" className="w-full py-20 md:py-24 scroll-mt-24 animated-border">
      <div className="p-4 md:p-8">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Leadership & Extracurricular</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">A showcase of my leadership roles and activities.</p>
        </div>

        <div className="flex flex-col items-center gap-8">
            {loading ? (
                Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-40 w-full md:w-4/5 lg:w-3/4 rounded-lg" />)
            ) : activities.length > 0 ? (
                activities.map((activity) => (
                <ExperienceCard key={activity.id} experience={activity} />
                ))
            ) : (
                <p className="col-span-full text-center text-muted-foreground">No activities found.</p>
            )}
        </div>
      </div>
    </section>
  );
}


function CertificationCard({ certification, delay }: { certification: Certification, delay: number }) {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

  return (
    <div ref={ref} className={`bg-card rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col p-6 ${inView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: `${delay}s` }}>
        <div className="flex items-start gap-4">
            <div className="relative h-16 w-16 flex-shrink-0">
                <Image
                    src={certification.issuerLogoUrl}
                    alt={`${certification.issuer} logo`}
                    fill
                    className="object-contain"
                />
            </div>
            <div className="flex-grow">
                <h3 className="text-lg font-bold text-primary">{certification.title}</h3>
                <p className="text-sm font-semibold text-muted-foreground">{certification.issuer}</p>
                {certification.date && <p className="text-xs text-muted-foreground mt-1">Issued {certification.date}</p>}
            </div>
        </div>
        <div className="mt-4 pt-4 border-t border-border flex-grow">
             <p className="text-sm font-semibold mb-2">Skills:</p>
            <div className="flex flex-wrap gap-2">
                {certification.skills.map((skill) => (
                    <span key={skill} className="text-xs bg-secondary text-secondary-foreground rounded-full px-3 py-1">
                        {skill}
                    </span>
                ))}
            </div>
        </div>
        <div className="mt-4 text-right">
            <Link href={certification.credentialUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
                Show credential <ExternalLink size={14} />
            </Link>
        </div>
    </div>
  );
}


function CertificationSkeleton() {
  return (
    <div className="bg-card rounded-lg shadow-lg p-6">
      <div className="flex items-start gap-4">
        <Skeleton className="h-16 w-16 rounded-md" />
        <div className="flex-grow">
          <Skeleton className="h-5 w-3/4 mb-2" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <Skeleton className="h-4 w-1/4 mb-2" />
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function CertificationsShowcase() {
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCerts = async () => {
      try {
        setCertifications(placeholderCertifications);
      } catch (error) {
        console.error("Error fetching certifications: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCerts();
  }, []);

  return (
    <section id="certifications" className="w-full py-20 md:py-24 scroll-mt-24 animated-border">
      <div className="p-4 md:p-8">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">A collection of my professional credentials and qualifications.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => <CertificationSkeleton key={i} />)
          ) : certifications.length > 0 ? (
            certifications.map((cert, index) => (
              <CertificationCard key={cert.id} certification={cert} delay={index * 0.1} />
            ))
          ) : (
            <p className="col-span-full text-center text-muted-foreground">No certifications found.</p>
          )}
        </div>
      </div>
    </section>
  );
}
