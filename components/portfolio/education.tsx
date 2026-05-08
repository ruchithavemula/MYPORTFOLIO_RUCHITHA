'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { SectionWrapper, SectionTitle, SectionSubtitle } from './section-wrapper';

export function Education() {
  return (
    <SectionWrapper id="education">
      <SectionTitle>Education</SectionTitle>
      <SectionSubtitle>
        Academic foundation and achievements
      </SectionSubtitle>

      <motion.div
        className="glass rounded-xl p-8 hover-glow relative overflow-hidden max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full" />

        <div className="flex items-start gap-5">
          <div className="p-4 rounded-xl bg-gradient-to-r from-primary to-secondary flex-shrink-0">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-1">KL University</h3>
            <p className="text-primary font-medium text-lg mb-3">
              Bachelor of Technology - Computer Science Engineering
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" /> 2021 - 2025
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" /> Vijayawada, Andhra Pradesh
              </span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
              <Award className="h-6 w-6 text-accent" />
              <div>
                <p className="text-sm text-muted-foreground">Cumulative Grade Point Average</p>
                <p className="text-2xl font-bold gradient-text">9.95 CGPA</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
