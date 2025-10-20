import React, { useState } from 'react';
import { POOJAS } from '../../constants';
import type { Pooja } from '../../types';
import AdminInputField from './AdminInputField';
import EditIcon from '../icons/EditIcon';
import TrashIcon from '../icons/TrashIcon';

const emptyPoojaForm = { name: '', description: '', price: '', imageUrl: '' };

const ManagePoojas: React.FC = () => {
    const [poojas, setPoojas] = useState<Pooja[]>(POOJAS);
    const [poojaForm, setPoojaForm] = useState(emptyPoojaForm);
    const [editingPooja, setEditingPooja] = useState<Pooja | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setPoojaForm(prev => ({ ...prev, [name]: value }));
    };

    const handleEditClick = (pooja: Pooja) => {
        setEditingPooja(pooja);
        setPoojaForm({
            name: pooja.name,
            description: pooja.description,
            price: pooja.price.replace('₹', '').replace(',', ''),
            imageUrl: pooja.imageUrl,
        });
    };

    const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to delete this pooja?')) {
            setPoojas(poojas.filter(p => p.id !== id));
        }
    };

    const handleCancelEdit = () => {
        setEditingPooja(null);
        setPoojaForm(emptyPoojaForm);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (editingPooja) {
            setPoojas(poojas.map(p => 
                p.id === editingPooja.id 
                ? { ...editingPooja, ...poojaForm, price: `₹${poojaForm.price}` } 
                : p
            ));
        } else {
            const poojaToAdd: Pooja = {
                id: Date.now(),
                ...poojaForm,
                price: `₹${poojaForm.price}`,
                details: ['Newly Added Pooja Benefit'],
                whatsIncluded: ['Expert Pandits', 'All Materials'],
                highlights: ['Online Pooja', 'Personalized'],
            };
            setPoojas(prev => [poojaToAdd, ...prev]);
        }
        
        handleCancelEdit();
    };

    const isFormValid = poojaForm.name && poojaForm.price && poojaForm.imageUrl;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-4 bg-white rounded-xl shadow-soft lg:col-span-1">
                <h3 className="font-bold text-lg text-celestial-navy mb-3">{editingPooja ? 'Edit Pooja' : 'Add New Pooja'}</h3>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <AdminInputField name="name" label="Pooja Name" value={poojaForm.name} onChange={handleInputChange} placeholder="e.g., Vastu Shanti Pooja" />
                    <AdminInputField name="price" label="Price (₹)" type="number" value={poojaForm.price} onChange={handleInputChange} placeholder="e.g., 2499" />
                    <AdminInputField name="imageUrl" label="Image URL" type="url" value={poojaForm.imageUrl} onChange={handleInputChange} placeholder="https://example.com/image.jpg" />
                    <AdminInputField name="description" label="Short Description" as="textarea" value={poojaForm.description} onChange={handleInputChange} placeholder="A short description of the pooja" />
                     <div className="flex gap-2 pt-2">
                        {editingPooja && (
                             <button type="button" onClick={handleCancelEdit} className="w-1/3 py-2 px-4 rounded-lg font-bold text-celestial-navy bg-gray-200 hover:bg-gray-300">
                                Cancel
                            </button>
                        )}
                        <button type="submit" disabled={!isFormValid} className="w-full py-2 px-4 rounded-lg font-bold text-white bg-celestial-navy hover:opacity-90 disabled:bg-gray-400">
                            {editingPooja ? 'Update Pooja' : 'Add Pooja'}
                        </button>
                    </div>
                </form>
            </div>
            
            <div className="p-4 bg-white rounded-xl shadow-soft lg:col-span-2">
                 <h3 className="font-bold text-lg text-celestial-navy mb-3">Existing Poojas ({poojas.length})</h3>
                 <div className="space-y-3 max-h-[75vh] overflow-y-auto pr-2">
                    {poojas.map(pooja => (
                        <div key={pooja.id} className="flex items-center gap-4 p-2 bg-gray-50 rounded-lg">
                            <img src={pooja.imageUrl} alt={pooja.name} className="w-12 h-12 rounded-md object-cover flex-shrink-0" />
                            <div className="flex-grow">
                                <p className="font-bold text-sm text-celestial-navy">{pooja.name}</p>
                                <p className="text-xs text-gray-500">{pooja.description}</p>
                            </div>
                            <p className="font-bold text-celestial-navy flex-shrink-0">{pooja.price}</p>
                             <button onClick={() => handleEditClick(pooja)} className="p-2 text-gray-500 hover:text-celestial-navy">
                                <EditIcon className="w-5 h-5" />
                            </button>
                            <button onClick={() => handleDelete(pooja.id)} className="p-2 text-gray-500 hover:text-red-600">
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                 </div>
            </div>
        </div>
    );
};

export default ManagePoojas;
