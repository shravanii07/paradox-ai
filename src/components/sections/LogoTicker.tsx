"use client";

import React, { useEffect, useRef } from 'react';
import { SectionWrapper } from '../layout/SectionWrapper';
import './logo-ticker.css';

const logos = [
    'McDonalds', 'CVS Health', 'Lowe\'s', 'General Motors', 'Nestle', 'Unilever', 'FedEx', 'Pfizer'
];

export const LogoTicker: React.FC = () => {
    return (
        <SectionWrapper className="logo-ticker-section">
            <p className="logo-ticker-label">Trusted by the world's leading brands</p>
            <div className="ticker-container">
                <div className="ticker-track">
                    {[...logos, ...logos, ...logos].map((logo, index) => (
                        <div key={`${logo}-${index}`} className="ticker-item">
                            <span className="logo-placeholder">{logo}</span>
                        </div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
};
