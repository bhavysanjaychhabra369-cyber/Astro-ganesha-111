import React from 'react';
import { PRODUCTS } from '../constants';
import type { Product } from '../types';
import ShopIcon from './icons/ShopIcon';

interface AstroShopProps {
    onSelectProduct: (product: Product) => void;
}

const AstroShop: React.FC<AstroShopProps> = ({ onSelectProduct }) => {
    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out]">
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            {/* Promotional Banner */}
            <div className="mb-8 p-5 bg-gradient-to-br from-celestial-navy to-indigo-800 rounded-2xl shadow-xl text-white flex items-center justify-between">
                <div>
                    <p className="font-bold text-sm text-gold-light uppercase tracking-wider">AUTHENTIC & ENERGIZED</p>
                    <h2 className="text-2xl font-bold mt-1">Astro Shop</h2>
                    <p className="text-sm text-white/80 mt-2 max-w-xs">Handpicked items to amplify your spiritual energy and well-being.</p>
                </div>
                <ShopIcon className="w-16 h-16 text-gold-dark opacity-20" />
            </div>

            <div className="grid grid-cols-2 gap-5">
                {PRODUCTS.map((product, index) => (
                    <div 
                        key={product.id} 
                        onClick={() => onSelectProduct(product)}
                        className="bg-white rounded-xl shadow-soft overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
                        style={{ animation: `fade-in 0.5s ease-in-out ${index * 100}ms forwards`, opacity: 0 }}
                    >
                        <div className="overflow-hidden aspect-[4/3]">
                             <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="p-3 flex flex-col flex-grow">
                            <h3 className="text-md font-bold text-celestial-navy flex-grow h-12 flex items-center">{product.name}</h3>
                            <div className="flex justify-between items-center mt-2">
                                <span className="text-lg font-bold text-celestial-navy">{product.price}</span>
                                <button className="bg-celestial-navy text-white font-bold py-1.5 px-3 rounded-lg text-xs hover:opacity-90 transition-opacity">
                                    Details
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AstroShop;