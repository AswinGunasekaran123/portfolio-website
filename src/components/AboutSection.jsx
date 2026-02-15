import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const stats = [
    { value: '3.9', label: 'GPA — M.S. Data Science' },
    { value: '7+', label: 'Projects Delivered' },
    { value: '5', label: 'Professional Roles' },
    { value: '2', label: 'Cloud Certifications' },
]

export default function AboutSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section className="section" id="about" ref={ref}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                <span className="section-label">// About</span>
                <h2 className="section-title">Building intelligence<br />from raw data.</h2>
            </motion.div>

            <div className="about-grid">
                <motion.div
                    className="about-bio"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                >
                    <p>
                        I'm a <strong>Data Scientist</strong> with a Master's in Data Science from the
                        <strong> University of Michigan – Dearborn</strong>, where I graduated with a 3.9 GPA.
                        My foundation in <strong>Computer Science (AI & ML)</strong> from Sri Ramachandra
                        Institute drives my passion for solving complex problems through data.
                    </p>
                    <br />
                    <p>
                        From building <strong>Unity-based simulation dashboards</strong> and{' '}
                        <strong>YOLOv8 motion pipelines</strong> to training deep learning models that achieve
                        up to <strong>90% accuracy</strong>, I thrive at the intersection of engineering and
                        intelligence. I bring strong skills in <strong>Python, TensorFlow, AWS, Azure</strong>,
                        and modern data visualization tools.
                    </p>
                </motion.div>

                <motion.div
                    className="about-stats"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                >
                    {stats.map((stat, i) => (
                        <div className="stat-card" key={i}>
                            <div className="stat-value">{stat.value}</div>
                            <div className="stat-label">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
