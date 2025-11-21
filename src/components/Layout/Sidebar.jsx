import React from 'react';
import { 
    LayoutDashboard, 
    FolderKanban, 
    BarChart3, 
    Download,
    Settings 
} from 'lucide-react';

const Sidebar = ({ activePage, setActivePage, isOpen }) => {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'projects', label: 'Projets', icon: FolderKanban },
        { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    ];

    return (
        <div className={`
        bg-dark-200 border-r border-dark-300 transition-all duration-300
        ${isOpen ? 'w-64' : 'w-20'}
        `}>
        {/* Logo */}
        <div className="p-6 border-b border-dark-300">
            <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-accent-400 rounded-lg flex items-center justify-center">
                <BarChart3 size={20} className="text-white" />
            </div>
            {isOpen && (
                <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary-500 to-accent-400 bg-clip-text text-transparent">
                    ProManager
                </h1>
                <p className="text-xs text-gray-400">Standard</p>
                </div>
            )}
            </div>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-2">
            {menuItems.map((item) => {
            const Icon = item.icon;
            return (
                <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={`
                    w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200
                    ${activePage === item.id 
                    ? 'bg-primary-500 text-white shadow-lg' 
                    : 'text-gray-400 hover:bg-dark-300 hover:text-white'
                    }
                `}
                >
                <Icon size={20} />
                {isOpen && <span className="font-medium">{item.label}</span>}
                </button>
            );
            })}
        </nav>

        </div>
    );
};

export default Sidebar;