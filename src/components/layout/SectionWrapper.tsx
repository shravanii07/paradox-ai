import React, { HTMLAttributes } from 'react';
import './section-wrapper.css';

interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    id?: string;
    className?: string;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({
    children,
    id,
    className = '',
    ...props
}) => {
    return (
        <section id={id} className={`section-wrapper ${className}`} {...props}>
            <div className="container">
                {children}
            </div>
        </section>
    );
};
