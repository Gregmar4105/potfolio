import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';
import AnimatedText from '../components/AnimatedText';
import SectionReveal from '../components/SectionReveal';

interface Project {
  title: string;
  desc: string;
  tags: string[];
  category: string;
  github: string;
  live: string;
  image?: string; // base64 or URL
}

const INITIAL_PROJECTS: Project[] = [
  {
    title: 'Antigravity Workspace',
    desc: 'AI-driven development environment for pair programming with integrated terminal control and live browser orchestration.',
    tags: ['TypeScript', 'React', 'Node.js', 'WebSockets'],
    category: 'AI Tooling',
    github: 'https://github.com',
    live: 'https://vite.dev',
    image: '',
  },
  {
    title: 'Glassmorphism Portfolio',
    desc: 'Sleek SPA featuring responsive design, seamless transitions, elegant routing, and a futuristic visual identity.',
    tags: ['React', 'Framer Motion', 'Vite', 'CSS'],
    category: 'Design Systems',
    github: 'https://github.com',
    live: 'https://vite.dev',
    image: '',
  },
  {
    title: 'Cloud Orchestrator',
    desc: 'Automated deployment engine provisioning infrastructure on-demand — auto-scaling, DNS mapping, and SSL.',
    tags: ['Golang', 'Docker', 'AWS', 'Terraform'],
    category: 'DevOps',
    github: 'https://github.com',
    live: 'https://vite.dev',
    image: '',
  },
  {
    title: 'Reactive Charting Suite',
    desc: 'High-performance charting library rendering real-time streaming financial data at 60 FPS using HTML5 Canvas.',
    tags: ['TypeScript', 'Canvas', 'RxJS', 'Web Workers'],
    category: 'Data Viz',
    github: 'https://github.com',
    live: 'https://vite.dev',
    image: '',
  },
];

