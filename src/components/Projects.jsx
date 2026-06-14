import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, FlaskConical, HeartPulse, BarChart3, ArrowRight, X } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const { projects } = resumeData;

const iconMap = { FlaskConical, HeartPulse, BarChart3 };

const colorMap = {
  cyan: {
    accent: 'text-cyan-400',
    border: 'border-cyan-500/20',
    bg: 'bg-cyan-500/8',
    badge: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
    glow: 'hover:border-cyan-500/30',
    line: 'bg-cyan-400',
    tag: 'bg-cyan-500/8 border border-cyan-500/15 text-cyan-300',
  },
  violet: {
    accent: 'text-violet-400',
    border: 'border-violet-500/20',
    bg: 'bg-violet-500/8',
    badge: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
    glow: 'hover:border-violet-500/30',
    line: 'bg-violet-400',
    tag: 'bg-violet-500/8 border border-violet-500/15 text-violet-300',
  },
  pink: {
    accent: 'text-pink-400',
    border: 'border-pink-500/20',
    bg: 'bg-pink-500/8',
    badge: 'bg-pink-500/10 text-pink-300 border-pink-500/20',
    glow: 'hover:border-pink-500/30',
    line: 'bg-pink-400',
    tag: 'bg-pink-500/8 border border-pink-500/15 text-pink-300',
  },
};

function ProjectModal({ project, onClose, colors }) {
  const Icon = iconMap[project.icon];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className={`glass-card border ${colors.border} rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-xl ${colors.bg} border ${colors.border}`}>
              {Icon && <Icon size={20} className={colors.accent} />}
            </div>
            <div>
              <h3 className="font-display font-bold text-white text-xl">{project.title}</h3>
              <span className={`text-xs font-mono border px-2 py-0.5 rounded ${colors.badge} mt-1 inline-block`}>
                {project.category}
              </span>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white p-1 transition-colors">
            <X size={20} />
          </button>
        </div>

        <p className="text-slate-300 leading-relaxed text-sm mb-6">{project.longDescription}</p>

        <div className="mb-6">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-3">Key Highlights</h4>
          <div className="space-y-2">
            {project.highlights.map((h, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className={`${colors.accent} text-xs mt-0.5`}>✓</span>
                <span className="text-slate-300 text-sm">{h}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-3">Tech Stack</h4>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className={`text-xs font-mono px-3 py-1.5 rounded-lg ${colors.tag}`}>{t}</span>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#1e2d45] text-slate-300 hover:text-white hover:border-slate-500 transition-all text-sm">
            <Github size={15} /> View Code
          </a>
          {project.live ? (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm px-4 py-2.5">
              <ExternalLink size={15} /> Live Demo
            </a>
          ) : (
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#1e2d45] text-slate-600 text-sm cursor-not-allowed">
              <ExternalLink size={15} /> Live Demo
              <span className="text-xs text-slate-700 font-mono">[update URL]</span>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-cyan-400 font-mono text-sm">03.</span>
            <div className="h-px w-16 bg-gradient-to-r from-cyan-400/50 to-transparent" />
          </div>
          <h2 className="section-heading text-white">Projects</h2>
          <p className="text-slate-500 mt-3 max-w-xl text-sm">
            Real-world applications spanning full-stack web development, machine learning, and data visualization.
          </p>
        </motion.div>

        {/* Project cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((project, i) => {
            const colors = colorMap[project.color];
            const Icon = iconMap[project.icon];

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className={`glass-card border ${colors.border} rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 ${colors.glow} hover:shadow-xl flex flex-col`}
                onClick={() => setActiveProject(project)}
              >
                {/* Top accent line */}
                <div className={`h-0.5 ${colors.line} w-full opacity-60`} />

                <div className="p-6 flex flex-col flex-1">
                  {/* Icon + category */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-2.5 rounded-xl ${colors.bg} border ${colors.border}`}>
                      {Icon && <Icon size={18} className={colors.accent} />}
                    </div>
                    <span className={`text-xs font-mono border px-2 py-1 rounded-lg ${colors.badge}`}>
                      {project.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className={`font-display font-bold text-white text-lg mb-3 group-hover:${colors.accent} transition-colors`}>
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.slice(0, 4).map((t) => (
                      <span key={t} className={`text-xs font-mono px-2.5 py-1 rounded-md ${colors.tag}`}>{t}</span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="text-xs font-mono px-2.5 py-1 rounded-md text-slate-600 border border-slate-800">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-4 border-t border-[#1e2d45]">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-all"
                    >
                      <Github size={16} />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-all"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                    <button
                      className={`ml-auto flex items-center gap-1.5 text-xs ${colors.accent} opacity-0 group-hover:opacity-100 transition-opacity font-medium`}
                    >
                      View details <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal
            project={activeProject}
            colors={colorMap[activeProject.color]}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
