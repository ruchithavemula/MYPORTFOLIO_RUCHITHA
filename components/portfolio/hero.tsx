'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, FileText, Mail } from 'lucide-react';
import Image from 'next/image';
const roles = ['AI/ML Engineer', 'Full Stack Developer', 'DevOps Enthusiast'];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayText(
            isDeleting
              ? currentRole.substring(0, displayText.length - 1)
              : currentRole.substring(0, displayText.length + 1)
          );
        },
        isDeleting ? 50 : 100
      );
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-transparent z-[2]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            className="text-accent font-medium mb-2 tracking-wider uppercase text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <span className="gradient-text">Sai Ruchitha</span>
            <br />
            <span className="gradient-text">Vemula</span>
          </motion.h1>

          <motion.div
            className="h-8 mb-6 text-xl sm:text-2xl font-mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <span className="text-secondary">{displayText}</span>
            <span className="animate-pulse text-accent">|</span>
          </motion.div>

          <motion.p
            className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto lg:mx-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Passionate about building intelligent systems and scalable applications.
            Bridging the gap between AI research and production-ready software.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <motion.a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium hover-glow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects
            </motion.a>
            <motion.a
              href="#contact"
              className="px-6 py-3 rounded-lg glass hover-glow font-medium flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail className="h-4 w-4" /> Contact
            </motion.a>
            <motion.a
  href="/resume.pdf"
  download
  className="px-6 py-3 rounded-lg glass hover-glow font-medium flex items-center gap-2"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  <FileText className="h-4 w-4" /> Resume
</motion.a>
            <motion.a
              href="https://github.com/ruchithavemula"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg glass hover-glow font-medium flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="h-4 w-4" /> GitHub
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="flex-shrink-0"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="relative">
            <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden gradient-border p-1">
              <div className="w-full h-full rounded-full overflow-hidden">
  <img
    src="/profile.jpg"
    alt="Ruchitha Vemula"
    className="w-full h-full object-cover rounded-full"
  />
</div>
            </div>
            <motion.div
              className="absolute -inset-2 rounded-full border-2 border-primary/20"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{
                borderTopColor: 'hsl(263,70%,58%)',
                borderRightColor: 'transparent',
                borderBottomColor: 'hsl(188,94%,43%)',
                borderLeftColor: 'transparent',
              }}
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
          <ArrowDown className="h-6 w-6" />
        </a>
      </motion.div>
    </section>
  );
}
