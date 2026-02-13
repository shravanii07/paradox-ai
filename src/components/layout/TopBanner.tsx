import React from 'react';
import { SectionWrapper } from '../layout/SectionWrapper';
import './top-banner.css';

export const TopBanner: React.FC = () => {
    return (
        <div className="top-banner">
            <div className="container banner-container">
                <span className="workday-logo">workday</span>
                <span className="banner-text">Workday has completed the acquisition of Everleap</span>
                <a href="#" className="banner-link">Learn more</a>
            </div>
        </div>
    );
};
