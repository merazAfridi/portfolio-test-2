'use client';

import { useState, useEffect } from 'react';
import type { Skill } from '@/lib/types';
import { Skeleton } from './ui/skeleton';
import Image from 'next/image';
import { placeholderSkills } from '@/lib/placeholder-data';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';


const iconMap: Record<string, string> = {
  'git': '/icons/git.png',
  'github': '/icons/github-light.svg',
  'vs code': '/icons/vscode.svg',
  'vercel': '/icons/Vercel.svg',
  'vite': '/icons/vite.svg',
  'postman': '/icons/postman.svg',
  'c': '/icons/C.png',
  'html': '/icons/html.png',
  'css': '/icons/css.svg',
  'javascript': '/icons/javascript.png',
  'c++': '/icons/cplusplus.png',
  'react': '/icons/react.svg',
  'bootstrap': '/icons/bootstrap.svg',
  'tailwind': '/icons/tailwind.svg',
  'mysql': '/icons/mysql.png',
  'node.js': '/icons/nodejs.svg',
  'express.js': '/icons/express.svg',
  'mongodb': '/icons/mongodb.png',
  'java': '/icons/java.png',
  'python': '/icons/python.png',
  'next.js': '/icons/nextjs.svg',
  'next.js-light': '/icons/nextjs-light.svg',
  'typescript': '/icons/typescript.svg',
  'tailwind css': '/icons/tailwind.svg',
  'firebase': '/icons/firebase.svg',
  'firestore': '/icons/firestore.svg',
  'firestore-light': '/icons/firestore-light.svg',
  'genai': '/icons/gemini.svg',
  'ui/ux design': '/icons/figma.svg',
  'android': '/icons/android.svg',
  'arduino': '/icons/arduino.svg',
  'docker': '/icons/docker.webp',
  'illustrator': '/icons/illustrator.svg',
  'linux': '/icons/linux.svg',
  'matlab': '/icons/matlab.svg',
  'opencv': '/icons/OpenCV.png',
  'oracle': '/icons/oracle.svg',
  'pandas': '/icons/pandas.png',
  'photoshop': '/icons/photoshop.svg',
  'php': '/icons/php.png',
  'pytorch': '/icons/PyTorch_logo_icon.svg.png',
  'scikit-learn': '/icons/Scikit_learn_logo_small.svg.png',
  'seaborn': '/icons/seaborn.png',
  'tensorflow': '/icons/Tensorflow_logo.svg.png',
  'keras': '/icons/keras.png',
  'mlflow': '/icons/mlflow.png',
  'huggingface': '/icons/hugging-face.png',
  'google cloud': '/icons/googlecloud.jpg',
  'aws': '/icons/aws.png',
  'langchain': '/icons/langchain.png',
  'ollama': '/icons/ollama copy.png',
  'neo4j': '/icons/png-clipart-neo4j.png',
  'power bi': '/icons/Power-BI.png',
  'problem solving': '/icons/problem-solve.png',
  'leadership': '/icons/leadership.png',
 'communication': '/icons/communications.png',
  'event management': '/icons/event-management.png',
  'graphics design': '/icons/graphics-design.png',
  'sql': '/icons/sql.png',
   'flask': '/icons/flask.png',
  'numpy': '/icons/NumPy.png',
 'scipy': '/icons/scipy.jpg',
  'streamlit': '/icons/streamlit.png',
 'matplotlib': '/icons/matplotlib.png',
 'figma': '/icons/figma.svg'
}

function SkillCard({ skill, delay }: { skill: Skill, delay: number }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const iconKey = skill.name.toLowerCase().replace(/ /g, '_').replace(/\./g, '');
  const iconUrl = iconMap[iconKey] || iconMap[skill.name.toLowerCase()] || `https://logo.clearbit.com/${skill.name.toLowerCase().replace(/ /g, '')}.com`;

  const oversizedLogos = ['PyTorch', 'OpenCV'];
  const undersizedLogos = ['HuggingFace'];

  let imageClassName = "object-contain";
  if (oversizedLogos.includes(skill.name)) {
    imageClassName = "object-scale-down p-2";
  } else if (undersizedLogos.includes(skill.name)) {
    imageClassName = "object-contain p-1";
  }


  return (
    <div
        ref={ref}
        className={`bg-card p-4 rounded-lg shadow-md flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: `${delay}s` }}
    >
      <div className='relative mb-3 h-24 w-24'>
        <Image
          src={iconUrl}
          alt={skill.name}
          width={96}
          height={96}
          className={imageClassName}
          onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = `https://via.placeholder.com/96?text=${skill.name.charAt(0)}`;
              target.srcset = '';
            }}
        />
      </div>
      <p className="text-sm font-medium text-foreground">{skill.name}</p>
    </div>
  );
}

function SkillsCategory({ title, skills }: { title: string; skills: Skill[] }) {
    if (skills.length === 0) return null;
    return (
        <div className="mb-12">
            <h3 className="text-2xl font-semibold text-center mb-8">{title}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6">
                {skills.map((skill, index) => (
                    <SkillCard key={skill.id} skill={skill} delay={index * 0.05} />
                ))}
            </div>
        </div>
    );
}

export function Skills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
        try {
            const skillsData: Skill[] = placeholderSkills;
            setSkills(skillsData);
        } catch (error) {
            console.error("Error fetching skills: ", error);
        } finally {
            setLoading(false);
        }
    };

    fetchSkills();
  }, []);

  const skillCategories = [
    'Programming Languages',
    'AI, ML, DL, NLP & CV',
    'Frameworks & Libraries',
    'Databases & Cloud',
    'Soft Skills'
  ];

  const categorizedSkills = skillCategories.map(category => ({
      title: category,
      skills: skills.filter(skill => skill.category === category)
  }));


  return (
    <section id="skills" className="w-full py-20 md:py-24 scroll-mt-24 animated-border">
      <div className="p-4 md:p-8">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Languages and Tools</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">The technologies I use to build and innovate.</p>
        </div>

        <div>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="mb-12">
                      <Skeleton className="h-8 w-1/3 mx-auto mb-8" />
                      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6">
                          {Array.from({ length: 8 }).map((_, j) => (
                              <div key={j} className="bg-card p-4 rounded-lg shadow-md flex flex-col items-center justify-center">
                                  <Skeleton className="w-24 h-24 rounded-md mb-3" />
                                  <Skeleton className="h-4 w-20" />
                              </div>
                          ))}
                      </div>
                  </div>
              ))
            ) : categorizedSkills.length > 0 ? (
                categorizedSkills.map((category) => (
                    <SkillsCategory key={category.title} title={category.title} skills={category.skills} />
                ))
            ) : (
              <p className="col-span-full text-center text-muted-foreground">No skills found.</p>
            )}
        </div>
      </div>
    </section>
  );
}
