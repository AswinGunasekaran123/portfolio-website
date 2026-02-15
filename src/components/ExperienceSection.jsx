import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const experiences = [
    {
        role: 'Research Assistant',
        company: 'University of Michigan – Dearborn',
        period: 'June 2025 – Present',
        location: 'Michigan, USA',
        highlights: [
            'Built a Unity-based multi-camera dashboard system simulating proximity alerts and lane-change scenarios with C# scripts and UI animation.',
            'Developed a video-to-motion reconstruction pipeline using YOLOv8 and OpenCV, exporting overlay videos and per-vehicle CSV trajectories.',
            'Trained ML/DL models (Random Forest, MobileNetV2, ResNet50, EfficientNetB0), achieving up to 90% accuracy on curated datasets.',
        ],
    },
    {
        role: 'Grant Database Manager',
        company: 'Agape National Academy of Music',
        period: 'June 2025 – Present',
        location: 'Remote, USA',
        highlights: [
            'Developed data tracking tools in Excel using pivot tables and formulas, reducing manual lookup time by 50%.',
            'Created dashboard visualizations to monitor 40+ active records with real-time status reporting.',
            'Analyzed 100+ records to identify patterns and improve strategic alignment with key programs.',
        ],
    },
    {
        role: 'Teaching Assistant',
        company: 'Sri Ramachandra Institute of Higher Education',
        period: 'Feb 2023 – June 2023',
        location: 'Chennai, India',
        highlights: [
            'Assisted students in understanding Deep Learning concepts, focusing on TensorFlow model development.',
            'Supported grading of coursework and projects, providing detailed feedback.',
        ],
    },
    {
        role: 'Machine Learning Intern',
        company: 'Sri Ramachandra Institute of Higher Education',
        period: 'Oct 2021 – Dec 2021',
        location: 'Chennai, India',
        highlights: [
            'Developed a Twitter Sentiment Analysis model using NLP techniques to categorize tweets by sentiment.',
            'Conducted EDA and visualized datasets using Matplotlib, Seaborn, and Plotly.',
        ],
    },
    {
        role: 'Data Analyst Intern',
        company: 'The Sparks Foundation',
        period: 'Feb 2021 – Apr 2021',
        location: 'Remote, India',
        highlights: [
            'Developed a Random Forest model to predict student performance levels based on academic data.',
            'Delivered actionable insights through model evaluation and visualizations.',
        ],
    },
]

export default function ExperienceSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section className="section" id="experience" ref={ref}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                <span className="section-label">// Experience</span>
                <h2 className="section-title">Where I've built impact.</h2>
            </motion.div>

            <div className="experience-timeline">
                {experiences.map((exp, i) => (
                    <motion.div
                        className="experience-card"
                        key={i}
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{
                            duration: 0.7,
                            ease: [0.16, 1, 0.3, 1],
                            delay: 0.15 * i,
                        }}
                    >
                        <div className="experience-role">{exp.role}</div>
                        <div className="experience-company">{exp.company}</div>
                        <div className="experience-meta">
                            {exp.period} · {exp.location}
                        </div>
                        <ul className="experience-highlights">
                            {exp.highlights.map((h, j) => (
                                <li key={j}>{h}</li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
