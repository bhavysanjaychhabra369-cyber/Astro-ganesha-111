import React, { useState } from 'react';
import { BHAJANS } from '../../constants';
import type { Bhajan } from '../../types';
import AdminInputField from './AdminInputField';
import EditIcon from '../icons/EditIcon';
import TrashIcon from '../icons/TrashIcon';

const emptyBhajanForm = { title: '', artist: '', imageUrl: '', audioUrl: '' };

const ManageBhajans: React.FC = () => {
    const [bhajans, setBhajans] = useState<Bhajan[]>(BHAJANS);
    const [bhajanForm, setBhajanForm] = useState(emptyBhajanForm);
    const [editingBhajan, setEditingBhajan] = useState<Bhajan | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setBhajanForm(prev => ({ ...prev, [name]: value }));
    };

    const handleEditClick = (bhajan: Bhajan) => {
        setEditingBhajan(bhajan);
        setBhajanForm({
            title: bhajan.title,
            artist: bhajan.artist,
            imageUrl: bhajan.imageUrl,
            audioUrl: bhajan.audioUrl,
        });
    };

    const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to delete this bhajan?')) {
            setBhajans(bhajans.filter(b => b.id !== id));
        }
    };

    const handleCancelEdit = () => {
        setEditingBhajan(null);
        setBhajanForm(emptyBhajanForm);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (editingBhajan) {
            setBhajans(bhajans.map(b => 
                b.id === editingBhajan.id ? { ...editingBhajan, ...bhajanForm } : b
            ));
        } else {
            const bhajanToAdd: Bhajan = {
                id: Date.now(),
                ...bhajanForm,
            };
            setBhajans(prev => [bhajanToAdd, ...prev]);
        }
        
        handleCancelEdit();
    };
    
    const isFormValid = bhajanForm.title && bhajanForm.artist && bhajanForm.imageUrl && bhajanForm.audioUrl;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-4 bg-white rounded-xl shadow-soft lg:col-span-1">
                <h3 className="font-bold text-lg text-celestial-navy mb-3">{editingBhajan ? 'Edit Bhajan' : 'Add New Bhajan'}</h3>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <AdminInputField name="title" label="Bhajan Title" value={bhajanForm.title} onChange={handleInputChange} placeholder="e.g., Om Jai Jagdish Hare" />
                    <AdminInputField name="artist" label="Artist Name" value={bhajanForm.artist} onChange={handleInputChange} placeholder="e.g., Lata Mangeshkar" />
                    <AdminInputField name="imageUrl" label="Image URL" type="url" value={bhajanForm.imageUrl} onChange={handleInputChange} placeholder="https://example.com/cover.jpg" />
                    <AdminInputField name="audioUrl" label="Audio URL" type="url" value={bhajanForm.audioUrl} onChange={handleInputChange} placeholder="https://example.com/audio.mp3" />
                    <div className="flex gap-2 pt-2">
                        {editingBhajan && (
                             <button type="button" onClick={handleCancelEdit} className="w-1/3 py-2 px-4 rounded-lg font-bold text-celestial-navy bg-gray-200 hover:bg-gray-300">
                                Cancel
                            </button>
                        )}
                        <button type="submit" disabled={!isFormValid} className="w-full py-2 px-4 rounded-lg font-bold text-white bg-celestial-navy hover:opacity-90 disabled:bg-gray-400">
                             {editingBhajan ? 'Update Bhajan' : 'Add Bhajan'}
                        </button>
                    </div>
                </form>
            </div>
            
            <div className="p-4 bg-white rounded-xl shadow-soft lg:col-span-2">
                 <h3 className="font-bold text-lg text-celestial-navy mb-3">Existing Bhajans ({bhajans.length})</h3>
                 <div className="space-y-3 max-h-[75vh] overflow-y-auto pr-2">
                    {bhajans.map(bhajan => (
                        <div key={bhajan.id} className="flex items-center gap-4 p-2 bg-gray-50 rounded-lg">
                            <img src={bhajan.imageUrl} alt={bhajan.title} className="w-12 h-12 rounded-md object-cover flex-shrink-0" />
                            <div className="flex-grow">
                                <p className="font-bold text-sm text-celestial-navy">{bhajan.title}</p>
                                <p className="text-xs text-gray-500">{bhajan.artist}</p>
                            </div>
                            <button onClick={() => handleEditClick(bhajan)} className="p-2 text-gray-500 hover:text-celestial-navy">
                                <EditIcon className="w-5 h-5" />
                            </button>
                             <button onClick={() => handleDelete(bhajan.id)} className="p-2 text-gray-500 hover:text-red-600">
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                 </div>
            </div>
        </div>
    );
};

export default ManageBhajans;
