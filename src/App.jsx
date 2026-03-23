import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const projects = [
  { id: 1, category: 'Branding', title: 'Nexus Labs', image: '🔷', color: '#6366f1' },
  { id: 2, category: 'Web Design', title: 'Aurora', image: '🌅', color: '#ec4899' },
  { id: 3, category: 'UI/UX', title: 'Quantum', image: '⚡', color: '#10b981' },
]

function App() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="app">
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="header"
      >
        <motion.div className="logo" whileHover={{ scale: 1.05 }}>
          AGENCY
        </motion.div>
        <nav>
          {['Work', 'Services', 'About', 'Contact'].map((item, i) => (
            <motion.a 
              key={item}
              href="#"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {item}
            </motion.a>
          ))}
        </nav>
      </motion.header>

      <section className="hero">
        <motion.div className="hero-content">
          <motion.span 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="tag"
          >
            Creative Studio
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            We craft <span className="gradient">digital experiences</span> that inspire
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Award-winning design agency specializing in brand identity, web design, and digital products
          </motion.p>
          <motion.button 
            className="cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Our Work
          </motion.button>
        </motion.div>
        <div className="hero-shapes">
          {[...Array(5)].map((_, i) => (
            <motion.div 
              key={i}
              className="shape"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.3 }}
              transition={{ delay: 0.5 + i * 0.2, duration: 1 }}
              style={{
                left: `${20 + i * 15}%`,
                top: `${10 + (i % 2) * 40}%`,
                background: i % 2 === 0 ? 'var(--accent)' : 'var(--accent-2)',
              }}
            />
          ))}
        </div>
      </section>

      <section className="work">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Selected Work
        </motion.h2>
        <div className="projects-grid">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelected(project)}
            >
              <motion.div 
                className="project-image"
                style={{ background: project.color }}
                whileHover={{ scale: 1.05 }}
              >
                <span className="project-emoji">{project.image}</span>
              </motion.div>
              <div className="project-info">
                <span className="category">{project.category}</span>
                <h3>{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div 
              className="modal"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{ borderColor: selected.color }}
            >
              <span style={{ fontSize: '4rem' }}>{selected.image}</span>
              <h2>{selected.title}</h2>
              <p>{selected.category}</p>
              <button onClick={() => setSelected(null)}>Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="footer">
        <p>© 2026 AGENCY. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
