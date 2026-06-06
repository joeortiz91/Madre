import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

export default function WhatsAppChat() {
    const [isOpen, setIsOpen] = useState(false);
    const phoneNumber = "573105079439";

    const handleOpenWhatsApp = () => {
        window.open(`https://api.whatsapp.com/send?phone=${phoneNumber}`, '_blank');
    };

    return (
        <div className="fixed bottom-20 md:bottom-16 right-4 md:right-6 z-50 flex flex-col items-end">
            {isOpen && (
                <div className="bg-white w-72 md:w-80 rounded-2xl shadow-2xl mb-4 overflow-hidden border border-gray-100 flex flex-col transform transition-all duration-300 origin-bottom-right">
                    <div className="bg-[#25D366] text-white p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-1">
                                <img src="/Logo_Madre.png" alt="Madre" className="w-full h-full object-contain" />
                            </div>
                            <div>
                                <h3 className="font-bold text-sm">MADRE BAKERY</h3>
                                <p className="text-xs text-green-100">En línea</p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-white hover:text-green-100 transition">
                            <X size={20} />
                        </button>
                    </div>
                    
                    <div className="p-4 bg-[#E5DDD5] h-40 flex flex-col justify-start pt-6">
                        <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm text-sm text-[#343E2C]/80 max-w-[85%] relative">
                            ¡Hola! 👋 <br/>¿En qué te podemos ayudar hoy? 🍰
                            <span className="absolute -left-2 top-0 w-0 h-0 border-t-8 border-t-white border-l-8 border-l-transparent"></span>
                        </div>
                    </div>
                    
                    <div className="p-4 bg-white border-t border-gray-100">
                        <button 
                            onClick={handleOpenWhatsApp}
                            className="w-full bg-[#25D366] hover:bg-[#1ebd5b] text-white font-medium py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
                        >
                            <Send size={18} />
                            Ir a WhatsApp
                        </button>
                    </div>
                </div>
            )}
            
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110 ${isOpen ? 'bg-stone-800 hover:bg-stone-700 text-white' : 'bg-[#25D366] hover:bg-[#1ebd5b] text-white'}`}
                aria-label="Chat en WhatsApp"
            >
                {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
            </button>
        </div>
    );
}
