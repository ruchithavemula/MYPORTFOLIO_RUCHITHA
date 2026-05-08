'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Code as Code2, Server, Trophy } from 'lucide-react';
import { SectionWrapper, SectionTitle, SectionSubtitle } from './section-wrapper';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [started, target]);

  return (
    <div ref={ref} className="text-3xl font-bold gradient-text">
      {count}{suffix}
    </div>
  );
}

const highlights = [
  { icon: Brain, label: 'AI/ML Passion', desc: 'Building intelligent systems' },
  { icon: Code2, label: '100+ DSA Problems', desc: 'Strong problem-solving skills' },
  { icon: Trophy, label: '9.95 CGPA', desc: 'Academic excellence' },
  { icon: Server, label: 'Full-Stack + DevOps', desc: 'End-to-end development' },
];

export function About() {
  return (
    <SectionWrapper id="about">
      <SectionTitle>About Me</SectionTitle>
      <SectionSubtitle>
        Driven by curiosity, powered by code
      </SectionSubtitle>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-muted-foreground leading-relaxed mb-6">
            I&apos;m a Computer Science Engineering student at KL University with a
            passion for Artificial Intelligence and Machine Learning. With a CGPA of
            9.95, I combine academic excellence with hands-on project experience in
            building predictive models, full-stack applications, and DevOps pipelines.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Having solved over 100 DSA problems and earned a CodeChef rating of 1450+,
            I bring strong algorithmic thinking to every challenge. My goal is to
            create technology that bridges the gap between AI research and real-world
            impact.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass rounded-lg p-4 text-center hover-glow">
              <AnimatedCounter target={9.95} suffix="" />
              <p className="text-sm text-muted-foreground mt-1">CGPA</p>
            </div>
            <div className="glass rounded-lg p-4 text-center hover-glow">
              <AnimatedCounter target={100} suffix="+" />
              <p className="text-sm text-muted-foreground mt-1">DSA Problems</p>
            </div>
            <div className="glass rounded-lg p-4 text-center hover-glow">
              <AnimatedCounter target={1450} suffix="+" />
              <p className="text-sm text-muted-foreground mt-1">CodeChef Rating</p>
            </div>
            <div className="glass rounded-lg p-4 text-center hover-glow">
              <AnimatedCounter target={5} suffix="+" />
              <p className="text-sm text-muted-foreground mt-1">Projects</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              className="glass rounded-xl p-6 hover-glow group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <item.icon className="h-8 w-8 text-primary mb-3 group-hover:text-accent transition-colors" />
              <h3 className="font-semibold mb-1">{item.label}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
