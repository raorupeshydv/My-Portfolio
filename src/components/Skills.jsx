import { motion } from 'framer-motion'
import './Skills.css'

function Skills() {
  const skillCategories = [
    {
      title: 'Languages',
      skills: ['Python', 'Java', 'C++', 'JavaScript', 'SQL', 'HTML/CSS']
    },
    {
      title: 'Frameworks',
      skills: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Tailwind']
    },
    {
      title: 'Tools & DB',
      skills: ['MySQL', 'MongoDB', 'Git', 'VS Code', 'Docker']
    },
    {
      title: 'Core Concepts',
      skills: ['DSA', 'OOP', 'System Design', 'DBMS', 'OS']
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Technical Skills
        </motion.h2>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              className="skill-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <h3 className="skill-category-title">{category.title}</h3>
              <motion.div
                className="skill-tags"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skillIndex}
                    className="skill-tag"
                    variants={itemVariants}
                    whileHover={{ scale: 1.1, backgroundColor: "var(--primary-color)", color: "#fff" }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
