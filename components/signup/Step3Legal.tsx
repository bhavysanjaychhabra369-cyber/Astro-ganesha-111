import React, { useState } from 'react';
import type { AstrologerApplication } from '../../types';
import UploadIcon from '../icons/UploadIcon';

interface Step3Props {
    data: AstrologerApplication['legal'];
    updateData: (data: AstrologerApplication['legal']) => void;
    onSubmit: () => void;
    onBack: () => void;
}

const Step3Legal: React.FC<Step3Props> = ({ data, updateData, onSubmit, onBack }) => {
    const [fileName, setFileName] = useState('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            updateData({ ...data, idProof: file });
            setFileName(file.name);
        }
    };
    
    const isFormValid = data.availability.trim() && data.idProof && data.agreedToTerms;

    return (
        <div className="space-y-5 animate-[fade-in_0.3s]">
            <h2 className="text-xl font-bold text-celestial-navy text-center">Step 3: Availability & Verification</h2>
            
            <div>
                <label className="block text-sm font-bold text-celestial-navy mb-1">Weekly Availability</label>
                <textarea name="availability" value={data.availability} onChange={(e) => updateData({ ...data, availability: e.target.value })} required
                    placeholder="e.g., Mon-Fri, 6 PM - 10 PM IST. Available on weekends with prior notice." rows={3}
                    className="mt-1 block w-full px-3 py-2 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy"
                />
            </div>
            
             <div>
                <label className="block text-sm font-bold text-celestial-navy mb-1">ID Proof (Aadhaar, PAN, etc.)</label>
                <label className="w-full flex items-center justify-center px-4 py-2.5 bg-cosmic-latte border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gold-light/20 transition">
                    <UploadIcon className="w-5 h-5 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600 truncate">{fileName || 'Upload a document'}</span>
                    <input type="file" className="hidden" name="idProof" onChange={handleFileChange} accept="image/*,application/pdf" />
                </label>
            </div>

            <div className="flex items-start">
                <input type="checkbox" id="terms" checked={data.agreedToTerms} onChange={(e) => updateData({ ...data, agreedToTerms: e.target.checked })}
                    className="h-5 w-5 rounded border-gray-300 text-celestial-navy focus:ring-celestial-navy mt-0.5" />
                <label htmlFor="terms" className="ml-3 text-sm text-celestial-navy">
                    I agree to the <a href="#" className="font-bold underline hover:text-saffron">Terms and Conditions</a> and <a href="#" className="font-bold underline hover:text-saffron">Privacy Policy</a> of Astro Ganesha.
                </label>
            </div>
            
            <div className="flex justify-between items-center pt-4">
                <button onClick={onBack} className="py-2 px-4 text-sm font-bold text-gray-600 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors">
                    &larr; Back
                </button>
                <button onClick={onSubmit} disabled={!isFormValid} className="py-3 px-6 rounded-lg shadow-sm text-sm font-bold text-white bg-celestial-navy hover:opacity-90 disabled:bg-gray-400 transition-colors">
                    Submit Application
                </button>
            </div>
        </div>
    );
};

export default Step3Legal;