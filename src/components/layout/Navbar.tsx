"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Search } from 'lucide-react';
import { Button } from '../ui/Button';
import { TopBanner } from './TopBanner';
import { EverleapLogo } from '../ui/EverleapLogo';
import './navbar.css';

const navLinks = [
    { name: 'Product', href: '/platform' },
    { name: 'Use Case', href: '/solutions' },
    { name: 'Partners', href: '/partners' },
    { name: 'Our Clients', href: '/customers' },
    { name: 'Why Everleap', href: '/company' },
    { name: 'Insights', href: '/resources' },
];

export const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <TopBanner />
            <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
                <div className="container navbar-container">
                    <Link href="/" className="logo">
                        <EverleapLogo />
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="desktop-nav">
                        {navLinks.map((link) => (
                            <Link key={link.name} href={link.href} className="nav-link">
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    <div className="nav-actions">
                        <button className="search-btn" aria-label="Search">
                            <Search size={20} />
                        </button>
                        <Button variant="primary" className="btn-demo">Demo</Button>
                        <Link href="/login" className="nav-link-secondary">Log in</Link>

                        <button
                            className="mobile-menu-btn"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>

                    {/* Mobile Nav */}
                    <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="mobile-nav-link"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="mobile-nav-actions">
                            <Button variant="primary" className="w-full">Get a Demo</Button>
                            <Button variant="outline" className="w-full">Log In</Button>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};
