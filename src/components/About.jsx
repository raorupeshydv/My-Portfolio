import { motion } from 'framer-motion'
import profilePhoto from '../assets/profile-photo.png'
import './About.css'

function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="about" className="about-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="about-image-wrapper" variants={itemVariants}>
            <div className="img-backdrop"></div>
            <img src={profilePhoto} alt="Rupesh" className="about-photo" />
          </motion.div>

          <motion.div className="about-text" variants={itemVariants}>
            <h3 className="about-subtitle">Career Objective</h3>
            <p className="about-description">
              Seeking an entry-level position or internship as a highly motivated
              <span className="highlight"> Computer Science Engineering undergraduate</span>.
              With strong theoretical knowledge of data structures, algorithms, and software development
              lifecycles, I specialize in <span className="highlight">Full Stack Development</span>
              using Python, Java, and React. I'm eager to contribute to dynamic technical teams
              and translate complex requirements into efficient, scalable code solutions.
            </p>

            <div className="about-highlights">
              {[
                { icon: "🎓", text: "BE CSE Student at Chandigarh University" },
                { icon: "💻", text: "Full Stack Developer" },
                { icon: "🚀", text: "Passionate about Building Scalable Solutions" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="highlight-item"
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                >
                  <span className="highlight-icon">{item.icon}</span>
                  <span>{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
