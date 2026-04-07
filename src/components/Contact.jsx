import { motion } from 'framer-motion'
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import './Contact.css'

function Contact() {
  const contactInfo = [
    {
      icon: <HiMail />,
      title: 'Email',
      value: 'raorupeshydv@gmail.com',
      link: 'mailto:raorupeshydv@gmail.com',
      color: 'var(--primary-color)'
    },
    {
      icon: <HiPhone />,
      title: 'Phone',
      value: '(+91) 9306575199',
      link: 'tel:+919306575199',
      color: 'var(--secondary-color)'
    },
    {
      icon: <HiLocationMarker />,
      title: 'Location',
      value: 'Chandigarh, India',
      link: null,
      color: '#10b981'
    }
  ]

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Get In Touch
        </motion.h2>

        <motion.p
          className="contact-intro"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          I'm always open to discussing new opportunities, interesting projects, or just having a chat!
        </motion.p>

        <div className="contact-grid">
          {contactInfo.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              className={`contact-card ${!item.link ? 'no-hover' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={item.link ? { y: -5 } : {}}
              onClick={(e) => !item.link && e.preventDefault()}
            >
              <div className="contact-icon-wrapper" style={{ color: item.color, background: `${item.color}20` }}>
                {item.icon}
              </div>
              <h3 className="contact-card-title">{item.title}</h3>
              <p className="contact-card-value">{item.value}</p>
            </motion.a>
          ))}
        </div>

        <motion.div
          className="social-links"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <motion.a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn linkedin"
            whileHover={{ scale: 1.1, backgroundColor: '#0077b5', borderColor: '#0077b5' }}
          >
            <FaLinkedin size={24} />
          </motion.a>
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn github"
            whileHover={{ scale: 1.1, backgroundColor: '#333', borderColor: '#333' }}
          >
            <FaGithub size={24} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
