'use client';

import { motion } from 'framer-motion';
import { Award, Code as Code2, Trophy, BookOpen, Star } from 'lucide-react';
import { SectionWrapper, SectionTitle, SectionSubtitle } from './section-wrapper';

const achievements = [
  {
    icon: Trophy,
    title: 'Smart Interviews Selection',
    description: 'Selected through rigorous technical interviews demonstrating strong problem-solving and coding abilities.',
    color: 'from-primary to-secondary',
  },
  {
    icon: Code2,
    title: '100+ Coding Problems Solved',
    description: 'Solved over 100 DSA problems across platforms like LeetCode, CodeChef, and HackerRank.',
    color: 'from-secondary to-accent',
  },
  {
    icon: Star,
    title: 'CodeChef Rating 1450+',
    description: 'Achieved a competitive programming rating of 1450+ on CodeChef, consistently performing in contests.',
    color: 'from-accent to-green-500',
  },
  {
    icon: BookOpen,
    title: 'Coursera Certifications',
    description: 'Completed multiple professional certifications in Machine Learning, Deep Learning, and Data Science.',
    color: 'from-orange-500 to-primary',
  },
];

export function Achievements() {
  return (
    <SectionWrapper id="achievements">
      <SectionTitle>Achievements</SectionTitle>
      <SectionSubtitle>
        Milestones that mark the journey
      </SectionSubtitle>

      <div className="grid md:grid-cols-2 gap-6">
        {achievements.map((item, index) => (
          <motion.div
            key={item.title}
            className="glass rounded-xl p-6 hover-glow group relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${item.color} opacity-5 rounded-bl-full`} />
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg bg-gradient-to-r ${item.color} flex-shrink-0`}>
                <item.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
