import React, { useState } from 'react';
import type { AstrologerApplication } from '../types';
import Step1Personal from './signup/Step1Personal';
import Step2Professional from './signup/Step2Professional';
import Step3Legal from './signup/Step3Legal';

interface AstrologerSignupPageProps {
    onSubmit: (details: AstrologerApplication) => void;
}

const ProgressBar: React.FC<{ step: number }> = ({ step }) => {
    const steps = ['Personal', 'Professional', 'Finish'];
    return (
        <div className="flex items-center justify-between mb-8 px-2">
            {steps.map((label, index) => {
                const stepNumber = index + 1;
                const isCompleted = step > stepNumber;
                const isActive = step === stepNumber;
                return (
                    <React.Fragment key={label}>
                        <div className="flex flex-col items-center text-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                                isActive ? 'bg-celestial-navy text-white border-celestial-navy' : 
                                isCompleted ? 'bg-green-500 border-green-500 text-white' : 
                                'bg-gray-200 border-gray-300 text-gray-500'
                            }`}>
                                {isCompleted ? '✓' : stepNumber}
                            </div>
                            <p className={`mt-2 text-xs font-bold ${isActive ? 'text-celestial-navy' : 'text-gray-500'}`}>{label}</p>
                        </div>
                        {index < steps.length - 1 && <div className={`flex-1 h-1 mx-2 transition-colors duration-300 ${step > stepNumber ? 'bg-green-500' : 'bg-gray-300'}`}></div>}
                    </React.Fragment>
                );
            })}
        </div>
    );
};


const AstrologerSignupPage: React.FC<AstrologerSignupPageProps> = ({ onSubmit }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<AstrologerApplication>({
        personal: { fullName: '', email: '', phone: '', profilePicture: null, bio: '' },
        professional: { specialty: '', experience: 0, languages: [], qualifications: '' },
        legal: { availability: '', idProof: null, agreedToTerms: false },
    });

    const updateFormData = (data: Partial<AstrologerApplication>) => {
        setFormData(prev => ({ ...prev, ...data }));
    };

    const nextStep = () => setCurrentStep(prev => prev + 1);
    const prevStep = () => setCurrentStep(prev => prev - 1);

    const handleSubmit = () => {
        // Here you would typically handle the file uploads and send data to a server
        console.log('Submitting application:', formData);
        onSubmit(formData);
    };

    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out]">
             <div className="p-4 sm:p-6 bg-white rounded-xl shadow-soft max-w-md mx-auto mt-4">
                <ProgressBar step={currentStep} />
                
                {currentStep === 1 && (
                    <Step1Personal
                        data={formData.personal}
                        updateData={(personalData) => updateFormData({ personal: personalData })}
                        onNext={nextStep}
                    />
                )}
                {currentStep === 2 && (
                    <Step2Professional
                        data={formData.professional}
                        updateData={(professionalData) => updateFormData({ professional: professionalData })}
                        onNext={nextStep}
                        onBack={prevStep}
                    />
                )}
                {currentStep === 3 && (
                    <Step3Legal
                        data={formData.legal}
                        updateData={(legalData) => updateFormData({ legal: legalData })}
                        onSubmit={handleSubmit}
                        onBack={prevStep}
                    />
                )}
            </div>
        </div>
    );
};

export default AstrologerSignupPage;