import React, { useMemo } from 'react';
import { ALL_CONSULTANTS } from '../constants';
import type { Consultant } from '../types';
import HeartFilledIcon from './icons/HeartFilledIcon';

interface MyFavoritesPageProps {
    favoriteConsultantIds: number[];
    onSelectConsultant: (consultant: Consultant) => void;
    onToggleFavorite: (consultantId: number) => void;
}

const MyFavoritesPage: React.FC<MyFavoritesPageProps> = ({ favoriteConsultantIds, onSelectConsultant, onToggleFavorite }) => {

    const favoriteConsultants = useMemo(() => {
        return ALL_CONSULTANTS.filter(c => favoriteConsultantIds.includes(c.id));
    }, [favoriteConsultantIds]);

    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out] space-y-4">
            {favoriteConsultants.length > 0 ? (
                <div className="space-y-4">
                    {favoriteConsultants.map((consultant) => (
                         <div 
                            key={consultant.id} 
                            onClick={() => onSelectConsultant(consultant)}
                            className="bg-white rounded-xl shadow-soft p-4 flex items-center gap-4 group transition-all duration-300 hover:shadow-lg hover:bg-gold-light/20 cursor-pointer"
                        >
                            <img src={consultant.avatarUrl} alt={consultant.name} className="w-20 h-20 rounded-full border-4 border-saffron/50 group-hover:border-saffron transition-colors" />
                            <div className="flex-grow">
                                <h3 className="text-lg font-bold text-celestial-navy">{consultant.name}</h3>
                                <p className="text-sm text-gray-600">{consultant.specialty}</p>
                                <div className="mt-2 text-sm font-bold text-celestial-navy group-hover:underline">
                                    Chat Now &rarr;
                                </div>
                            </div>
                            <button onClick={(e) => { e.stopPropagation(); onToggleFavorite(consultant.id); }} className="p-2" aria-label="Unfavorite">
                                <HeartFilledIcon className="w-7 h-7 text-saffron" />
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-80 text-center p-4">
                    <HeartIcon className="h-20 w-20 text-gray-300 mb-4" />
                    <h2 className="text-xl font-bold text-celestial-navy">No Favorites Yet</h2>
                    <p className="text-gray-500 mt-1">Tap the heart icon on an astrologer's profile to add them here.</p>
                </div>
            )}
        </div>
    );
};

// Create a dummy HeartIcon here since it's only used for the empty state
const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
    </svg>
);


export default MyFavoritesPage;