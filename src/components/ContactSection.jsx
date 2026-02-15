import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function ContactSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section className="contact-section" id="contact" ref={ref}>
            {/* Background glow */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, rgba(0,102,255,0.08) 0%, transparent 70%)',
                filter: 'blur(80px)',
                pointerEvents: 'none',
            }} />

            <motion.h2
                className="contact-headline"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                Let's Connect.
            </motion.h2>

            <motion.p
                className="contact-subtext"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
                I'm always open to discussing data science opportunities,
                research collaborations, or interesting projects.
            </motion.p>

            <motion.div
                className="contact-links"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            >
                <a
                    href="mailto:aswing@umich.edu"
                    className="contact-link primary"
                >
                    ✉ aswing@umich.edu
                </a>
                <a
                    href="https://linkedin.com/in/aswingunasekaran"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link secondary"
                >
                    → LinkedIn
                </a>
            </motion.div>

            {/* Footer */}
            <motion.footer
                className="footer"
                style={{ marginTop: '120px' }}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6, duration: 0.6 }}
            >
                <p className="footer-text">
                    © {new Date().getFullYear()} Aswin Gunasekaran. All rights reserved.
                </p>
                <p className="footer-location">
                    📍 Dearborn, Michigan
                </p>
            </motion.footer>
        </section>
    )
}
