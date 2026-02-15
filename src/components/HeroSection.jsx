import { motion } from 'framer-motion'

export default function HeroSection() {
    return (
        <section className="hero-section" id="hero">
            {/* ===== Dramatic Light Burst Background ===== */}
            <div className="hero-lightburst">
                {/* Primary ray layer — fast thin streaks */}
                <div className="hero-rays-primary" />
                {/* Secondary ray layer — offset, slower rotation */}
                <div className="hero-rays-secondary" />
                {/* Tertiary subtle wide rays */}
                <div className="hero-rays-tertiary" />
                {/* Bright core glow */}
                <div className="hero-core-glow" />
                {/* Outer ambient haze */}
                <div className="hero-ambient-haze" />
            </div>

            {/* Headline */}
            <motion.h1
                className="hero-headline"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
                Turning Data Into Decisions
            </motion.h1>

            {/* Subtitle */}
            <motion.p
                className="hero-subtitle"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            >
                <span className="hero-accent">Aswin Gunasekaran</span> — Data Scientist &amp; ML Engineer
            </motion.p>

            {/* Scroll hint */}
            <motion.div
                className="hero-scroll-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
            >
                <span>Explore</span>
                <div className="line" />
            </motion.div>
        </section>
    )
}
