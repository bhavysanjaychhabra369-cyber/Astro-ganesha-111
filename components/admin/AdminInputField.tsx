import React from 'react';

interface AdminInputFieldProps {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    placeholder?: string;
    type?: 'text' | 'number' | 'url';
    as?: 'input' | 'textarea';
    required?: boolean;
}

const AdminInputField: React.FC<AdminInputFieldProps> = ({
    label,
    name,
    value,
    onChange,
    placeholder = '',
    type = 'text',
    as = 'input',
    required = true,
}) => {
    const commonProps = {
        id: name,
        name,
        value,
        onChange,
        placeholder,
        required,
        className: "mt-1 block w-full px-3 py-2 bg-cosmic-latte border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-saffron focus:border-saffron sm:text-sm text-celestial-navy",
    };

    return (
        <div>
            <label htmlFor={name} className="block text-sm font-bold text-celestial-navy">{label}</label>
            {as === 'textarea' ? (
                <textarea {...commonProps} rows={3} />
            ) : (
                <input type={type} {...commonProps} />
            )}
        </div>
    );
};

export default AdminInputField;
