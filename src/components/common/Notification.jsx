import React, { useEffect } from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

const Notification = ({ message, type = 'success', onClose, duration = 3000 }) => {
    useEffect(() => {
        if (duration > 0) {
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
        }
    }, [duration, onClose]);

    const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
    const Icon = type === 'success' ? CheckCircle : XCircle;

    return (
        <div className="fixed top-4 right-4 z-50 animate-fade-in">
        <div className={`${bgColor} text-white p-4 rounded-xl shadow-2xl flex items-center gap-3 min-w-80`}>
            <Icon size={20} />
            <div className="flex-1">
            <p className="font-medium">{message}</p>
            </div>
            <button
            onClick={onClose}
            className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
            >
            <X size={16} />
            </button>
        </div>
        </div>
    );
};

export default Notification;