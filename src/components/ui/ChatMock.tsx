"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './chat-mock.css';

const messages = [
    { type: 'bot', text: "Hi! I'm Olivia. I can help you schedule an interview in seconds." },
    { type: 'user', text: "That sounds great. I'm free Tuesday at 2pm." },
    { type: 'bot', text: "Perfect! I've booked you for Tuesday at 2:00 PM. Good luck!" },
];

export const ChatMock: React.FC = () => {
    const chatRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const bubbles = document.querySelectorAll('.chat-bubble');
            gsap.fromTo(bubbles,
                { y: 20, opacity: 0, scale: 0.9 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.5,
                    stagger: 0.8,
                    ease: "back.out(1.2)"
                }
            );
        }, chatRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="chat-phone-frame" ref={chatRef}>
            <div className="chat-header">
                <span className="chat-url">everleap.ai</span>
            </div>
            <div className="chat-body">
                <div className="chat-avatar-large">
                    <img src="/olivia-avatar.png" alt="Olivia" onError={(e) => { e.currentTarget.style.display = 'none' }} /> {/* Fallback if no image */}
                    <div className="avatar-placeholder">O</div>
                </div>

                {messages.map((msg, idx) => (
                    <div key={idx} className={`chat-row ${msg.type}`}>
                        {msg.type === 'bot' && <div className="avatar-small">O</div>}
                        <div className={`chat-bubble ${msg.type}`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
