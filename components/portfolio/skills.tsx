'use client';

import { motion } from 'framer-motion';
import { Code as Code2, Brain, Globe, Database, Server } from 'lucide-react';
import { SectionWrapper, SectionTitle, SectionSubtitle } from './section-wrapper';

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: React.ElementType;
  color: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Programming',
    icon: Code2,
    color: 'from-primary to-primary/60',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'Java', level: 80 },
      { name: 'JavaScript', level: 75 },
      { name: 'C/C++', level: 70 },
      { name: 'TypeScript', level: 65 },
    ],
  },
  {
    title: 'AI/ML',
    icon: Brain,
    color: 'from-secondary to-secondary/60',
    skills: [
      { name: 'TensorFlow', level: 85 },
      { name: 'PyTorch', level: 80 },
      { name: 'Scikit-learn', level: 85 },
      { name: 'NLP', level: 70 },
      { name: 'Computer Vision', level: 75 },
    ],
  },
  {
    title: 'Web Development',
    icon: Globe,
    color: 'from-accent to-accent/60',
    skills: [
      { name: 'React', level: 80 },
      { name: 'Next.js', level: 70 },
      { name: 'Node.js', level: 75 },
      { name: 'HTML/CSS', level: 85 },
      { name: 'Tailwind CSS', level: 80 },
    ],
  },
  {
    title: 'Databases',
    icon: Database,
    color: 'from-green-500 to-green-500/60',
    skills: [
      { name: 'MySQL', level: 80 },
      { name: 'MongoDB', level: 70 },
      { name: 'PostgreSQL', level: 65 },
      { name: 'Firebase', level: 70 },
    ],
  },
  {
    title: 'DevOps',
    icon: Server,
    color: 'from-orange-500 to-orange-500/60',
    skills: [
      { name: 'Docker', level: 70 },
      { name: 'Git/GitHub', level: 85 },
      { name: 'CI/CD', level: 65 },
      { name: 'Linux', level: 75 },
      { name: 'AWS', level: 60 },
    ],
  },
];

function SkillBar({ skill, color, delay }: { skill: Skill; color: string; delay: number }) {
  return (
    <motion.div
      className="mb-3"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
    >
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium">{skill.name}</span>
        <span className="text-sm text-muted-foreground">{skill.level}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2 }}
        />
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <SectionWrapper id="skills">
      <SectionTitle>Skills</SectionTitle>
      <SectionSubtitle>
        Technologies and tools I work with
      </SectionSubtitle>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={category.title}
            className="glass rounded-xl p-6 hover-glow group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIndex * 0.1 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color}`}>
                <category.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold">{category.title}</h3>
            </div>
            {category.skills.map((skill, skillIndex) => (
              <SkillBar
                key={skill.name}
                skill={skill}
                color={category.color}
                delay={catIndex * 0.1 + skillIndex * 0.05}
              />
            ))}
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
