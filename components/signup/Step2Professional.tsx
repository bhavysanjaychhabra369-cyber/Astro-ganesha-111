import React from 'react';
import type { AstrologerApplication } from '../../types';

interface Step2Props {
    data: AstrologerApplication['professional'];
    updateData: (data: AstrologerApplication['professional']) => void;
    onNext: () => void;
    onBack: () => void;
}

const specialties = ['Vedic Astrology', 'Tarot Reading', 'Numerology', 'Vastu Shastra', 'Palmistry', 'Face Reading', 'Laal Kitab', 'KP Astrology'];
const languages = ['English', 'Hindi', 'Tamil', 'Telugu', 'Marathi', 'Bengali', 'Gujarati', 'Other'];

const Step2Professional: React.FC<Step2Props> = ({ data, updateData, onNext, onBack }) => {

    const handleLanguageChange = (lang: string) => {
        const newLanguages = data.languages.includes(lang)
            ? data.languages.filter(l => l !== lang)
            : [...data.languages, lang];
        updateData({ ...data, languages: newLanguages });
    };
    
    const isFormValid = data.specialty && data.experience > 0 && data.languages.length > 0 && data.qualifications.trim();

    return (
        <div className="space-y-5 animate-[fade-in_0.3s]">
             <h2 className="text-xl font-bold text-celestial-navy text-center">Step 2: Professional Expertise</h2>
            
            <div>
                <label className="block text-sm font-bold text-celestial-navy mb-1">Primary Specialty</label>
                <select name="specialty" value={data.specialty} onChange={(e) => updateData({ ...data, specialty: e.target.value })}
                    className="mt-1 block w-full pl-3 pr-10 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy">
                    <option value="">Select a specialty</option>
                    {specialties.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>
            
             <div>
                <label className="block text-sm font-bold text-celestial-navy mb-1">Years of Experience</label>
                <input type="number" name="experience" value={data.experience || ''} onChange={(e) => updateData({ ...data, experience: parseInt(e.target.value) || 0 })}
                    placeholder="e.g., 10"
                    className="mt-1 block w-full px-3 py-2 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy" />
            </div>

            <div>
                <label className="block text-sm font-bold text-celestial-navy mb-2">Languages Spoken</label>
                <div className="grid grid-cols-2 gap-2">
                    {languages.map(lang => (
                        <label key={lang} className="flex items-center space-x-2 p-2 bg-cosmic-latte/50 rounded-md">
                            <input type="checkbox" checked={data.languages.includes(lang)} onChange={() => handleLanguageChange(lang)}
                                className="h-4 w-4 rounded border-gray-300 text-celestial-navy focus:ring-celestial-navy" />
                            <span className="text-sm font-medium text-celestial-navy">{lang}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <label className="block text-sm font-bold text-celestial-navy mb-1">Certifications / Qualifications</label>
                <textarea name="qualifications" value={data.qualifications} onChange={(e) => updateData({ ...data, qualifications: e.target.value })} required
                    placeholder="e.g., Jyotish Acharya from All India Institute of Occult Science." rows={3}
                    className="mt-1 block w-full px-3 py-2 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy"
                />
            </div>
            
            <div className="flex justify-between items-center pt-4">
                <button onClick={onBack} className="py-2 px-4 text-sm font-bold text-gray-600 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors">
                    &larr; Back
                </button>
                <button onClick={onNext} disabled={!isFormValid} className="py-3 px-6 rounded-lg shadow-sm text-sm font-bold text-white bg-celestial-navy hover:opacity-90 disabled:bg-gray-400 transition-colors">
                    Next Step &rarr;
                </button>
            </div>
        </div>
    );
};

export default Step2Professional;