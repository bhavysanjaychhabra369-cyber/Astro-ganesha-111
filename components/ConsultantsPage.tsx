import React, { useState, useMemo } from 'react';
import { ALL_CONSULTANTS } from '../constants';
import type { Consultant } from '../types';
import SparkleIcon from './icons/SparkleIcon';
import SearchIcon from './icons/SearchIcon';
import FilterIcon from './icons/FilterIcon';
import CloseIcon from './icons/CloseIcon';
import StarIcon from './icons/StarIcon';
import HeartIcon from './icons/HeartIcon';
import HeartFilledIcon from './icons/HeartFilledIcon';
import PhoneIcon from './icons/PhoneIcon';

interface ConsultantsPageProps {
    onSelectConsultant: (consultant: Consultant) => void;
    favoriteConsultants: number[];
    onToggleFavorite: (consultantId: number) => void;
    onStartCall: (consultant: Consultant) => void;
}

const FilterChip: React.FC<{ label: string; isActive: boolean; onClick: () => void; }> = ({ label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`px-3 py-1.5 text-sm font-bold rounded-full border-2 transition-colors ${
            isActive 
            ? 'bg-celestial-navy text-white border-celestial-navy' 
            : 'bg-white text-celestial-navy border-gray-300 hover:border-celestial-navy/50'
        }`}
    >
        {label}
    </button>
);

