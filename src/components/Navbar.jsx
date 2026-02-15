import { useEffect, useState } from 'react'

const NAV_ITEMS = [
    { label: 'Work', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 100)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleClick = (e, href) => {
        e.preventDefault()
        const target = document.querySelector(href)
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }

    return (
        <nav className="floating-nav" style={{ opacity: scrolled ? undefined : undefined }}>
            <a href="#projects" className="nav-link" onClick={(e) => handleClick(e, '#projects')}>
                Work
            </a>
            <div className="nav-divider" />
            <a href="#about" className="nav-link" onClick={(e) => handleClick(e, '#about')}>
                About
            </a>
            <div className="nav-divider" />
            <a href="#contact" className="nav-link" onClick={(e) => handleClick(e, '#contact')}>
                Contact
            </a>
        </nav>
    )
}
