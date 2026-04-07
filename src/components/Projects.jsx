import { motion } from 'framer-motion'
import { HiExternalLink, HiCode, HiChip } from 'react-icons/hi'
import './Projects.css'

function Projects() {
  const projects = [
    {
      title: 'IoT Smart Energy Meter',
      type: 'Research Paper',
      year: '2025',
      icon: <HiChip />,
      description: 'Conducted theoretical analysis on smart energy metering solutions. Proposed system architectures for real-time consumption monitoring and cloud data integration.',
      technologies: ['Research', 'IoT', 'System Architecture', 'Cloud']
    },
    {
      title: 'Student Record System',
      type: 'Desktop App',
      year: '2024',
      icon: <HiCode />,
      description: 'Developed a functional desktop application using Python to manage student data. Integrated with a MySQL backend for full CRUD functionality and CLI.',
      technologies: ['Python', 'MySQL', 'CRUD', 'CLI']
    },
    {
      title: 'Radar System',
      type: 'Hardware',
      year: '2024',
      icon: <HiChip />,
      description: 'Engineered a short-range radar system with an ultrasonic sensor. Interfaced hardware with a Processing IDE display for real-time visualization of object detection.',
      technologies: ['C++', 'Arduino', 'Hardware', 'Processing']
    }
  ]

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Key Projects
        </motion.h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="card-gradient"></div>
              <div className="project-header">
                <div className="project-icon-wrapper">
                  {project.icon}
                </div>
                <div className="project-meta">
                  <span className="project-type">{project.type}</span>
                  <span className="project-year">{project.year}</span>
                </div>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a href="#" className="project-link" onClick={(e) => e.preventDefault()}>
                  View Details <HiExternalLink />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
