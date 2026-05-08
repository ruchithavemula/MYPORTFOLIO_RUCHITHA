'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { SectionWrapper, SectionTitle, SectionSubtitle } from './section-wrapper';

interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  color: string;
}

const experiences: ExperienceItem[] = [
  {
    title: 'AI/ML Intern',
    company: 'Averixis Solutions',
    location: 'Remote',
    period: '2024 - Present',
    description: [
      'Developed and trained machine learning models for predictive analytics',
      'Implemented data preprocessing pipelines and feature engineering workflows',
      'Collaborated with cross-functional teams to deploy ML models to production',
      'Conducted research on NLP techniques for text classification tasks',
    ],
    color: 'from-primary to-secondary',
  },
];

export function Experience() {
  return (
    <SectionWrapper id="experience">
      <SectionTitle>Experience</SectionTitle>
      <SectionSubtitle>
        My professional journey
      </SectionSubtitle>

      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent" />

        {experiences.map((exp, index) => (
          <motion.div
            key={exp.company}
            className="relative mb-12 md:w-1/2 md:odd:pr-12 md:even:pl-12 md:odd:ml-auto md:even:mr-auto pl-12 md:pl-0"
            initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className={`absolute left-0 md:left-auto md:-left-3 top-0 w-8 h-8 rounded-full bg-gradient-to-r ${exp.color} flex items-center justify-center z-10`}>
              <Briefcase className="h-4 w-4 text-white" />
            </div>

            <div className="glass rounded-xl p-6 hover-glow">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <Calendar className="h-4 w-4" />
                <span>{exp.period}</span>
                <MapPin className="h-4 w-4 ml-2" />
                <span>{exp.location}</span>
              </div>
              <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
              <p className="text-primary font-medium mb-4">{exp.company}</p>
              <ul className="space-y-2">
                {exp.description.map((item, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-accent mt-1">&#9656;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
