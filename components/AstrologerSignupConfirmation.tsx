import React from 'react';
import type { AstrologerApplication } from '../types';
import CheckCircleIcon from './icons/CheckCircleIcon';

interface ConfirmationProps {
    application: AstrologerApplication;
    onGoHome: () => void;
}

const AstrologerSignupConfirmation: React.FC<ConfirmationProps> = ({ application, onGoHome }) => {
    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out]">
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
            <div className="p-6 bg-white rounded-xl shadow-soft max-w-md mx-auto mt-4 text-center">
                <CheckCircleIcon className="h-20 w-20 text-green-500 mx-auto mb-4"/>

                <h2 className="text-2xl font-bold text-celestial-navy mb-2">Application Received!</h2>
                
                <p className="text-gray-600">
                    Thank you, <span className="font-semibold text-celestial-navy">{application.personal.fullName}</span>. We have successfully received your application.
                </p>
                
                <div className="mt-6 p-4 bg-cosmic-latte border border-gray-200 rounded-lg text-sm">
                    <h3 className="font-bold text-celestial-navy text-base mb-2">What Happens Next?</h3>
                    <p className="text-gray-600 leading-relaxed">
                        Our team will carefully review your profile and qualifications. We will get in touch with you via email at <strong>{application.personal.email}</strong> within the next 5-7 business days regarding the status of your application.
                    </p>
                </div>
                
                <p className="text-gray-500 mt-4 text-xs">
                    We appreciate your interest in joining the Astro Ganesha family!
                </p>
                
                <button
                    onClick={onGoHome}
                    className="mt-6 w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy transition-colors"
                >
                    Back to Home
                </button>
            </div>
        </div>
    );
};

export default AstrologerSignupConfirmation;