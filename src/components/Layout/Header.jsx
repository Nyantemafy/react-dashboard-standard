import React from 'react';
import { Menu, Bell, User, Search } from 'lucide-react';

const Header = ({ onMenuClick, sidebarOpen }) => {
    return (
        <header className="bg-dark-200 border-b border-dark-300 px-6 py-4">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
            <button
                onClick={onMenuClick}
                className="p-2 hover:bg-dark-300 rounded-lg transition-colors"
            >
                <Menu size={20} />
            </button>
            
            <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                type="text"
                placeholder="Rechercher..."
                className="bg-dark-300 border border-dark-400 rounded-xl pl-10 pr-4 py-2 w-80 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
            </div>
            </div>

            <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-dark-300 rounded-lg transition-colors relative">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>
            
            <div className="flex items-center gap-3 p-2 hover:bg-dark-300 rounded-lg transition-colors cursor-pointer">
                <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-accent-400 rounded-full flex items-center justify-center">
                <User size={16} className="text-white" />
                </div>
                {sidebarOpen && (
                <div className="text-sm">
                    <p className="font-medium">John Doe</p>
                    <p className="text-gray-400 text-xs">Administrateur</p>
                </div>
                )}
            </div>
            </div>
        </div>
        </header>
    );
};

export default Header;