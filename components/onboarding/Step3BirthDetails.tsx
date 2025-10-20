import React from 'react';
import type { OnboardingData } from '../../types';
import CalendarIcon from '../icons/CalendarIcon';
import ClockIcon from '../icons/ClockIcon';
import LocationIcon from '../icons/LocationIcon';

interface Step3Props {
    data: OnboardingData;
    updateData: (data: Partial<OnboardingData>) => void;
    onNext: () => void;
    onBack: () => void;
}

const Step3BirthDetails: React.FC<Step3Props> = ({ data, updateData, onNext, onBack }) => {

    const isFormValid = data.dob.trim() && data.tob.trim() && data.pob.trim();

    const handleNext = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if(isFormValid) {
            onNext();
        }
    }

    return (
        <div className="w-full animate-[fade-in-up_0.6s_ease-out]">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-celestial-navy">Your Cosmic Blueprint</h2>
                <p className="text-celestial-navy/80">Your birth details help us create your personalized astrological chart.</p>
            </div>
            
            <form className="space-y-4">
                <InputWithIcon
                    icon={<CalendarIcon className="w-5 h-5 text-gray-400" />}
                    name="dob"
                    type="date"
                    value={data.dob}
                    onChange={(e) => updateData({ dob: e.target.value })}
                    placeholder="Date of Birth"
                    label="Date of Birth"
                />
                <InputWithIcon
                    icon={<ClockIcon className="w-5 h-5 text-gray-400" />}
                    name="tob"
                    type="time"
                    value={data.tob}
                    onChange={(e) => updateData({ tob: e.target.value })}
                    placeholder="Time of Birth"
                     label="Time of Birth"
                />
                 <InputWithIcon
                    icon={<LocationIcon className="w-5 h-5 text-gray-400" />}
                    name="pob"
                    value={data.pob}
                    onChange={(e) => updateData({ pob: e.target.value })}
                    placeholder="Place of Birth"
                    label="Place of Birth (City, Country)"
                />
                
                <div className="flex gap-4 pt-4">
                     <button onClick={onBack} className="w-1/3 py-3.5 px-4 rounded-xl shadow-md text-lg font-bold text-celestial-navy bg-white/60 hover:bg-white/90 transition-all duration-300">
                        Back
                    </button>
                    <button onClick={handleNext} disabled={!isFormValid} className="w-2/3 py-3.5 px-4 rounded-xl shadow-lg text-lg font-bold text-white bg-celestial-navy hover:opacity-90 disabled:bg-celestial-navy/50 disabled:cursor-not-allowed transition-all duration-300">
                        Finish Setup
                    </button>
                </div>
            </form>
        </div>
    );
};

const InputWithIcon: React.FC<{
    icon: React.ReactNode;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder: string;
    type?: string;
    label: string;
}> = ({ icon, name, value, onChange, placeholder, type = 'text', label }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-bold text-celestial-navy mb-1.5 ml-1">{label}</label>
        <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">{icon}</div>
            <input
                type={type}
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                required
                placeholder={placeholder}
                className="w-full pl-12 pr-4 py-3.5 bg-white/80 border-2 border-transparent rounded-lg shadow-soft placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-celestial-navy focus:border-celestial-navy transition text-celestial-navy"
            />
        </div>
    </div>
);

export default Step3BirthDetails;