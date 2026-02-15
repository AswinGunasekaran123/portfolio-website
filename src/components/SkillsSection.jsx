import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const skills = [
    {
        icon: '⌨️',
        name: 'Programming',
        items: 'Python · R · SQL · HTML · CSS',
        large: false,
    },
    {
        icon: '📊',
        name: 'Data & Visualization',
        items: 'Power BI · Tableau · SAP Analytics Cloud · IBM SPSS · Excel',
        large: false,
    },
    {
        icon: '🧠',
        name: 'Machine Learning & AI',
        items: 'TensorFlow · Scikit-learn · OpenCV · LLMs · Generative AI · NLP',
        large: true,
    },
    {
        icon: '☁️',
        name: 'Cloud & DevOps',
        items: 'AWS · Microsoft Azure · Docker · GitHub',
        large: false,
    },
    {
        icon: '🔬',
        name: 'Frameworks & Libraries',
        items: 'NumPy · Pandas · Flask · Unity · Librosa · Matplotlib · Seaborn',
        large: true,
    },
    {
        icon: '📐',
        name: 'Methods',
        items: 'Deep Learning · Transfer Learning · SMOTE · EDA · Monte Carlo · Regression',
        large: false,
    },
]

export default function SkillsSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section className="section" id="skills" ref={ref}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                <span className="section-label">// Skills</span>
                <h2 className="section-title">Tools of the trade.</h2>
            </motion.div>

            <div className="skills-grid">
                {skills.map((skill, i) => (
                    <motion.div
                        className={`skill-card ${skill.large ? 'large' : ''}`}
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{
                            duration: 0.6,
                            ease: [0.16, 1, 0.3, 1],
                            delay: 0.1 * i,
                        }}
                    >
                        <span className="skill-icon">{skill.icon}</span>
                        <div className="skill-name">{skill.name}</div>
                        <div className="skill-items">{skill.items}</div>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
