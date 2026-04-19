import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
    const [activeSection, setActiveSection] = useState("about");

    useEffect(() => {
        const handleScroll = () => {
            const sections = ["about", "services", "coaches", "events", "contact"];
            for (let i = sections.length - 1; i >= 0; i--) {
                const section = document.getElementById(sections[i]);
                if (section) {
                    const rect = section.getBoundingClientRect();
                    if (rect.top <= 150) {
                        setActiveSection(sections[i]);
                        break;
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        // Call it once on mount to set initial state
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="navbar">
            <h1 className="navbar-title">Horizon Courts</h1>
            <nav className="navbar-nav">
                <a href="#about" className={`nav-link ${activeSection === 'about' ? 'active' : ''}`} onClick={() => setActiveSection('about')}>About Us</a>
                <a href="#services" className={`nav-link ${activeSection === 'services' ? 'active' : ''}`} onClick={() => setActiveSection('services')}>Services</a>
                <a href="#coaches" className={`nav-link ${activeSection === 'coaches' ? 'active' : ''}`} onClick={() => setActiveSection('coaches')}>Coaches</a>
                <a href="#events" className={`nav-link ${activeSection === 'events' ? 'active' : ''}`} onClick={() => setActiveSection('events')}>Events</a>
                <a href="#contact" className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`} onClick={() => setActiveSection('contact')}>Contacts</a>
            </nav>
            <button className="navbar-button">Book Now <ArrowUpRight /></button>
        </div>
    )
}