import { motion } from 'framer-motion'
import { HiAcademicCap, HiCalendar, HiLocationMarker } from 'react-icons/hi'
import './Education.css'

function Education() {
  const education = [
    {
      institution: 'Chandigarh University',
      degree: 'Bachelor of Engineering in Computer Science',
      location: 'Gharuan, Mohali',
      period: '2023 - 2027 (Expected)',
      status: 'Current',
      coursework: ['Data Structures & Algorithms', 'Operating Systems', 'DBMS', 'Computer Networks']
    },
    {
      institution: 'Canal Valley Public School',
      degree: 'Senior Secondary (XII) - Science',
      location: 'Rewari, Haryana',
      period: '2023',
      status: 'Completed',
      coursework: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science']
    },
    {
      institution: 'Canal Valley Public School',
      degree: 'Secondary (X)',
      location: 'Rewari, Haryana',
      period: '2021',
      status: 'Completed',
    }
  ]

  return (
    <section id="education" className="education-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Education Journey
        </motion.h2>

        <div className="timeline">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <div className="institution-icon">
                    <HiAcademicCap />
                  </div>
                  <div className="timeline-meta">
                    <span className={`status-badge ${edu.status.toLowerCase()}`}>{edu.status}</span>
                    <div className="meta-row">
                      <span className="meta-item"><HiCalendar /> {edu.period}</span>
                      <span className="meta-item"><HiLocationMarker /> {edu.location}</span>
                    </div>
                  </div>
                </div>

                <h3 className="degree-title">{edu.degree}</h3>
                <h4 className="institution-name">{edu.institution}</h4>

                {edu.coursework && (
                  <div className="coursework">
                    <p className="coursework-label">Key Modules:</p>
                    <div className="coursework-tags">
                      {edu.coursework.map((course, i) => (
                        <span key={i} className="course-tag">{course}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
