import React, { useState } from 'react';
import type { AstrologerApplication } from '../../types';
import UploadIcon from '../icons/UploadIcon';

interface Step1Props {
    data: AstrologerApplication['personal'];
    updateData: (data: AstrologerApplication['personal']) => void;
    onNext: () => void;
}

const Step1Personal: React.FC<Step1Props> = ({ data, updateData, onNext }) => {
    const [fileName, setFileName] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        updateData({ ...data, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            updateData({ ...data, profilePicture: file });
            setFileName(file.name);
        }
    };
    
    const isFormValid = data.fullName.trim() && data.email.trim() && data.phone.trim().length >= 10 && data.bio.trim() && data.profilePicture;

    return (
        <div className="space-y-5 animate-[fade-in_0.3s]">
            <h2 className="text-xl font-bold text-celestial-navy text-center">Step 1: Personal Details</h2>
            
            <InputField label="Full Name" name="fullName" value={data.fullName} onChange={handleChange} placeholder="e.g., Pandit Rohan Sharma" />
            <InputField label="Email Address" name="email" value={data.email} onChange={handleChange} placeholder="example@email.com" type="email" />
            <InputField label="Phone Number" name="phone" value={data.phone} onChange={handleChange} placeholder="e.g., 9876543210" type="tel" />

            <div>
                <label className="block text-sm font-bold text-celestial-navy mb-1">Short Bio</label>
                <textarea name="bio" value={data.bio} onChange={handleChange} required placeholder="e.g., Vedic astrologer with 10+ years of experience..." rows={3}
                    className="mt-1 block w-full px-3 py-2 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy"
                />
            </div>
            
             <div>
                <label className="block text-sm font-bold text-celestial-navy mb-1">Profile Picture</label>
                <label className="w-full flex items-center justify-center px-4 py-2.5 bg-cosmic-latte border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gold-light/20 transition">
                    <UploadIcon className="w-5 h-5 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600 truncate">{fileName || 'Upload an image'}</span>
                    <input type="file" className="hidden" name="profilePicture" onChange={handleFileChange} accept="image/*" />
                </label>
            </div>

            <button onClick={onNext} disabled={!isFormValid} className="w-full flex justify-center py-3 px-4 rounded-lg shadow-sm text-sm font-bold text-white bg-celestial-navy hover:opacity-90 disabled:bg-gray-400 transition-colors">
                Next Step &rarr;
            </button>
        </div>
    );
};

const InputField: React.FC<{ label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder: string; type?: string; }> = 
({ label, name, value, onChange, placeholder, type = 'text' }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-bold text-celestial-navy mb-1">{label}</label>
        <input type={type} id={name} name={name} value={value} onChange={onChange} required placeholder={placeholder}
            className="mt-1 block w-full px-3 py-2 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy" />
    </div>
);


export default Step1Personal;