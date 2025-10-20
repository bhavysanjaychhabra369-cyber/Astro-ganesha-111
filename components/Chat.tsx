
import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Consultant, ChatMessage } from '../types';
import { GoogleGenAI } from "@google/genai";
// FIX: Renamed the imported `Chat` type to `GeminiChat` to avoid a naming conflict with the `Chat` component.
import type { Chat as GeminiChat } from "@google/genai";

interface ChatProps {
    consultant: Consultant;
    onBack: () => void;
}

const Chat: React.FC<ChatProps> = ({ consultant }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    // FIX: Updated the ref's type to use the aliased `GeminiChat` type.
    const chatRef = useRef<GeminiChat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const initChat = async () => {
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
                const newChat = ai.chats.create({
                    model: 'gemini-2.5-flash',
                    config: {
                        systemInstruction: consultant.systemInstruction,
                    },
                });
                chatRef.current = newChat;

                // Initial greeting from the astrologer
                setIsLoading(true);
                const response = await newChat.sendMessage({ message: "Please introduce yourself briefly." });
                setMessages([{ role: 'model', text: response.text }]);
                setIsLoading(false);
            } catch (error) {
                console.error("Failed to initialize chat:", error);
                setMessages([{ role: 'model', text: 'Sorry, I am unable to connect right now. Please try again later.' }]);
                setIsLoading(false);
            }
        };

        initChat();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [consultant]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = useCallback(async () => {
        if (input.trim() === '' || isLoading || !chatRef.current) return;

        const userMessage: ChatMessage = { role: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await chatRef.current.sendMessage({ message: input });
            const modelMessage: ChatMessage = { role: 'model', text: response.text };
            setMessages(prev => [...prev, modelMessage]);
        } catch (error) {
            console.error("Error sending message:", error);
            const errorMessage: ChatMessage = { role: 'model', text: 'An error occurred. Please try again.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }, [input, isLoading]);

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="flex flex-col h-full bg-cosmic-latte">
            <div className="flex-grow p-4 space-y-4 overflow-y-auto">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === 'model' && <img src={consultant.avatarUrl} alt="avatar" className="w-8 h-8 rounded-full border border-saffron" />}
                        <div className={`max-w-xs md:max-w-md p-3 rounded-2xl ${msg.role === 'user' ? 'bg-celestial-navy text-white rounded-br-none' : 'bg-white text-celestial-navy rounded-bl-none border border-gray-200'}`}>
                            <p className="text-sm leading-relaxed">{msg.text}</p>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex items-end gap-2 justify-start">
                        <img src={consultant.avatarUrl} alt="avatar" className="w-8 h-8 rounded-full" />
                        <div className="max-w-xs md:max-w-md p-3 rounded-2xl bg-white text-celestial-navy rounded-bl-none border border-gray-200">
                            <div className="flex items-center space-x-1">
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-3 bg-cosmic-latte/90 backdrop-blur-sm flex-shrink-0 border-t border-gray-200/80">
                <div className="flex items-center bg-white rounded-full p-2 shadow-soft">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask a question..."
                        className="flex-grow bg-transparent text-celestial-navy placeholder-gray-400 focus:outline-none px-3"
                        disabled={isLoading}
                    />
                    <button onClick={handleSend} disabled={isLoading || input.trim() === ''} className="bg-celestial-navy text-white rounded-full p-2 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Chat;
