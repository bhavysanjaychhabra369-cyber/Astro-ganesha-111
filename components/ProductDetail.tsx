import React, { useState, useEffect, useMemo } from 'react';
import { GoogleGenAI } from '@google/genai';
import type { Product } from '../types';
import HowToUseIcon from './icons/HowToUseIcon';
import SpecificationIcon from './icons/SpecificationIcon';
import CartIcon from './icons/CartIcon';
import SparkleIcon from './icons/SparkleIcon';
import CheckIcon from './icons/CheckIcon';

interface ProductDetailProps {
    product: Product;
    onAddToCart: (product: Product) => void;
}

const DetailCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; className?: string; }> = ({ title, icon, children, className = '' }) => (
    <div className={`p-4 bg-white rounded-xl shadow-soft border border-gold-light/20 ${className}`}>
        <h3 className="font-bold text-lg text-celestial-navy mb-3 flex items-center">
            <span className="text-saffron mr-3">{icon}</span>
            {title}
        </h3>
        {children}
    </div>
);

const InfoLoader: React.FC = () => (
    <div className="space-y-2">
        <div className="h-3 bg-gray-200 rounded-full animate-pulse w-5/6"></div>
        <div className="h-3 bg-gray-200 rounded-full animate-pulse w-full"></div>
        <div className="h-3 bg-gray-200 rounded-full animate-pulse w-4/5"></div>
    </div>
);

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onAddToCart }) => {
    const [significanceInfo, setSignificanceInfo] = useState<string | null>(null);
    const [isGeneratingInfo, setIsGeneratingInfo] = useState(true);

    const ai = useMemo(() => new GoogleGenAI({ apiKey: process.env.API_KEY as string }), []);

    useEffect(() => {
        const fetchSignificanceInfo = async () => {
            if (!product) return;
            setIsGeneratingInfo(true);
            try {
                const prompt = `In a single, insightful paragraph, describe the astrological significance and energization process for a "${product.name}". Explain its spiritual benefits and how it is prepared to be effective. The tone should be mystical and authentic. Do not use markdown.`;
                
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: prompt,
                });
                
                setSignificanceInfo(response.text);
            } catch (error) {
                console.error("Error generating significance info:", error);
                setSignificanceInfo("This sacred item is carefully sourced and energized by our experts through ancient rituals to ensure it carries the purest vibrations for your benefit.");
            } finally {
                setIsGeneratingInfo(false);
            }
        };

        fetchSignificanceInfo();
    }, [product, ai]);


    return (
        <div className="animate-[fade-in_0.5s_ease-in-out] relative">
            <style>{`@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }`}</style>
            
            <img src={product.imageUrl} alt={product.name} className="w-full aspect-square object-cover" />
            
            <div className="p-4 space-y-4 pb-28"> {/* Padding bottom to clear the fixed button */}
                <div className="p-4 bg-white rounded-xl shadow-soft -mt-24 relative z-10">
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="text-2xl font-bold text-celestial-navy">{product.name}</h2>
                            <p className="text-gray-500">{product.description}</p>
                        </div>
                        <span className="text-xl font-bold text-celestial-navy bg-gold-light px-3 py-1 rounded-lg shadow-sm whitespace-nowrap">{product.price}</span>
                    </div>
                </div>

                <div className="p-4 bg-white rounded-xl shadow-soft border border-gold-light/20 flex justify-around text-center">
                    {product.highlights.map((highlight, index) => (
                        <div key={index} className="flex flex-col items-center text-xs font-semibold text-celestial-navy w-1/3 px-1">
                           <CheckIcon className="w-6 h-6 text-green-500 mb-1" />
                           <span>{highlight}</span>
                        </div>
                    ))}
                </div>

                <DetailCard 
                    title="Significance & Energization" 
                    icon={<SparkleIcon className="w-6 h-6" />}
                    className="bg-gradient-to-br from-white to-gold-light/20"
                >
                    {isGeneratingInfo ? (
                        <InfoLoader />
                    ) : (
                        <p className="text-sm text-gray-600 leading-relaxed">{significanceInfo}</p>
                    )}
                 </DetailCard>

                 <DetailCard title="How to Use" icon={<HowToUseIcon className="w-6 h-6" />}>
                     <ul className="space-y-2 text-sm text-gray-600">
                         {product.howToUse.map((item, index) => (
                             <li key={index} className="flex items-start">
                                <CheckIcon className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                                <span>{item}</span>
                            </li>
                         ))}
                     </ul>
                </DetailCard>

                <DetailCard title="Product Specifications" icon={<SpecificationIcon className="w-6 h-6" />}>
                     <ul className="space-y-2 text-sm text-gray-600">
                         {product.specifications.map((spec, index) => (
                             <li key={index} className="flex items-center">
                                <svg className="w-3 h-3 text-saffron mr-2.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><circle cx="10" cy="10" r="10"/></svg>
                                <span>{spec}</span>
                            </li>
                         ))}
                     </ul>
                </DetailCard>
            </div>

            <div className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto p-4 bg-cosmic-latte/80 backdrop-blur-lg border-t border-gray-200/80 shadow-t-soft z-20">
                <button
                    onClick={() => onAddToCart(product)}
                    className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy transition-all duration-300 transform active:scale-95"
                >
                    <CartIcon className="w-6 h-6 mr-2"/>
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductDetail;