import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const projects = [
    {
        title: 'Alzheimer\'s Dementia Classification',
        description: 'Multimodal deep learning system combining MRI images and speech analysis to classify dementia stages. Used transfer learning with DenseNet169 achieving the highest accuracy across 4 dementia classes.',
        tags: ['Python', 'TensorFlow', 'Scikit-learn', 'Librosa', 'Transfer Learning'],
        highlights: [
            'Curated 6,400 MRI images across 4 dementia classes plus DementiaBank speech recordings',
            'Designed ensemble (RF + NB + KNN) to outperform individual ML classifiers',
            'Applied transfer learning: ResNet50, VGG16, InceptionV3, DenseNet169',
        ],
    },
    {
        title: 'Parkinson\'s Disease Detection',
        description: 'Hybrid ML approach using vocal biomarkers to classify Parkinson\'s and non-Parkinson\'s cases. Developed a novel dataset augmentation technique using hybrid SMOTE.',
        tags: ['Python', 'Scikit-learn', 'SMOTE', 'Feature Engineering'],
        highlights: [
            'Implemented speech-based classification using advanced feature extraction',
            'Created novel hybrid SMOTE technique generating new training samples',
            'Improved model training with synthetic data augmentation pipeline',
        ],
    },
    {
        title: 'Enterprise Operational Analytics',
        description: 'End-to-end business analytics platform with 48-month sales forecasting and Monte Carlo simulation for manufacturing cost estimation using SAP Analytics Cloud.',
        tags: ['SAP Analytics Cloud', 'Excel', 'Monte Carlo', 'Forecasting'],
        highlights: [
            'Segmented customers by sales and geographic trends for regional optimization',
            'Built 48-month forecasting with triple exponential smoothing',
            'Monte Carlo simulation with 2,000+ randomized inputs for budget planning',
        ],
    },
    {
        title: 'Data Management System',
        description: 'Full-stack RESTful API with Flask, MySQL in Docker containers, and Power BI integration for real-time employee data visualization and CRUD operations.',
        tags: ['Flask', 'MySQL', 'Docker', 'Power BI', 'REST API'],
        highlights: [
            'RESTful API with full CRUD operations via Postman integration',
            'Power BI connected via ODBC for real-time visualization',
            'Docker containerization for portable deployment',
        ],
    },
    {
        title: 'CO₂ Emissions Prediction',
        description: 'Statistical modeling project analyzing vehicle attributes to predict CO₂ emissions. Built and validated multiple linear regression models achieving R² = 0.8975.',
        tags: ['R', 'Tableau', 'Linear Regression', 'Data Visualization'],
        highlights: [
            'Comprehensive data preprocessing addressing multicollinearity',
            'Multiple linear regression models achieving R² = 0.8975',
            'Interactive Tableau dashboards for insight communication',
        ],
    },
    {
        title: 'Airline Website Infrastructure',
        description: 'High-availability web infrastructure on AWS with near-zero downtime. Deployed on EC2 with Auto Scaling, Elastic Load Balancer, and SNS alert integration.',
        tags: ['AWS EC2', 'S3', 'ELB', 'Auto Scaling', 'CloudWatch', 'SNS'],
        highlights: [
            'EC2 instances with Apache web servers and S3 static content hosting',
            'Elastic Load Balancer for traffic distribution across instances',
            'Auto Scaling with CloudWatch metrics and SNS email alerts',
        ],
    },
]

export default function ProjectsSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section className="section" id="projects" ref={ref}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                <span className="section-label">// Projects</span>
                <h2 className="section-title">Selected work.</h2>
                <p className="section-description">
                    From healthcare AI to cloud infrastructure — a selection of projects that showcase
                    my range across data science, machine learning, and engineering.
                </p>
            </motion.div>

            <div className="projects-container">
                {projects.map((project, i) => (
                    <ProjectCard key={i} project={project} index={i} />
                ))}
            </div>
        </section>
    )
}

function ProjectCard({ project, index }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-60px' })

    return (
        <motion.div
            className="project-card"
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.1,
            }}
        >
            <div className="project-number">
                {String(index + 1).padStart(2, '0')}
            </div>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-tags">
                {project.tags.map((tag, i) => (
                    <span className="project-tag" key={i}>{tag}</span>
                ))}
            </div>
            <ul className="project-highlights">
                {project.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                ))}
            </ul>
        </motion.div>
    )
}
