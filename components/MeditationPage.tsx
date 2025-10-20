import React, { useState } from 'react';
import ResetIcon from './icons/ResetIcon';

const mantras = [
    { name: 'OM', full: 'ॐ' },
    { name: 'OM NAMAH SHIVAY', full: 'ॐ नमः शिवाय' },
];

const gradientClasses = [
    'from-sky-400 to-blue-600',
    'from-purple-500 to-indigo-700',
    'from-emerald-400 to-teal-600',
    'from-rose-400 to-red-600',
    'from-amber-400 to-orange-600',
    'from-violet-500 to-fuchsia-700',
    'from-cyan-400 to-sky-600',
    'from-lime-400 to-green-600',
];

const MeditationPage: React.FC = () => {
    const [activeMantraIndex, setActiveMantraIndex] = useState(0);
    const [count, setCount] = useState(0);
    const [bgColorIndex, setBgColorIndex] = useState(0);

    const handleMantraChange = (index: number) => {
        setActiveMantraIndex(index);
        setCount(0);
        setBgColorIndex(0);
    };

    const handleJaap = () => {
        setCount(prev => prev + 1);
        setBgColorIndex(prev => (prev + 1) % gradientClasses.length);
    };

    const handleReset = () => {
        setCount(0);
        setBgColorIndex(0);
    };

    const currentGradient = gradientClasses[bgColorIndex];

    return (
        <div className={`h-full w-full flex flex-col items-center justify-between p-4 text-white bg-gradient-to-br ${currentGradient} transition-colors duration-1000 ease-in-out`}>
            {/* Header: Mantra Selector */}
            <div className="w-full flex justify-center bg-black/20 rounded-full p-1 shadow-lg backdrop-blur-sm">
                {mantras.map((mantra, index) => (
                    <button
                        key={mantra.name}
                        onClick={() => handleMantraChange(index)}
                        className={`w-1/2 py-2 px-3 text-sm font-bold rounded-full transition-all duration-300 ${activeMantraIndex === index ? 'bg-white/90 text-black shadow-md' : 'text-white/80'}`}
                    >
                        {mantra.name}
                    </button>
                ))}
            </div>

            {/* Main Interaction Area */}
            <div
                onClick={handleJaap}
                className="w-full flex-grow flex flex-col items-center justify-center text-center cursor-pointer select-none -mt-10"
                aria-label="Tap to count chant"
            >
                <h1 className="text-5xl font-serif" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
                    {mantras[activeMantraIndex].full}
                </h1>
                <div className="text-[12rem] font-bold leading-none my-2" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
                    {count}
                </div>
                <p className="text-lg font-semibold opacity-80" style={{ textShadow: '0 1px 5px rgba(0,0,0,0.2)' }}>
                    Tap to Chant
                </p>
            </div>

            {/* Footer: Reset Button */}
            <div className="w-full flex justify-end">
                <button
                    onClick={handleReset}
                    className="flex items-center gap-2 bg-black/20 hover:bg-black/30 text-white/80 font-semibold py-2 px-4 rounded-full transition-colors backdrop-blur-sm shadow-lg"
                    aria-label="Reset chant counter"
                >
                    <ResetIcon className="w-5 h-5" />
                    Reset
                </button>
            </div>
        </div>
    );
};

export default MeditationPage;