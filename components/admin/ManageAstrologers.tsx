import React, { useState } from 'react';
import { ALL_CONSULTANTS } from '../../constants';
import type { Consultant } from '../../types';
import AdminInputField from './AdminInputField';
import EditIcon from '../icons/EditIcon';
import TrashIcon from '../icons/TrashIcon';
import { GoogleGenAI, Type } from '@google/genai';
import SparkleIcon from '../icons/SparkleIcon';

const emptyForm = {
    name: '',
    specialty: '',
    avatarUrl: '',
    bio: '',
    experience: '',
    languages: '',
    rating: '',
    reviews: '',
    systemInstruction: '',
};

const ManageAstrologers: React.FC = () => {
    const [astrologers, setAstrologers] = useState<Consultant[]>(ALL_CONSULTANTS);
    const [formState, setFormState] = useState(emptyForm);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleEditClick = (consultant: Consultant) => {
        setEditingId(consultant.id);
        setFormState({
            name: consultant.name,
            specialty: consultant.specialty,
            avatarUrl: consultant.avatarUrl,
            bio: consultant.bio,
            experience: consultant.experience,
            languages: consultant.languages.join(', '),
            rating: String(consultant.rating),
            reviews: String(consultant.reviews),
            systemInstruction: consultant.systemInstruction,
        });
    };
    
    const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to delete this astrologer?')) {
            setAstrologers(astrologers.filter(a => a.id !== id));
        }
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setFormState(emptyForm);
    };
    
    const handleGenerateAstrologer = async () => {
        setIsGenerating(true);
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const prompt = `Generate a creative and unique persona for a new AI Vedic Astrologer for the 'Astro Ganesha' app. The persona should be distinct from common astrologer tropes. Provide the output strictly in the specified JSON format. Do not include an 'id' or 'avatarUrl' field. For experience, provide a string like '15+ years'. For languages, provide an array of 2-3 common Indian or international languages. For rating, provide a number between 4.5 and 5.0 (with one decimal place). For reviews, provide an integer between 500 and 3000. The bio should be engaging and about 2-3 sentences long. The systemInstruction should be a detailed paragraph written in the first person from the AI's perspective, defining its personality, tone, and how it should interact with users.`;

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: {
                    responseMimeType: 'application/json',
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            specialty: { type: Type.STRING },
                            bio: { type: Type.STRING },
                            experience: { type: Type.STRING },
                            languages: { type: Type.ARRAY, items: { type: Type.STRING } },
                            rating: { type: Type.NUMBER },
                            reviews: { type: Type.INTEGER },
                            systemInstruction: { type: Type.STRING },
                        }
                    }
                }
            });

            const generatedData = JSON.parse(response.text);

            const newAstrologer: Consultant = {
                ...generatedData,
                id: Date.now(),
                avatarUrl: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
            };

            setAstrologers(prev => [newAstrologer, ...prev]);

        } catch (error) {
            console.error("Failed to generate astrologer:", error);
            alert("Could not generate AI astrologer. Please check the console for errors.");
        } finally {
            setIsGenerating(false);
        }
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const consultantData = {
            ...formState,
            languages: formState.languages.split(',').map(lang => lang.trim()),
            rating: parseFloat(formState.rating) || 0,
            reviews: parseInt(formState.reviews) || 0,
        };

        if (editingId) {
            setAstrologers(astrologers.map(a => 
                a.id === editingId ? { ...a, ...consultantData } : a
            ));
        } else {
            const newAstrologer: Consultant = {
                id: Date.now(),
                ...consultantData,
            };
            setAstrologers(prev => [newAstrologer, ...prev]);
        }
        
        handleCancelEdit();
    };
    
    const isFormValid = formState.name && formState.specialty && formState.avatarUrl;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-4 bg-white rounded-xl shadow-soft lg:col-span-1 flex flex-col gap-4">
                <div>
                    <h3 className="font-bold text-lg text-celestial-navy mb-3">Generate with AI</h3>
                    <button 
                        onClick={handleGenerateAstrologer} 
                        disabled={isGenerating}
                        className="w-full flex justify-center items-center gap-2 py-2 px-4 rounded-lg font-bold text-white bg-gradient-to-br from-saffron to-gold-dark hover:opacity-90 disabled:bg-gray-400 disabled:from-gray-400"
                    >
                        {isGenerating ? (
                            <>
                                <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                                Generating...
                            </>
                        ) : (
                            <>
                                <SparkleIcon className="w-5 h-5" />
                                Create New AI Astrologer
                            </>
                        )}
                    </button>
                </div>

                <div className="border-t border-gray-200"></div>

                <div>
                    <h3 className="font-bold text-lg text-celestial-navy mb-3">{editingId ? 'Edit Astrologer' : 'Add Manually'}</h3>
                    <form onSubmit={handleSubmit} className="space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <AdminInputField name="name" label="Full Name" value={formState.name} onChange={handleInputChange} />
                            <AdminInputField name="specialty" label="Specialty" value={formState.specialty} onChange={handleInputChange} />
                        </div>
                        <AdminInputField name="avatarUrl" label="Avatar URL" type="url" value={formState.avatarUrl} onChange={handleInputChange} />
                        <AdminInputField name="bio" label="Bio" as="textarea" value={formState.bio} onChange={handleInputChange} />
                        <AdminInputField name="systemInstruction" label="AI System Instruction" as="textarea" value={formState.systemInstruction} onChange={handleInputChange} />
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            <AdminInputField name="experience" label="Experience" value={formState.experience} onChange={handleInputChange} />
                            <AdminInputField name="languages" label="Languages (comma-sep)" value={formState.languages} onChange={handleInputChange} />
                            <AdminInputField name="rating" label="Rating" type="number" value={formState.rating} onChange={handleInputChange} />
                            <AdminInputField name="reviews" label="Reviews" type="number" value={formState.reviews} onChange={handleInputChange} />
                        </div>
                        <div className="flex gap-2 pt-2">
                            {editingId && (
                                <button type="button" onClick={handleCancelEdit} className="w-1/3 py-2 px-4 rounded-lg font-bold text-celestial-navy bg-gray-200 hover:bg-gray-300">
                                    Cancel
                                </button>
                            )}
                            <button type="submit" disabled={!isFormValid} className="w-full py-2 px-4 rounded-lg font-bold text-white bg-celestial-navy hover:opacity-90 disabled:bg-gray-400">
                                {editingId ? 'Update Astrologer' : 'Add Astrologer'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            
            <div className="p-4 bg-white rounded-xl shadow-soft lg:col-span-2">
                 <h3 className="font-bold text-lg text-celestial-navy mb-3">Existing Astrologers ({astrologers.length})</h3>
                 <div className="space-y-3 max-h-[75vh] overflow-y-auto pr-2">
                    {astrologers.map(astro => (
                        <div key={astro.id} className="flex items-center gap-4 p-2 bg-gray-50 rounded-lg">
                            <img src={astro.avatarUrl} alt={astro.name} className="w-12 h-12 rounded-full object-cover flex-shrink-0" />
                            <div className="flex-grow">
                                <p className="font-bold text-sm text-celestial-navy">{astro.name}</p>
                                <p className="text-xs text-gray-500">{astro.specialty}</p>
                            </div>
                            <button onClick={() => handleEditClick(astro)} className="p-2 text-gray-500 hover:text-celestial-navy">
                                <EditIcon className="w-5 h-5" />
                            </button>
                            <button onClick={() => handleDelete(astro.id)} className="p-2 text-gray-500 hover:text-red-600">
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                 </div>
            </div>
        </div>
    );
};

export default ManageAstrologers;
