import React, { useState } from 'react';
import { SPELLS } from '../../constants';
import type { Spell } from '../../types';
import AdminInputField from './AdminInputField';
import EditIcon from '../icons/EditIcon';
import TrashIcon from '../icons/TrashIcon';

const emptySpellForm = { name: '', description: '', price: '', imageUrl: '' };

const ManageSpells: React.FC = () => {
    const [spells, setSpells] = useState<Spell[]>(SPELLS);
    const [spellForm, setSpellForm] = useState(emptySpellForm);
    const [editingSpell, setEditingSpell] = useState<Spell | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setSpellForm(prev => ({ ...prev, [name]: value }));
    };

    const handleEditClick = (spell: Spell) => {
        setEditingSpell(spell);
        setSpellForm({
            name: spell.name,
            description: spell.description,
            price: spell.price.replace('₹', '').replace(',', ''),
            imageUrl: spell.imageUrl,
        });
    };

    const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to delete this spell?')) {
            setSpells(spells.filter(s => s.id !== id));
        }
    };

    const handleCancelEdit = () => {
        setEditingSpell(null);
        setSpellForm(emptySpellForm);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (editingSpell) {
            setSpells(spells.map(s => 
                s.id === editingSpell.id 
                ? { ...editingSpell, ...spellForm, price: `₹${spellForm.price}` } 
                : s
            ));
        } else {
            const spellToAdd: Spell = {
                id: Date.now(),
                ...spellForm,
                price: `₹${spellForm.price}`,
            };
            setSpells(prev => [spellToAdd, ...prev]);
        }
        
        handleCancelEdit();
    };
    
    const isFormValid = spellForm.name && spellForm.price && spellForm.imageUrl;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-4 bg-white rounded-xl shadow-soft lg:col-span-1">
                <h3 className="font-bold text-lg text-celestial-navy mb-3">{editingSpell ? 'Edit Spell' : 'Add New Spell'}</h3>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <AdminInputField name="name" label="Spell Name" value={spellForm.name} onChange={handleInputChange} placeholder="e.g., Financial Abundance Spell" />
                    <AdminInputField name="price" label="Price (₹)" type="number" value={spellForm.price} onChange={handleInputChange} placeholder="e.g., 5100" />
                    <AdminInputField name="imageUrl" label="Image URL" type="url" value={spellForm.imageUrl} onChange={handleInputChange} placeholder="https://example.com/spell.jpg" />
                    <AdminInputField name="description" label="Short Description" as="textarea" value={spellForm.description} onChange={handleInputChange} placeholder="A short description of the spell's purpose" />
                    <div className="flex gap-2 pt-2">
                        {editingSpell && (
                             <button type="button" onClick={handleCancelEdit} className="w-1/3 py-2 px-4 rounded-lg font-bold text-celestial-navy bg-gray-200 hover:bg-gray-300">
                                Cancel
                            </button>
                        )}
                        <button type="submit" disabled={!isFormValid} className="w-full py-2 px-4 rounded-lg font-bold text-white bg-celestial-navy hover:opacity-90 disabled:bg-gray-400">
                            {editingSpell ? 'Update Spell' : 'Add Spell'}
                        </button>
                    </div>
                </form>
            </div>
            
            <div className="p-4 bg-white rounded-xl shadow-soft lg:col-span-2">
                 <h3 className="font-bold text-lg text-celestial-navy mb-3">Existing Spells ({spells.length})</h3>
                 <div className="space-y-3 max-h-[75vh] overflow-y-auto pr-2">
                    {spells.map(spell => (
                        <div key={spell.id} className="flex items-center gap-4 p-2 bg-gray-50 rounded-lg">
                            <img src={spell.imageUrl} alt={spell.name} className="w-12 h-12 rounded-md object-cover flex-shrink-0" />
                            <div className="flex-grow">
                                <p className="font-bold text-sm text-celestial-navy">{spell.name}</p>
                                <p className="text-xs text-gray-500">{spell.description}</p>
                            </div>
                            <p className="font-bold text-celestial-navy flex-shrink-0">{spell.price}</p>
                            <button onClick={() => handleEditClick(spell)} className="p-2 text-gray-500 hover:text-celestial-navy">
                                <EditIcon className="w-5 h-5" />
                            </button>
                            <button onClick={() => handleDelete(spell.id)} className="p-2 text-gray-500 hover:text-red-600">
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                 </div>
            </div>
        </div>
    );
};

export default ManageSpells;