const ConsultantsPage: React.FC<ConsultantsPageProps> = ({ onSelectConsultant, favoriteConsultants, onToggleFavorite, onStartCall }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [filters, setFilters] = useState({
        specialties: [] as string[],
        languages: [] as string[],
        rating: 0,
    });
    const [tempFilters, setTempFilters] = useState(filters);

    const allSpecialties = useMemo(() => [...new Set(ALL_CONSULTANTS.map(c => c.specialty))].sort(), []);
    const allLanguages = useMemo(() => [...new Set(ALL_CONSULTANTS.flatMap(c => c.languages))].sort(), []);
    const ratingOptions = [
        { label: '4.5+', value: 4.5 },
        { label: '4.0+', value: 4.0 },
        { label: 'Any', value: 0 },
    ];

    const filteredConsultants = useMemo(() => {
        return ALL_CONSULTANTS.filter(consultant => {
            if (searchQuery && !consultant.name.toLowerCase().includes(searchQuery.toLowerCase())) {
                return false;
            }
            if (filters.specialties.length > 0 && !filters.specialties.includes(consultant.specialty)) {
                return false;
            }
            if (filters.languages.length > 0 && !filters.languages.some(lang => consultant.languages.includes(lang))) {
                return false;
            }
            if (filters.rating > 0 && consultant.rating < filters.rating) {
                return false;
            }
            return true;
        });
    }, [searchQuery, filters]);
    
    const openFilterPanel = () => {
        setTempFilters(filters);
        setIsFilterOpen(true);
    };

    const handleApplyFilters = () => {
        setFilters(tempFilters);
        setIsFilterOpen(false);
    };
    
    const handleResetFilters = () => {
        const cleared = { specialties: [], languages: [], rating: 0 };
        setTempFilters(cleared);
        setFilters(cleared);
        setIsFilterOpen(false);
    };

    const filtersAreActive = filters.specialties.length > 0 || filters.languages.length > 0 || filters.rating > 0;

    const handleFavoriteClick = (e: React.MouseEvent, consultantId: number) => {
        e.stopPropagation();
        onToggleFavorite(consultantId);
    };

    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out]">
            {/* Search and Filter Bar */}
            <div className="sticky top-2 z-10 flex gap-2 mb-4">
                <div className="relative flex-grow">
                    <input
                        type="text"
                        placeholder="Search by name..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-full shadow-soft placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron transition text-celestial-navy"
                    />
                    <div className="absolute left-3 top-1/2 -translate-y-1/2">
                        <SearchIcon className="w-5 h-5 text-gray-400" />
                    </div>
                </div>
                <button
                    onClick={openFilterPanel}
                    className="relative p-3 bg-white border border-gray-300 rounded-full shadow-soft hover:bg-gold-light/20 transition-colors"
                    aria-label="Open filters"
                >
                    <FilterIcon className="w-5 h-5 text-celestial-navy" />
                    {filtersAreActive && <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-cosmic-latte"></span>}
                </button>
            </div>

            {/* Banner */}
            <div className="mb-6 p-4 bg-gradient-to-br from-celestial-navy to-indigo-800 rounded-xl shadow-lg text-white flex items-center justify-between">
                 <div>
                    <p className="font-bold text-xs text-gold-light uppercase tracking-wider">OFFER</p>
                    <h2 className="text-lg font-bold">First 30 Mins Chat at ₹11</h2>
                </div>
                <SparkleIcon className="w-10 h-10 text-gold-dark opacity-30" />
            </div>

            {/* Consultants Grid */}
            {filteredConsultants.length > 0 ? (
                <div className="grid grid-cols-2 gap-4">
                    {filteredConsultants.map((consultant, index) => {
                        const isFavorite = favoriteConsultants.includes(consultant.id);
                        return (
                             <div key={consultant.id} className="bg-white rounded-xl shadow-soft p-3 flex flex-col items-center text-center group transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative">
                                <button onClick={(e) => handleFavoriteClick(e, consultant.id)} className="absolute top-2 right-2 p-1.5 bg-white/50 backdrop-blur-sm rounded-full z-10 hover:bg-white/80 transition-colors" aria-label={isFavorite ? 'Unfavorite' : 'Favorite'}>
                                    {isFavorite ? <HeartFilledIcon className="w-5 h-5 text-saffron" /> : <HeartIcon className="w-5 h-5 text-celestial-navy/70" />}
                                </button>
                                <div className="w-full cursor-pointer" onClick={() => onSelectConsultant(consultant)}>
                                    <img src={consultant.avatarUrl} alt={consultant.name} className="w-20 h-20 rounded-full border-4 border-gold-light/50 group-hover:border-saffron transition-colors mx-auto" />
                                    <div className="flex-grow mt-3">
                                        <h3 className="text-sm font-bold text-celestial-navy leading-tight h-8">{consultant.name}</h3>
                                        <p className="text-xs text-gray-500 mt-1 h-10 overflow-hidden">{consultant.specialty}</p>
                                    </div>
                                </div>
                                <div className="mt-2 w-full flex gap-2">
                                    <button onClick={() => onSelectConsultant(consultant)} className="w-full bg-celestial-navy/5 group-hover:bg-celestial-navy/10 text-celestial-navy font-bold py-1.5 rounded-lg text-xs transition-colors">
                                        Chat
                                    </button>
                                    <button onClick={(e) => { e.stopPropagation(); onStartCall(consultant); }} className="w-full bg-green-500 text-white font-bold py-1.5 rounded-lg text-xs transition-colors flex items-center justify-center gap-1">
                                        <PhoneIcon className="w-3 h-3"/> Call
                                    </button>
                                </div>
                            </div>
                        )
                    })}
                </div>
            ) : (
                <div className="text-center py-20">
                    <h3 className="text-lg font-bold text-celestial-navy">No Astrologers Found</h3>
                    <p className="text-gray-500 mt-1">Try adjusting your search or filters.</p>
                </div>
            )}

            {/* Filter Modal */}
            {isFilterOpen && (
                <div className="fixed inset-0 bg-black/60 z-40 flex items-end justify-center" onClick={() => setIsFilterOpen(false)}>
                    <div className="w-full max-w-md bg-cosmic-latte rounded-t-2xl shadow-lg p-4 animate-[slide-up_0.3s_ease-out]" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-celestial-navy">Filters</h2>
                            <button onClick={handleResetFilters} className="text-sm font-bold text-celestial-navy hover:underline">Reset</button>
                        </div>

                        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                            <div>
                                <h3 className="font-bold text-celestial-navy mb-2">Specialty</h3>
                                <div className="flex flex-wrap gap-2">{allSpecialties.map(s => <FilterChip key={s} label={s} isActive={tempFilters.specialties.includes(s)} onClick={() => setTempFilters(p => ({...p, specialties: p.specialties.includes(s) ? p.specialties.filter(i => i !== s) : [...p.specialties, s]}))} />)}</div>
                            </div>
                            <div>
                                <h3 className="font-bold text-celestial-navy mb-2">Language</h3>
                                <div className="flex flex-wrap gap-2">{allLanguages.map(l => <FilterChip key={l} label={l} isActive={tempFilters.languages.includes(l)} onClick={() => setTempFilters(p => ({...p, languages: p.languages.includes(l) ? p.languages.filter(i => i !== l) : [...p.languages, l]}))} />)}</div>
                            </div>
                            <div>
                                <h3 className="font-bold text-celestial-navy mb-2">Rating</h3>
                                <div className="flex flex-wrap gap-2">{ratingOptions.map(r => <FilterChip key={r.value} label={r.label} isActive={tempFilters.rating === r.value} onClick={() => setTempFilters(p => ({...p, rating: r.value}))} />)}</div>
                            </div>
                        </div>

                        <button onClick={handleApplyFilters} className="mt-6 w-full py-3 bg-celestial-navy text-white font-bold rounded-lg shadow-md hover:opacity-90">
                            Apply Filters
                        </button>
                    </div>
                </div>
            )}
            <style>{`
                @keyframes slide-up { from { transform: translateY(100%); } to { transform: translateY(0); } }
            `}</style>
        </div>
    );
};

export default ConsultantsPage;