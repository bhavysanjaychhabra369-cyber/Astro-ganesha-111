
import React, { useState } from 'react';
import type { OnboardingData } from '../types';
import Step1Welcome from './onboarding/Step1Welcome';
import Step2Contact from './onboarding/Step2Contact';
import Step3BirthDetails from './onboarding/Step3BirthDetails';
import Step4Finalizing from './onboarding/Step4Finalizing';

interface OnboardingWizardProps {
    onComplete: () => void;
}

const ProgressBar: React.FC<{ step: number }> = ({ step }) => (
    <div className="flex justify-center items-center space-x-3 py-4">
        {[1, 2, 3, 4].map(s => (
            <div
                key={s}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    step >= s ? 'bg-celestial-navy scale-125' : 'bg-celestial-navy/30'
                }`}
            ></div>
        ))}
    </div>
);

const OnboardingWizard: React.FC<OnboardingWizardProps> = ({ onComplete }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<OnboardingData>({
        name: '',
        phone: '',
        dob: '',
        tob: '',
        pob: '',
    });

    const updateFormData = (data: Partial<OnboardingData>) => {
        setFormData(prev => ({ ...prev, ...data }));
    };

    const nextStep = () => setCurrentStep(prev => prev + 1);
    const prevStep = () => setCurrentStep(prev => prev - 1);

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <Step1Welcome onNext={nextStep} />;
            case 2:
                return (
                    <Step2Contact
                        data={formData}
                        updateData={updateFormData}
                        onNext={nextStep}
                    />
                );
            case 3:
                return (
                    <Step3BirthDetails
                        data={formData}
                        updateData={updateFormData}
                        onNext={nextStep}
                        onBack={prevStep}
                    />
                );
            case 4:
                return <Step4Finalizing onComplete={onComplete} />;
            default:
                return <Step1Welcome onNext={nextStep} />;
        }
    };

    return (
        <div className="h-screen w-screen flex flex-col font-sans bg-gradient-to-br from-gold-light to-saffron max-w-md mx-auto shadow-2xl overflow-hidden relative p-6">
            <ProgressBar step={currentStep} />
            <div className="flex-grow flex flex-col justify-center">
                {renderStep()}
            </div>
        </div>
    );
};

export default OnboardingWizard;
