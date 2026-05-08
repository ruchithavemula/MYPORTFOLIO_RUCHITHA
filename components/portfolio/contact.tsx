'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Github,
  Linkedin,
  Send,
} from 'lucide-react';

import emailjs from '@emailjs/browser';

import {
  SectionWrapper,
  SectionTitle,
  SectionSubtitle,
} from './section-wrapper';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await emailjs.send(
        'service_eex2xxy',
        'template_osgnzws',
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        'QxPQfXkw7pItZfV-A'
      );

      setSubmitted(true);

      setFormData({
        name: '',
        email: '',
        message: '',
      });

      setTimeout(() => setSubmitted(false), 3000);

    } catch (error) {
      console.log(error);
      alert('Failed to send message.');
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'ruchithavemula34@gmail.com',
      href:
        'https://mail.google.com/mail/?view=cm&fs=1&to=ruchithavemula34@gmail.com&su=Portfolio%20Inquiry',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/ruchithavemula',
      href: 'https://github.com/ruchithavemula',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Ruchitha Vemula',
      href: 'https://linkedin.com',
    },
  ];

  return (
    <SectionWrapper id="contact">
      <SectionTitle>Contact</SectionTitle>

      <SectionSubtitle>
        Let&apos;s connect and build something great
      </SectionSubtitle>

      <div className="grid md:grid-cols-2 gap-8">

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold mb-6">
            Get in Touch
          </h3>

          <div className="space-y-4">
            {contactInfo.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 glass rounded-lg hover-glow group"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="p-2 rounded-lg bg-gradient-to-r from-primary to-secondary">
                  <item.icon className="h-5 w-5 text-white" />
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">
                    {item.label}
                  </p>

                  <p className="font-medium group-hover:text-primary transition-colors">
                    {item.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold mb-6">
            Send a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
              required
              className="w-full px-4 py-3 rounded-lg glass bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />

            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
              required
              className="w-full px-4 py-3 rounded-lg glass bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />

            <textarea
              placeholder="Your Message"
              rows={5}
              value={formData.message}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  message: e.target.value,
                })
              }
              required
              className="w-full px-4 py-3 rounded-lg glass bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />

            <motion.button
              type="submit"
              className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium flex items-center justify-center gap-2 hover-glow"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {submitted ? (
                'Message Sent Successfully!'
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Message
                </>
              )}
            </motion.button>

          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}