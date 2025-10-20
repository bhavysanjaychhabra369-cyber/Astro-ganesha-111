import React, { useState, useEffect } from 'react';
import type { Consultant } from '../types';
import PhoneOffIcon from './icons/PhoneOffIcon';
import MuteIcon from './icons/MuteIcon';
import SpeakerIcon from './icons/SpeakerIcon';

interface CallScreenProps {
    consultant: Consultant;
    onEndCall: () => void;
}

const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
};

const CallScreen: React.FC<CallScreenProps> = ({ consultant, onEndCall }) => {
    const [callStatus, setCallStatus] = useState('Connecting...');
    const [callDuration, setCallDuration] = useState(0);
    const [isMuted, setIsMuted] = useState(false);
    const [isSpeaker, setIsSpeaker] = useState(false);

    useEffect(() => {
        const connectTimer = setTimeout(() => {
            setCallStatus('On Call');
        }, 2500);

        return () => clearTimeout(connectTimer);
    }, []);

    useEffect(() => {
        let durationInterval: ReturnType<typeof setInterval>;
        if (callStatus === 'On Call') {
            durationInterval = setInterval(() => {
                setCallDuration(prev => prev + 1);
            }, 1000);
        }
        return () => clearInterval(durationInterval);
    }, [callStatus]);

    return (
        <div className="h-full w-full flex flex-col items-center justify-between p-6 text-white bg-celestial-navy relative overflow-hidden">
            <style>{`
                @keyframes pulse-ring {
                    0% { transform: scale(0.8); opacity: 1; }
                    100% { transform: scale(2); opacity: 0; }
                }
                .pulse-animate { animation: pulse-ring 2s ease-out infinite; }
            `}</style>

            {/* Background elements */}
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-white/5 rounded-full pulse-animate z-0"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full pulse-animate z-0" style={{animationDelay: '1s'}}></div>

            {/* Call Info */}
            <div className="text-center z-10 pt-16">
                <h2 className="text-3xl font-bold">{consultant.name}</h2>
                <p className="text-gold-light/80 mt-1">{consultant.specialty}</p>
                <p className="text-xl font-mono mt-4">
                    {callStatus === 'On Call' ? formatTime(callDuration) : callStatus}
                </p>
            </div>

            {/* Avatar */}
            <div className="relative z-10 -mt-10">
                <img src={consultant.avatarUrl} alt={consultant.name} className="w-40 h-40 rounded-full border-4 border-gold-light shadow-2xl" />
            </div>

            {/* Controls */}
            <div className="w-full flex flex-col items-center gap-8 z-10">
                <div className="flex justify-center gap-8">
                     <button onClick={() => setIsMuted(!isMuted)} className={`flex flex-col items-center gap-2 p-3 rounded-full transition-colors ${isMuted ? 'bg-white/30' : 'bg-white/10 hover:bg-white/20'}`}>
                        <MuteIcon className="w-7 h-7" />
                        <span className="text-xs">{isMuted ? 'Unmute' : 'Mute'}</span>
                    </button>
                    <button onClick={() => setIsSpeaker(!isSpeaker)} className={`flex flex-col items-center gap-2 p-3 rounded-full transition-colors ${isSpeaker ? 'bg-white/30' : 'bg-white/10 hover:bg-white/20'}`}>
                        <SpeakerIcon className="w-7 h-7" />
                        <span className="text-xs">Speaker</span>
                    </button>
                </div>

                <button
                    onClick={onEndCall}
                    className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center shadow-lg transform active:scale-90 transition-transform"
                    aria-label="End call"
                >
                    <PhoneOffIcon className="w-10 h-10 text-white" />
                </button>
            </div>
        </div>
    );
};

export default CallScreen;
