import Navbar from './Navbar'
import HeroSection from './HeroSection'
import AboutSection from './AboutSection'
import SkillsSection from './SkillsSection'
import ExperienceSection from './ExperienceSection'
import ProjectsSection from './ProjectsSection'
import ContactSection from './ContactSection'

export default function PortfolioLanding() {
    return (
        <div className="portfolio-landing">
            {/* Glowing viewport border frame */}
            <div className="viewport-frame" />

            {/* Floating navigation */}
            <Navbar />

            {/* Sections */}
            <HeroSection />
            <div className="section-divider" />
            <AboutSection />
            <div className="section-divider" />
            <SkillsSection />
            <div className="section-divider" />
            <ExperienceSection />
            <div className="section-divider" />
            <ProjectsSection />
            <div className="section-divider" />
            <ContactSection />
        </div>
    )
}
