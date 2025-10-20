import React, { useState, useRef, useEffect } from 'react';
import { BHAJANS } from '../constants';
import PlayIcon from './icons/PlayIcon';
import PauseIcon from './icons/PauseIcon';
import NextIcon from './icons/NextIcon';
import PreviousIcon from './icons/PreviousIcon';
import BhajanIcon from './icons/BhajanIcon';
import SoundWaveIcon from './icons/SoundWaveIcon';

const BhajanPage: React.FC = () => {
    const [currentBhajanIndex, setCurrentBhajanIndex] = useState<number | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    const isPlayerVisible = currentBhajanIndex !== null;
    const currentBhajan = isPlayerVisible ? BHAJANS[currentBhajanIndex] : null;

    useEffect(() => {
        if (isPlaying && currentBhajan && audioRef.current) {
            audioRef.current.play().catch(error => console.error("Audio play failed:", error));
        } else if (!isPlaying && audioRef.current) {
            audioRef.current.pause();
        }
    }, [isPlaying, currentBhajanIndex]);
    
    const handlePlayBhajan = (index: number) => {
        if (currentBhajanIndex === index) {
            // If the same bhajan is clicked, toggle play/pause
            setIsPlaying(prev => !prev);
        } else {
            // If a new bhajan is clicked, play it
            setCurrentBhajanIndex(index);
            setIsPlaying(true);
            if(audioRef.current) {
                audioRef.current.src = BHAJANS[index].audioUrl;
            }
        }
    };

    const handleTogglePlay = () => {
        setIsPlaying(prev => !prev);
    };
    
    const playNext = () => {
        if (currentBhajanIndex !== null) {
            const nextIndex = (currentBhajanIndex + 1) % BHAJANS.length;
            handlePlayBhajan(nextIndex);
        }
    };
    
    const playPrevious = () => {
        if (currentBhajanIndex !== null) {
            const prevIndex = (currentBhajanIndex - 1 + BHAJANS.length) % BHAJANS.length;
            handlePlayBhajan(prevIndex);
        }
    };

    return (
        <div className="relative animate-[fade-in_0.5s_ease-in-out]">
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>

             {/* Banner */}
            <div className="mb-6 mx-4 p-5 bg-gradient-to-br from-celestial-navy to-indigo-800 rounded-2xl shadow-xl text-white flex items-center justify-between">
                <div>
                    <p className="font-bold text-sm text-gold-light uppercase tracking-wider">DIVINE MELODIES</p>
                    <h2 className="text-2xl font-bold mt-1">Connect with Your Soul</h2>
                    <p className="text-sm text-white/80 mt-2 max-w-xs">Find peace and solace in these devotional songs.</p>
                </div>
                <BhajanIcon className="w-16 h-16 text-gold-dark opacity-20" />
            </div>

            <div className={`px-4 space-y-3 ${isPlayerVisible ? 'pb-28' : ''}`}>
                {BHAJANS.map((bhajan, index) => (
                    <div 
                        key={bhajan.id} 
                        onClick={() => handlePlayBhajan(index)}
                        className={`flex items-center p-3 rounded-xl shadow-soft gap-4 cursor-pointer transition-all duration-300 ${currentBhajanIndex === index ? 'bg-gold-light/40 ring-2 ring-saffron' : 'bg-white hover:bg-gold-light/20'}`}
                        style={{ animation: `fade-in 0.5s ease-in-out ${index * 75}ms forwards`, opacity: 0 }}
                    >
                        <img src={bhajan.imageUrl} alt={bhajan.title} className="w-16 h-16 rounded-lg object-cover shadow-md"/>
                        <div className="flex-grow">
                            <h3 className="font-bold text-celestial-navy">{bhajan.title}</h3>
                            <p className="text-sm text-gray-500">{bhajan.artist}</p>
                        </div>
                        <div className="text-celestial-navy">
                            {currentBhajanIndex === index && isPlaying ? (
                                <SoundWaveIcon className="w-7 h-7"/>
                            ) : (
                                <PlayIcon className="w-8 h-8"/>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {isPlayerVisible && currentBhajan && (
                 <div className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto p-2 bg-cosmic-latte/80 backdrop-blur-lg border-t border-gray-200/80 shadow-t-soft z-20">
                    <div className="flex items-center gap-4">
                        <img src={currentBhajan.imageUrl} alt={currentBhajan.title} className="w-14 h-14 rounded-md object-cover shadow-lg"/>
                        <div className="flex-grow overflow-hidden">
                             <p className="font-bold text-celestial-navy truncate">{currentBhajan.title}</p>
                             <p className="text-sm text-gray-600 truncate">{currentBhajan.artist}</p>
                        </div>
                        <div className="flex items-center gap-2 text-celestial-navy">
                            <button onClick={playPrevious} className="p-2 rounded-full hover:bg-white/50"><PreviousIcon className="w-7 h-7"/></button>
                            <button onClick={handleTogglePlay} className="p-2 rounded-full bg-celestial-navy text-white shadow-lg">
                                {isPlaying ? <PauseIcon className="w-8 h-8"/> : <PlayIcon className="w-8 h-8"/>}
                            </button>
                            <button onClick={playNext} className="p-2 rounded-full hover:bg-white/50"><NextIcon className="w-7 h-7"/></button>
                        </div>
                    </div>
                 </div>
            )}
             <audio ref={audioRef} onEnded={playNext} />
        </div>
    );
};

export default BhajanPage;