export default function Projects() {
  // Load initial list from LocalStorage
  const [projectsList, setProjectsList] = useState<Project[]>(() => {
    const saved = localStorage.getItem('portfolio_projects');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved projects', e);
      }
    }
    return INITIAL_PROJECTS;
  });

  // State controls
  const [filter, setFilter] = useState('All');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Form State
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [formTags, setFormTags] = useState('');
  const [formGithub, setFormGithub] = useState('');
  const [formLive, setFormLive] = useState('');
  const [formImage, setFormImage] = useState('');

  // Sync to LocalStorage when modified
  const saveProjects = (newList: Project[]) => {
    setProjectsList(newList);
    localStorage.setItem('portfolio_projects', JSON.stringify(newList));
  };

  // Categories list updates dynamically based on the current projects
  const cats = ['All', ...Array.from(new Set(projectsList.map((p) => p.category)))];
  const filtered = filter === 'All' ? projectsList : projectsList.filter((p) => p.category === filter);

  // Open modal in create mode
  const openCreateModal = () => {
    setEditingIndex(null);
    setFormTitle('');
    setFormDesc('');
    setFormCategory('');
    setFormTags('');
    setFormGithub('');
    setFormLive('');
    setFormImage('');
    setIsModalOpen(true);
  };

  // Open modal in edit mode
  const openEditModal = (proj: Project, idx: number) => {
    setEditingIndex(idx);
    setFormTitle(proj.title);
    setFormDesc(proj.desc);
    setFormCategory(proj.category);
    setFormTags(proj.tags.join(', '));
    setFormGithub(proj.github);
    setFormLive(proj.live);
    setFormImage(proj.image || '');
    setIsModalOpen(true);
  };

  // Handle image upload and read as base64
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 800 * 1024) {
      alert("This image is relatively large. Large Base64 images can take up local storage budget (~5MB limit). We recommend resizing or compressing below 500KB first!");
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setFormImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Form submission
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formDesc || !formCategory) {
      alert("Title, Category, and Description are required fields.");
      return;
    }

    const tagsArr = formTags
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const updatedProject: Project = {
      title: formTitle,
      desc: formDesc,
      category: formCategory,
      tags: tagsArr,
      github: formGithub || 'https://github.com',
      live: formLive || 'https://vite.dev',
      image: formImage,
    };

    const newList = [...projectsList];
    if (editingIndex !== null) {
      newList[editingIndex] = updatedProject;
    } else {
      newList.push(updatedProject);
    }

    saveProjects(newList);
    setIsModalOpen(false);
  };

  // Handle deletion
  const handleDeleteProject = (idx: number, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      const newList = projectsList.filter((_, i) => i !== idx);
      saveProjects(newList);
      // Reset filter if active category no longer exists
      const remainingCats = new Set(newList.map(p => p.category));
      if (filter !== 'All' && !remainingCats.has(filter)) {
        setFilter('All');
      }
    }
  };

  // Reset to default
  const handleResetDefaults = () => {
    if (window.confirm("Are you sure you want to wipe custom projects and restore defaults?")) {
      saveProjects(INITIAL_PROJECTS);
      setFilter('All');
    }
  };

  // Copy JSON backup
  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(projectsList, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatedPage>
      <div className="container section-gap">
        <SectionReveal>
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <span className="label">// Work</span>
              <AnimatedText text="Selected Projects" as="h2" />
              <p>Exploring the boundaries of performance, UX, and clean architecture.</p>
            </div>
            
            {/* Admin toggle controls */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <button 
                onClick={() => setIsAdmin(!isAdmin)}
                className={`filter-chip ${isAdmin ? 'active' : ''}`}
                style={{ borderColor: isAdmin ? 'var(--accent)' : 'var(--border)' }}
              >
                {isAdmin ? '🔧 Admin Active' : '⚙️ Manage Mode'}
              </button>
              
              {isAdmin && (
                <>
                  <button 
                    onClick={() => setIsExportOpen(true)}
                    className="filter-chip"
                    style={{ background: 'var(--gradient-subtle)', color: 'var(--text-primary)' }}
                  >
                    📥 Export JSON
                  </button>
                  <button 
                    onClick={handleResetDefaults}
                    className="filter-chip"
                    style={{ borderColor: '#ef4444', color: '#ef4444' }}
                  >
                    🔄 Reset
                  </button>
                </>
              )}
            </div>
          </div>
        </SectionReveal>

        <SectionReveal>
          <div className="filter-bar">
            {cats.map((c) => (
              <motion.button
                key={c}
                className={`filter-chip ${filter === c ? 'active' : ''}`}
                onClick={() => setFilter(c)}
                whileTap={{ scale: 0.95 }}
              >
                {c}
              </motion.button>
            ))}
          </div>
        </SectionReveal>

        <div className="projects-grid">
          <AnimatePresence mode="popLayout">
            {/* Dashed Add card in Admin Mode */}
            {isAdmin && (
              <motion.div
                key="add-new-card"
                className="project-card add-project-card"
                onClick={openCreateModal}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                layout
              >
                <div className="add-project-inner">
                  <div className="add-icon-glow">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                  </div>
                  <h3>Add New Project</h3>
                  <p>Design a beautiful showcase piece dynamically.</p>
                </div>
              </motion.div>
            )}

            {filtered.map((p, i) => {
              // Find true index in projectsList for accurate editing/deleting
              const trueIndex = projectsList.findIndex((item) => item.title === p.title);
              
              return (
                <motion.div
                  key={p.title}
                  className="project-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.4, ease: [0.25, 0.8, 0.25, 1] as const } }}
                  exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
                  layout
                >
                  {/* Card Actions overlay in Admin Mode */}
                  {isAdmin && trueIndex !== -1 && (
                    <div className="admin-actions-overlay">
                      <button 
                        onClick={() => openEditModal(p, trueIndex)}
                        className="admin-action-btn edit-btn" 
                        title="Edit Project"
                      >
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                      </button>
                      <button 
                        onClick={() => handleDeleteProject(trueIndex, p.title)}
                        className="admin-action-btn delete-btn" 
                        title="Delete Project"
                      >
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                      </button>
                    </div>
                  )}

                  {/* Render Image Header if Image exists */}
                  {p.image ? (
                    <div className="project-img-wrapper">
                      <img src={p.image} alt={p.title} className="project-img" loading="lazy" />
                      <div className="project-img-gradient" />
                    </div>
                  ) : (
                    // Display moving geometric gradient block if no image is uploaded
                    <div className="project-img-wrapper fallback-gradient">
                      <div className="fallback-inner">
                        <span className="mono font-bold" style={{ opacity: 0.15, fontSize: '3rem' }}>{p.category}</span>
                      </div>
                    </div>
                  )}

                  <div className="project-body" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', paddingTop: p.image ? '20px' : '0px' }}>
                    <span className="project-idx mono">{String(trueIndex !== -1 ? trueIndex + 1 : i + 1).padStart(2, '0')}</span>
                    <div className="project-header">
                      <span className="project-category">{p.category}</span>
                      <h2>{p.title}</h2>
                    </div>
                    <p className="project-desc">{p.desc}</p>
                    <div className="project-tags">
                      {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                    </div>
                    <div className="project-links">
                      <a href={p.github} className="project-link" target="_blank" rel="noopener noreferrer">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                        Source
                      </a>
                      <a href={p.live} className="project-link" target="_blank" rel="noopener noreferrer">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        Live
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* CRUD Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            className="admin-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="admin-modal-panel"
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.4 }}
            >
              <div className="modal-header">
                <h3>{editingIndex !== null ? '✏️ Edit Project' : '✨ Add New Project'}</h3>
                <button className="modal-close-btn" onClick={() => setIsModalOpen(false)}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="contact-form" style={{ marginTop: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label>Title *</label>
                    <input 
                      type="text" 
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      placeholder="e.g. Portfolio Site"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Category *</label>
                    <input 
                      type="text" 
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      placeholder="e.g. Design Systems"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Description *</label>
                  <textarea 
                    value={formDesc}
                    onChange={(e) => setFormDesc(e.target.value)}
                    placeholder="Short description showing features and engineering challenges..."
                    rows={3}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Tags (comma-separated)</label>
                  <input 
                    type="text" 
                    value={formTags}
                    onChange={(e) => setFormTags(e.target.value)}
                    placeholder="React, CSS, TypeScript, Canvas"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label>GitHub URL</label>
                    <input 
                      type="url" 
                      value={formGithub}
                      onChange={(e) => setFormGithub(e.target.value)}
                      placeholder="https://github.com/..."
                    />
                  </div>
                  <div className="form-group">
                    <label>Live URL</label>
                    <input 
                      type="url" 
                      value={formLive}
                      onChange={(e) => setFormLive(e.target.value)}
                      placeholder="https://live-demo.com"
                    />
                  </div>
                </div>

                {/* Picture upload and preview container */}
                <div className="form-group">
                  <label>Project Picture</label>
                  
                  {/* File Selector & Preview */}
                  <div className="file-uploader-box">
                    {formImage ? (
                      <div className="uploader-preview-wrap">
                        <img src={formImage} alt="Thumbnail preview" />
                        <button 
                          type="button" 
                          onClick={() => setFormImage('')} 
                          className="preview-remove-btn"
                          title="Remove image"
                        >
                          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>
                      </div>
                    ) : (
                      <label className="uploader-label">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                        <span className="mono" style={{ fontSize: '0.75rem', marginTop: '6px' }}>Upload Image</span>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>JPG, PNG or WEBP</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          onChange={handleImageUpload} 
                          style={{ display: 'none' }} 
                        />
                      </label>
                    )}

                    <div className="uploader-divider">OR</div>

                    <div className="uploader-url-wrap" style={{ flexGrow: 1 }}>
                      <input 
                        type="url" 
                        value={formImage.startsWith('data:') ? '' : formImage}
                        onChange={(e) => setFormImage(e.target.value)}
                        placeholder="Paste image web link (e.g. Unsplash URL)..."
                        style={{ width: '100%' }}
                      />
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '10px' }}>
                  <button type="button" className="btn btn-ghost" onClick={() => setIsModalOpen(false)} style={{ padding: '10px 20px' }}>
                    Cancel
                  </button>
                  <button type="submit" className="submit-btn" style={{ padding: '10px 24px' }}>
                    Save Project
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* JSON Backup Drawer */}
      <AnimatePresence>
        {isExportOpen && (
          <motion.div 
            className="admin-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="admin-modal-panel json-export-panel"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              style={{ maxWidth: '650px' }}
            >
              <div className="modal-header">
                <h3>📥 Export Projects Data</h3>
                <button className="modal-close-btn" onClick={() => setIsExportOpen(false)}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </div>

              <div style={{ marginTop: '20px' }}>
                <p style={{ fontSize: '0.85rem', marginBottom: '14px', lineHeight: '1.6' }}>
                  Copy this JSON configuration and paste it as the initial `INITIAL_PROJECTS` array inside <code>src/pages/Projects.tsx</code> to lock in your visual changes permanently for all web visitors.
                </p>

                <textarea
                  readOnly
                  value={JSON.stringify(projectsList, null, 2)}
                  style={{
                    width: '100%',
                    height: '280px',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.75rem',
                    padding: '12px',
                    background: 'var(--bg-deep)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    color: 'var(--accent)',
                    resize: 'none',
                    outline: 'none',
                  }}
                  onClick={(e) => (e.target as HTMLTextAreaElement).select()}
                />

                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '16px' }}>
                  <button type="button" className="btn btn-ghost" onClick={() => setIsExportOpen(false)} style={{ padding: '10px 20px' }}>
                    Close
                  </button>
                  <button type="button" className="submit-btn" onClick={handleCopyJSON} style={{ padding: '10px 24px' }}>
                    {copied ? '✅ Copied!' : '📋 Copy JSON'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatedPage>
  );
}
