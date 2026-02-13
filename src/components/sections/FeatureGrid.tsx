"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageSquare, Calendar, Users, Zap, Shield, BarChart3 } from 'lucide-react';
import { SectionWrapper } from '../layout/SectionWrapper';
import { FeatureCard } from '../ui/FeatureCard';
import './feature-grid.css';

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        icon: MessageSquare,
        title: 'Conversational ATS',
        description: 'Automate screening, scheduling, and Q&A with a mobile-first experience candidates love.'
    },
    {
        icon: Calendar,
        title: 'Automated Scheduling',
        description: 'Stop playing phone tag. Let AI schedule interviews in seconds, 24/7.'
    },
    {
        icon: Users,
        title: 'Virtual Hiring Events',
        description: 'Host virtual or in-person hiring events with automated registration and reminders.'
    },
    {
        icon: Zap,
        title: 'High Volume Hiring',
        description: 'Screen thousands of candidates instantly and identify top talent without lifting a finger.'
    },
    {
        icon: Shield,
        title: 'Secure & Compliant',
        description: 'Enterprise-grade security with SOC2 compliance and GDPR readiness built-in.'
    },
    {
        icon: BarChart3,
        title: 'Actionable Insights',
        description: 'Real-time analytics to track conversion rates, time-to-hire, and candidate satisfaction.'
    }
];

export const FeatureGrid: React.FC = () => {
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cards = gridRef.current?.children;

        if (cards) {
            gsap.fromTo(cards,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: "top 80%",
                    }
                }
            );
        }
    }, []);

    return (
        <SectionWrapper id="features" className="feature-grid-section">
            <div className="feature-header">
                <h2 className="section-title">Everything you need to hire faster</h2>
                <p className="section-subtitle">
                    From screening to scheduling to onboarding, Everleap automates the tasks that slow you down.
                </p>
            </div>

            <div className="feature-grid" ref={gridRef}>
                {features.map((feature, index) => (
                    <FeatureCard
                        key={index}
                        icon={feature.icon}
                        title={feature.title}
                        description={feature.description}
                    />
                ))}
            </div>
        </SectionWrapper>
    );
};
