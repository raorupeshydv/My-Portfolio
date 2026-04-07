import { motion } from 'framer-motion'
import { HiOutlineBadgeCheck } from 'react-icons/hi'
import { FaTrophy } from 'react-icons/fa'
import './Certifications.css'

function Certifications() {
  const certifications = [
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      year: '2025'
    },
    {
      title: 'Meta Back-End Developer',
      issuer: 'Coursera',
      year: '2025'
    },
    {
      title: 'Advanced DSA in Java',
      issuer: 'Udemy',
      year: '2024'
    },
    {
      title: 'Full Stack Web Development',
      issuer: 'Udemy',
      year: '2024'
    }
  ]

  const achievements = [
    {
      title: 'Smart Tech Ideathon 2.0',
      type: 'Hackathon Participant',
      year: '2024',
      description: 'Collaborated on urban smart-city solutions'
    },
    {
      title: 'Hack-O-Octo 2.0',
      type: 'Hackathon Participant',
      year: '2024',
      description: 'Contributed to developing a functional prototype'
    }
  ]

  return (
    <section id="certifications" className="certifications-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Certifications & Achievements
        </motion.h2>

        <div className="certifications-content">
          <div className="certifications-list">
            <h3 className="subsection-title"><HiOutlineBadgeCheck /> Certifications</h3>
            <div className="cert-grid">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  className="cert-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, borderColor: 'var(--primary-color)' }}
                >
                  <div className="cert-icon"><HiOutlineBadgeCheck /></div>
                  <h4 className="cert-title">{cert.title}</h4>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <span className="cert-year">{cert.year}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="achievements-list">
            <h3 className="subsection-title"><FaTrophy /> Key Achievements</h3>
            <div className="achievements-grid">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  className="achievement-card"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5, borderColor: 'var(--secondary-color)' }}
                >
                  <h4 className="achievement-title">{achievement.title}</h4>
                  <p className="achievement-type">{achievement.type}</p>
                  <p className="achievement-description">{achievement.description}</p>
                  <span className="achievement-period">{achievement.year}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certifications
