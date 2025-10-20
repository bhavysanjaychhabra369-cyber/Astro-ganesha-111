import React, { useState } from 'react';
import { PRODUCTS } from '../../constants';
import type { Product } from '../../types';
import AdminInputField from './AdminInputField';
import EditIcon from '../icons/EditIcon';
import TrashIcon from '../icons/TrashIcon';

const emptyProductForm = { name: '', description: '', price: '', imageUrl: '' };

const ManageProducts: React.FC = () => {
    const [products, setProducts] = useState<Product[]>(PRODUCTS);
    const [productForm, setProductForm] = useState(emptyProductForm);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setProductForm(prev => ({ ...prev, [name]: value }));
    };

    const handleEditClick = (product: Product) => {
        setEditingProduct(product);
        setProductForm({
            name: product.name,
            description: product.description,
            price: product.price.replace('₹', '').replace(',', ''),
            imageUrl: product.imageUrl,
        });
    };

    const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            setProducts(products.filter(p => p.id !== id));
        }
    };

    const handleCancelEdit = () => {
        setEditingProduct(null);
        setProductForm(emptyProductForm);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (editingProduct) {
            // Update existing product
            setProducts(products.map(p => 
                p.id === editingProduct.id 
                ? { ...editingProduct, ...productForm, price: `₹${productForm.price}` } 
                : p
            ));
        } else {
            // Add new product
            const productToAdd: Product = {
                id: Date.now(),
                name: productForm.name,
                description: productForm.description,
                price: `₹${productForm.price}`,
                imageUrl: productForm.imageUrl,
                specifications: ['Newly Added'],
                howToUse: ['Use as intended'],
                highlights: ['Authentic', 'Energized'],
            };
            setProducts(prev => [productToAdd, ...prev]);
        }
        
        handleCancelEdit(); // Reset form
    };
    
    const isFormValid = productForm.name && productForm.price && productForm.imageUrl;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-4 bg-white rounded-xl shadow-soft lg:col-span-1">
                <h3 className="font-bold text-lg text-celestial-navy mb-3">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <AdminInputField name="name" label="Product Name" value={productForm.name} onChange={handleInputChange} placeholder="e.g., Natural Gomed Stone" />
                    <AdminInputField name="price" label="Price (₹)" type="number" value={productForm.price} onChange={handleInputChange} placeholder="e.g., 1499" />
                    <AdminInputField name="imageUrl" label="Image URL" type="url" value={productForm.imageUrl} onChange={handleInputChange} placeholder="https://example.com/image.jpg" />
                    <AdminInputField name="description" label="Short Description" as="textarea" value={productForm.description} onChange={handleInputChange} placeholder="A short, catchy description" />
                    <div className="flex gap-2 pt-2">
                        {editingProduct && (
                             <button type="button" onClick={handleCancelEdit} className="w-1/3 py-2 px-4 rounded-lg font-bold text-celestial-navy bg-gray-200 hover:bg-gray-300">
                                Cancel
                            </button>
                        )}
                        <button type="submit" disabled={!isFormValid} className="w-full py-2 px-4 rounded-lg font-bold text-white bg-celestial-navy hover:opacity-90 disabled:bg-gray-400">
                            {editingProduct ? 'Update Product' : 'Add Product'}
                        </button>
                    </div>
                </form>
            </div>
            
            <div className="p-4 bg-white rounded-xl shadow-soft lg:col-span-2">
                 <h3 className="font-bold text-lg text-celestial-navy mb-3">Existing Products ({products.length})</h3>
                 <div className="space-y-3 max-h-[75vh] overflow-y-auto pr-2">
                    {products.map(product => (
                        <div key={product.id} className="flex items-center gap-4 p-2 bg-gray-50 rounded-lg">
                            <img src={product.imageUrl} alt={product.name} className="w-12 h-12 rounded-md object-cover flex-shrink-0" />
                            <div className="flex-grow">
                                <p className="font-bold text-sm text-celestial-navy">{product.name}</p>
                                <p className="text-xs text-gray-500">{product.description}</p>
                            </div>
                            <p className="font-bold text-celestial-navy flex-shrink-0">{product.price}</p>
                            <button onClick={() => handleEditClick(product)} className="p-2 text-gray-500 hover:text-celestial-navy">
                                <EditIcon className="w-5 h-5" />
                            </button>
                            <button onClick={() => handleDelete(product.id)} className="p-2 text-gray-500 hover:text-red-600">
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                 </div>
            </div>
        </div>
    );
};

export default ManageProducts;
