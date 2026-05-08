'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import {
  SectionWrapper,
  SectionTitle,
  SectionSubtitle,
} from './section-wrapper';

interface Project {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  github: string;
  demo: string;
  gradient: string;
}

const projects: Project[] = [
  {
    title: 'Student Performance Predictor',
    description:
      'An ML-powered application that predicts student academic performance using various features like study hours, attendance, and previous grades. Built with a React frontend and Flask backend with trained regression models.',
    image:
      'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=600',
    techStack: ['Python', 'Flask', 'React', 'Scikit-learn', 'Pandas'],
    github: 'https://github.com/ruchithavemula',
    demo: '#',
    gradient: 'from-primary to-secondary',
  },
  {
    title: 'Image Classification CNN',
    description:
      'A deep learning project implementing Convolutional Neural Networks for image classification. Features data augmentation, transfer learning with pre-trained models, and a web interface for real-time predictions.',
    image:
      'https://images.pexels.com/photos/8294554/pexels-photo-8294554.jpeg?auto=compress&cs=tinysrgb&w=600',
    techStack: ['TensorFlow', 'Keras', 'Python', 'OpenCV', 'NumPy'],
    github: 'https://github.com/ruchithavemula',
    demo: '#',
    gradient: 'from-secondary to-accent',
  },
  {
    title: 'Employee Management System',
    description:
      'A full-stack web application for managing employee records with CRUD operations, authentication, role-based access control, and a responsive dashboard with analytics and reporting features.',
    image:
      'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600',
    techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT'],
    github: 'https://github.com/ruchithavemula',
    demo: '#',
    gradient: 'from-accent to-green-500',
  },
];

function ProjectCard({
  project,
  index,
  setShowPopup,
}: {
  project: Project;
  index: number;
  setShowPopup: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <motion.div
      className="glass rounded-xl overflow-hidden hover-glow group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
    >
      <div className="relative h-48 overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-80 z-10`}
        />

        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex gap-3">
            <motion.button
              onClick={() => {
                setShowPopup(true);

                setTimeout(() => {
                  setShowPopup(false);
                }, 2500);
              }}
              className="p-3 rounded-full glass hover-glow"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Github className="h-5 w-5 text-white" />
            </motion.button>

           <motion.button
  onClick={() => {
    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 2500);
  }}
  className="p-3 rounded-full glass hover-glow"
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.9 }}
>
  <ExternalLink className="h-5 w-5 text-white" />
</motion.button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>

        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs rounded-md bg-muted text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <SectionWrapper id="projects">
      <SectionTitle>Projects</SectionTitle>

      <SectionSubtitle>
        Bringing ideas to life through code
      </SectionSubtitle>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            setShowPopup={setShowPopup}
          />
        ))}
      </div>

      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-6 right-6 z-50 px-6 py-4 rounded-xl glass border border-primary/30 shadow-2xl"
          >
            <p className="text-sm text-white font-medium">
              🚀 GitHub repositories are currently being polished and will be
              available soon.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}