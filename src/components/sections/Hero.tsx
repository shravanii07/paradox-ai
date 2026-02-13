"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Button } from '../ui/Button';
import { SectionWrapper } from '../layout/SectionWrapper';
import { ChatMock } from '../ui/ChatMock';
import './hero.css';

export const Hero: React.FC = () => {
    const heroRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(textRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, delay: 0.2 }
        );

    }, []);

    return (
        <SectionWrapper className="hero-section">
            <div className="hero-container" ref={heroRef}>
                <div className="hero-content" ref={textRef}>
                    <h1 className="hero-title">
                        Meet the AI assistant <br />
                        <span className="text-primary">for all things hiring.</span>
                    </h1>
                    <p className="hero-subtitle">
                        Everleap is the conversational AI platform helping the world's leading employers automate recruiting work to hire the best talent, faster.
                    </p>
                    <div className="hero-actions">
                        <Button variant="primary" size="lg">Get a Demo</Button>
                        <Button variant="outline" size="lg">See How It Works</Button>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="phones-wrapper">
                        <div className="phone-mockup phone-left">
                            <ChatMock />
                        </div>
                        <div className="phone-mockup phone-center">
                            <ChatMock />
                        </div>
                        <div className="phone-mockup phone-right">
                            <ChatMock />
                        </div>
                    </div>
                </div>
            </div>

            {/* Abstract Background Elements */}
            <div className="hero-bg-glow"></div>
        </SectionWrapper>
    );
};
