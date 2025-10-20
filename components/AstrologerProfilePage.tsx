import React from 'react';
import type { Consultant } from '../types';
import StarIcon from './icons/StarIcon';
import BriefcaseIcon from './icons/BriefcaseIcon';
import GlobeIcon from './icons/GlobeIcon';
import HeartIcon from './icons/HeartIcon';
import HeartFilledIcon from './icons/HeartFilledIcon';
import PhoneIcon from './icons/PhoneIcon';

interface AstrologerProfilePageProps {
    consultant: Consultant;
    onStartChat: () => void;
    onStartCall: () => void;
    isFavorite: boolean;
    onToggleFavorite: () => void;
}

const InfoCard: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
    <div className="flex flex-col items-center text-center text-celestial-navy w-1/3 px-1">
        <div className="text-saffron mb-1">{icon}</div>
        <span className="text-xs text-gray-500">{label}</span>
        <span className="font-bold text-sm mt-0.5">{value}</span>
    </div>
);

const AstrologerProfilePage: React.FC<AstrologerProfilePageProps> = ({ consultant, onStartChat, onStartCall, isFavorite, onToggleFavorite }) => {
    return (
        <div className="animate-[fade-in_0.5s_ease-in-out] relative">
            <style>{`@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }`}</style>
            
            <div className="bg-gradient-to-br from-cosmic-latte via-gold-light/20 to-cosmic-latte h-32"></div>
            
            <div className="p-4 space-y-4 pb-28">
                {/* Profile Header */}
                <div className="p-4 bg-white rounded-xl shadow-soft -mt-24 relative z-10 text-center">
                    <img src={consultant.avatarUrl} alt={consultant.name} className="w-28 h-28 rounded-full border-4 border-white shadow-lg mx-auto -mt-16" />
                    <div className="flex justify-center items-center gap-2 mt-4">
                        <h2 className="text-2xl font-bold text-celestial-navy">{consultant.name}</h2>
                        <button onClick={onToggleFavorite} className="p-1" aria-label={isFavorite ? 'Unfavorite' : 'Favorite'}>
                             {isFavorite ? <HeartFilledIcon className="w-7 h-7 text-saffron" /> : <HeartIcon className="w-7 h-7 text-celestial-navy/70" />}
                        </button>
                    </div>
                    <p className="font-semibold text-saffron">{consultant.specialty}</p>
                </div>

                {/* Info Cards */}
                <div className="p-4 bg-white rounded-xl shadow-soft border border-gold-light/20 flex justify-around text-center">
                    <InfoCard icon={<StarIcon className="w-7 h-7" />} label="Rating" value={`${consultant.rating}/5.0`} />
                    <InfoCard icon={<BriefcaseIcon className="w-7 h-7" />} label="Experience" value={consultant.experience} />
                    <InfoCard icon={<GlobeIcon className="w-7 h-7" />} label="Languages" value={consultant.languages.slice(0, 2).join(', ')} />
                </div>

                {/* About Section */}
                <div className="p-4 bg-white rounded-xl shadow-soft">
                    <h3 className="font-bold text-lg text-celestial-navy mb-2 border-b-2 border-gold-light/50 pb-2">About {consultant.name.split(' ')[0]}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{consultant.bio}</p>
                </div>

            </div>

             <div className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto p-4 bg-cosmic-latte/80 backdrop-blur-lg border-t border-gray-200/80 shadow-t-soft z-20">
                <div className="flex gap-4">
                    <button
                        onClick={onStartChat}
                        className="w-1/2 flex justify-center items-center py-3 px-4 rounded-lg shadow-sm text-base font-bold text-white bg-celestial-navy hover:opacity-90"
                    >
                        Chat Now
                    </button>
                    <button
                        onClick={onStartCall}
                        className="w-1/2 flex justify-center items-center py-3 px-4 rounded-lg shadow-sm text-base font-bold text-white bg-green-500 hover:bg-green-600"
                    >
                        <PhoneIcon className="w-5 h-5 mr-2"/>
                        Call Now
                    </button>
                </div>
                <p className="text-center text-xs text-gray-500 mt-2">First 30 Mins at ₹11</p>
            </div>
        </div>
    );
};

export default AstrologerProfilePage;