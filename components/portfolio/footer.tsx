'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.div
            className="text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="flex items-center gap-1">
              Built with <Heart className="h-3 w-3 text-primary" /> by Sai Ruchitha Vemula
            </span>
          </motion.div>

          <div className="flex items-center gap-4">
            {[
              { icon: Github, href: 'https://github.com/ruchithavemula', label: 'GitHub' },
              { icon: Linkedin, href: 'https://linkedin.com/in/ruchithavemula', label: 'LinkedIn' },
              {
  icon: Mail,
  label: 'Email',
  value: 'ruchithavemula@gmail.com',
  href: 'https://mail.google.com/mail/?view=cm&fs=1&to=ruchithavemula@gmail.com&su=Portfolio%20Inquiry',
},
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="p-2 rounded-full glass hover-glow text-muted-foreground hover:text-primary transition-colors"
                whileHover={{ scale: 1.1, y: -2 }}
                aria-label={social.label}
              >
                <social.icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>

          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
