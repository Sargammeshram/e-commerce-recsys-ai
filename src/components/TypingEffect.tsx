import React, { useState, useEffect } from 'react';

interface TypingEffectProps {
    text: string;
    speed?: number;
    onComplete?: () => void;
}

export function TypingEffect({ text, speed = 20, onComplete }: TypingEffectProps) {
    const [displayedText, setDisplayedText] = useState('');

    useEffect(() => {
        setDisplayedText(''); // Reset on new text
        let index = 0;

        // Initial delay for realism
        const initialDelay = setTimeout(() => {
            const interval = setInterval(() => {
                if (index < text.length) {
                    setDisplayedText((prev) => prev + text.charAt(index));
                    index++;
                } else {
                    clearInterval(interval);
                    if (onComplete) onComplete();
                }
            }, speed);

            return () => clearInterval(interval);
        }, 400);

        return () => clearTimeout(initialDelay);
    }, [text, speed, onComplete]);

    return <span>{displayedText}</span>;
}
