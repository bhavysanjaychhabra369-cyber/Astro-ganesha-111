import React from 'react';

const SoundWaveIcon: React.FC<{ className?: string }> = ({ className }) => (
    <div className={`flex items-end justify-between w-6 h-6 ${className}`}>
        <style>{`
            @keyframes bounce {
                0%, 100% { transform: scaleY(0.4); }
                50% { transform: scaleY(1); }
            }
            .wave-bar {
                animation: bounce 1.2s infinite ease-in-out;
            }
        `}</style>
        <span className="wave-bar w-1 h-full bg-celestial-navy rounded-full" style={{ animationDelay: '-0.3s' }}></span>
        <span className="wave-bar w-1 h-full bg-celestial-navy rounded-full" style={{ animationDelay: '-0.1s' }}></span>
        <span className="wave-bar w-1 h-full bg-celestial-navy rounded-full" style={{ animationDelay: '-0.2s' }}></span>
        <span className="wave-bar w-1 h-full bg-celestial-navy rounded-full" style={{ animationDelay: '-0.4s' }}></span>
    </div>
);

export default SoundWaveIcon;
