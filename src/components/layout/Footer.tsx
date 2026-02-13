import React from 'react';
import Link from 'next/link';
import { Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';
import { EverleapLogo } from '../ui/EverleapLogo';
import './footer.css';

const footerLinks = {
    Product: ['Olivia', 'Conversational ATS', 'Scheduling', 'Events', 'Assessments'],
    Solutions: ['High Volume', 'Healthcare', 'Retail', 'Logistics', 'Franchise'],
    Company: ['About Us', 'Careers', 'Press', 'Traits'],
    Resources: ['Blog', 'Case Studies', 'Events', 'Help Center'],
};

export const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">

                <div className="footer-top">
                    <div className="footer-brand">
                        <Link href="/" className="footer-logo" style={{ color: '#fff' }}>
                            <EverleapLogo />
                        </Link>
                        <p className="footer-tagline">
                            The AI assistant that recruits for you.
                        </p>
                        <div className="social-links">
                            <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
                            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-grid">
                        {Object.entries(footerLinks).map(([category, links]) => (
                            <div key={category} className="footer-column">
                                <h4 className="footer-heading">{category}</h4>
                                <ul className="footer-list">
                                    {links.map((link) => (
                                        <li key={link}>
                                            <Link href="#" className="footer-link">{link}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="copyright">&copy; {new Date().getFullYear()} Everleap, Inc. All rights reserved.</p>
                    <div className="legal-links">
                        <Link href="/privacy">Privacy Policy</Link>
                        <Link href="/terms">Terms of Service</Link>
                        <Link href="/security">Security</Link>
                    </div>
                </div>

            </div>
        </footer>
    );
};
