'use client';

import { useState, useEffect, useRef } from 'react';
import { submitConsentStep2 } from '../actions';

export default function ConsentStep2Client() {
    const [checked, setChecked] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isMobile, setIsMobile] = useState(false);
    const [canProceedMobile, setCanProceedMobile] = useState(false);
    const [runawayCount, setRunawayCount] = useState(0);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.matchMedia('(max-width: 768px)').matches || 'ontouchstart' in window);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        if (isMobile) {
            const timer = setTimeout(() => {
                setCanProceedMobile(true);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [isMobile]);

    const handleMouseEnter = () => {
        if (checked || isMobile) return;

        const x = (Math.random() - 0.5) * 300;
        const y = (Math.random() - 0.5) * 300;
        setPosition({ x, y });
        setRunawayCount(prev => prev + 1);
    };

    const getButtonText = () => {
        if (checked) return "Continue";
        if (isMobile && !canProceedMobile) return "Wait for it...";
        if (runawayCount > 5) return "Just check the box...";
        return "Continue";
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '20px' }}>
            <h1>Are you sure?</h1>
            <p>
                We really need to make sure you know what you're getting into.
                Or rather, what you're <strong>not</strong> getting into.
            </p>

            <form action={submitConsentStep2} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                <div>
                    <input
                        type="checkbox"
                        id="aware"
                        checked={checked}
                        onChange={(e) => {
                            setChecked(e.target.checked);
                            setPosition({ x: 0, y: 0 });
                        }}
                    />
                    <label htmlFor="aware" style={{ marginLeft: '5px' }}>
                        I know exactly what I'm doing.
                    </label>
                </div>

                <div style={{
                    transform: `translate(${position.x}px, ${position.y}px)`,
                    transition: 'transform 0.2s ease-out',
                    display: 'inline-block'
                }}>
                    <button
                        ref={buttonRef}
                        type="submit"
                        disabled={(!checked && isMobile && !canProceedMobile) || (!checked && !isMobile && runawayCount > 20)}
                        onMouseEnter={handleMouseEnter}
                    >
                        {getButtonText()}
                    </button>
                </div>

                {!checked && !isMobile && (
                    <p style={{ fontSize: '10px' }}>
                        (Hint: Check the box)
                    </p>
                )}
            </form>
        </div>
    );
}
