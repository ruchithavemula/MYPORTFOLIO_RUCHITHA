'use client';

import { motion } from 'framer-motion';
import { Github, GitCommitVertical as GitCommit, Star, FolderGit2 } from 'lucide-react';
import { SectionWrapper, SectionTitle, SectionSubtitle } from './section-wrapper';

const pinnedFolderGit2s = [
  { name: 'student-performance-predictor', desc: 'ML-powered student grade prediction system', stars: 12, lang: 'Python', langColor: '#3572A5' },
  { name: 'image-classification-cnn', desc: 'Deep learning image classifier with transfer learning', stars: 8, lang: 'Python', langColor: '#3572A5' },
  { name: 'employee-management-system', desc: 'Full-stack employee management with analytics', stars: 15, lang: 'JavaScript', langColor: '#f1e05a' },
  { name: 'portfolio-website', desc: 'Personal portfolio built with Next.js and Framer Motion', stars: 6, lang: 'TypeScript', langColor: '#3178c6' },
];

export function GitHubSection() {
  return (
    <SectionWrapper id="github">
      <SectionTitle>GitHub</SectionTitle>
      <SectionSubtitle>
        Open source contributions and projects
      </SectionSubtitle>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <motion.div
          className="glass rounded-xl p-6 text-center hover-glow"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <GitCommit className="h-8 w-8 text-primary mx-auto mb-3" />
          <div className="text-3xl font-bold gradient-text mb-1">200+</div>
          <p className="text-sm text-muted-foreground">Contributions</p>
        </motion.div>

        <motion.div
          className="glass rounded-xl p-6 text-center hover-glow"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <FolderGit2 className="h-8 w-8 text-secondary mx-auto mb-3" />
          <div className="text-3xl font-bold gradient-text mb-1">15+</div>
          <p className="text-sm text-muted-foreground">FolderGit2sitories</p>
        </motion.div>

        <motion.div
          className="glass rounded-xl p-6 text-center hover-glow"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Star className="h-8 w-8 text-accent mx-auto mb-3" />
          <div className="text-3xl font-bold gradient-text mb-1">40+</div>
          <p className="text-sm text-muted-foreground">Stars Earned</p>
        </motion.div>
      </div>

      <div className="glass rounded-xl p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Github className="h-5 w-5 text-primary" /> Contribution Activity
        </h3>
        <div className="grid grid-cols-[repeat(52,1fr)] gap-1">
          {Array.from({ length: 364 }).map((_, i) => {
            const intensity = Math.random();
            const color =
              intensity < 0.3
                ? 'bg-muted'
                : intensity < 0.5
                ? 'bg-primary/20'
                : intensity < 0.7
                ? 'bg-primary/40'
                : intensity < 0.85
                ? 'bg-primary/60'
                : 'bg-primary/80';
            return (
              <div
                key={i}
                className={`w-full aspect-square rounded-sm ${color} transition-colors hover:bg-primary`}
                title={`${Math.floor(intensity * 10)} contributions`}
              />
            );
          })}
        </div>
      </div>

      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <FolderGit2 className="h-5 w-5 text-primary" /> Pinned FolderGit2sitories
      </h3>
      <div className="grid md:grid-cols-2 gap-4">
        {pinnedFolderGit2s.map((repo, index) => (
          <motion.a
            key={repo.name}
            href="https://github.com/ruchithavemula"
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-xl p-5 hover-glow group block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-semibold text-primary group-hover:text-accent transition-colors flex items-center gap-2">
                <FolderGit2 className="h-4 w-4" /> {repo.name}
              </h4>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Star className="h-3 w-3" /> {repo.stars}
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-3">{repo.desc}</p>
            <div className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: repo.langColor }} />
              <span className="text-muted-foreground">{repo.lang}</span>
            </div>
          </motion.a>
        ))}
      </div>
    </SectionWrapper>
  );
}
