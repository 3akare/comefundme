'use client';

import { useState, useEffect, useRef } from 'react';
import { submitConsentStep2 } from '../actions';
import { useRouter } from 'next/navigation';

export default function ConsentStep2() {
    const [checked, setChecked] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isMobile, setIsMobile] = useState(false);
    const [canProceedMobile, setCanProceedMobile] = useState(false);
    const [runawayCount, setRunawayCount] = useState(0);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        // Simple check for touch device or small screen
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

        // Move button to random position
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
        <div className="max-w-md mx-auto p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-gray-100 dark:border-zinc-800 text-center">
            <h1 className="text-2xl font-bold mb-4">Are you sure?</h1>
            <p className="mb-8 text-gray-600 dark:text-gray-400">
                We really need to make sure you know what you're getting into.
                Or rather, what you're <strong>not</strong> getting into.
            </p>

            <form action={submitConsentStep2} className="space-y-8 relative min-h-[200px] flex flex-col items-center">
                <div className="flex items-center justify-center gap-3">
                    <input
                        type="checkbox"
                        id="aware"
                        checked={checked}
                        onChange={(e) => {
                            setChecked(e.target.checked);
                            setPosition({ x: 0, y: 0 }); // Reset position when checked
                        }}
                        className="w-5 h-5 border-2 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="aware" className="text-lg font-medium cursor-pointer select-none">
                        I know exactly what I'm doing.
                    </label>
                </div>

                <button
                    ref={buttonRef}
                    type="submit"
                    disabled={(!checked && isMobile && !canProceedMobile) || (!checked && !isMobile && runawayCount > 20)} // Fallback if they chase it too long
                    onMouseEnter={handleMouseEnter}
                    style={{
                        transform: `translate(${position.x}px, ${position.y}px)`,
                        transition: 'transform 0.2s ease-out',
                    }}
                    className={`
            px-8 py-3 rounded-full text-white font-bold text-lg shadow-lg transition-all
            ${checked
                            ? 'bg-green-600 hover:bg-green-700 hover:scale-105'
                            : isMobile && !canProceedMobile
                                ? 'bg-gray-400 cursor-not-allowed'
                                : 'bg-red-600 hover:bg-red-700'
                        }
          `}
                >
                    {getButtonText()}
                </button>

                {!checked && !isMobile && (
                    <p className="text-xs text-gray-400 mt-8 animate-pulse">
                        (Hint: Check the box)
                    </p>
                )}
            </form>
        </div>
    );
}
