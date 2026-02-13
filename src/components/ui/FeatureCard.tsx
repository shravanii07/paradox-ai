import React from 'react';
import { LucideIcon } from 'lucide-react';
import './feature-card.css';

interface FeatureCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description }) => {
    return (
        <div className="feature-card">
            <div className="icon-wrapper">
                <Icon size={24} />
            </div>
            <h3 className="feature-title">{title}</h3>
            <p className="feature-description">{description}</p>
        </div>
    );
};
