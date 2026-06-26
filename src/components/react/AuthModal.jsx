import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useAuthStore } from '../../store/authStore';
import { X } from 'lucide-react';

export default function AuthModal({ isOpen, onClose }) {
    const login = useAuthStore((state) => state.login);
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    if (!isOpen || !mounted) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock Auth
        login({ name: name || email.split('@')[0], email });
        onClose();
    };

    const modalContent = (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
            
            <div className="relative bg-white rounded-lg shadow-xl w-full max-w-md p-8">
                <button onClick={onClose} className="absolute right-4 top-4 text-stone-400 hover:text-[#31470b]">
                    <X size={20} />
                </button>
                
                <h2 className="text-2xl font-semibold text-center text-[#31470b] mb-6 font-serif">
                    {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <div>
                            <label className="block text-sm font-medium text-[#31470b]/80 mb-1">Nombre Completo</label>
                            <input 
                                type="text"
                                className="w-full px-4 py-2 border border-gray-200 rounded focus:outline-none focus:border-[#F1849A] focus:ring-1 focus:ring-[#F1849A] transition"
                                value={name} onChange={(e) => setName(e.target.value)}
                                required={!isLogin}
                            />
                        </div>
                    )}
                    <div>
                        <label className="block text-sm font-medium text-[#31470b]/80 mb-1">Correo Electrónico</label>
                        <input 
                            type="email"
                            className="w-full px-4 py-2 border border-gray-200 rounded focus:outline-none focus:border-[#F1849A] focus:ring-1 focus:ring-[#F1849A] transition"
                            value={email} onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-[#31470b]/80 mb-1">Contraseña</label>
                        <input 
                            type="password"
                            className="w-full px-4 py-2 border border-gray-200 rounded focus:outline-none focus:border-[#F1849A] focus:ring-1 focus:ring-[#F1849A] transition"
                            required
                        />
                    </div>
                    
                    <button type="submit" className="w-full bg-stone-900 text-white font-medium py-3 rounded hover:bg-[#F1849A] transition mt-2">
                        {isLogin ? 'Ingresar' : 'Registrarse'}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-[#31470b]/60">
                    {isLogin ? '¿No tienes cuenta? ' : '¿Ya tienes cuenta? '}
                    <button 
                        type="button"
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-[#F1849A] font-medium hover:underline"
                    >
                        {isLogin ? 'Regístrate aquí' : 'Inicia Sesión'}
                    </button>
                </div>
            </div>
        </div>
    );

    return createPortal(modalContent, document.body);
}
