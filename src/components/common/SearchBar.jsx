import React, { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';

const SearchBar = ({ onSearch, onFilter, placeholder = "Rechercher..." }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({
        status: '',
        priority: '',
        minBudget: '',
        maxBudget: '',
        dateRange: ''
    });

    const handleSearch = (value) => {
        setSearchTerm(value);
        onSearch(value);
    };

    const handleFilterChange = (key, value) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);
        onFilter(newFilters);
    };

    const clearFilters = () => {
        const clearedFilters = {
        status: '',
        priority: '',
        minBudget: '',
        maxBudget: '',
        dateRange: ''
        };
        setFilters(clearedFilters);
        onFilter(clearedFilters);
    };

    const hasActiveFilters = Object.values(filters).some(value => value !== '');

    return (
        <div className="space-y-4">
        <div className="flex gap-4 items-center">
            <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
                type="text"
                placeholder={placeholder}
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full bg-dark-300 border border-dark-400 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            </div>
            
            <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold transition-all ${
                hasActiveFilters 
                ? 'bg-primary-500 text-white' 
                : 'bg-dark-300 text-gray-400 hover:bg-dark-400'
            }`}
            >
            <Filter size={20} />
            Filtres
            {hasActiveFilters && (
                <span className="w-2 h-2 bg-accent-400 rounded-full"></span>
            )}
            </button>
        </div>

        {/* Panneau de filtres avancés */}
        {showFilters && (
            <div className="bg-dark-300 border border-dark-400 rounded-xl p-4 animate-fade-in">
            <div className="flex justify-between items-center mb-4">
                <h4 className="font-semibold text-white">Filtres avancés</h4>
                <div className="flex gap-2">
                {hasActiveFilters && (
                    <button
                    onClick={clearFilters}
                    className="flex items-center gap-1 px-3 py-1 text-xs text-gray-400 hover:text-white transition-colors"
                    >
                    <X size={14} />
                    Effacer tout
                    </button>
                )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Filtre Statut */}
                <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Statut
                </label>
                <select
                    value={filters.status}
                    onChange={(e) => handleFilterChange('status', e.target.value)}
                    className="w-full bg-dark-400 border border-dark-500 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500"
                >
                    <option value="">Tous les statuts</option>
                    <option value="planned">Planifié</option>
                    <option value="active">En cours</option>
                    <option value="completed">Terminé</option>
                    <option value="on-hold">En attente</option>
                </select>
                </div>

                {/* Filtre Priorité */}
                <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Priorité
                </label>
                <select
                    value={filters.priority}
                    onChange={(e) => handleFilterChange('priority', e.target.value)}
                    className="w-full bg-dark-400 border border-dark-500 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500"
                >
                    <option value="">Toutes les priorités</option>
                    <option value="high">Élevée</option>
                    <option value="medium">Moyenne</option>
                    <option value="low">Basse</option>
                </select>
                </div>

                {/* Filtre Budget Min */}
                <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Budget Min (€)
                </label>
                <input
                    type="number"
                    value={filters.minBudget}
                    onChange={(e) => handleFilterChange('minBudget', e.target.value)}
                    placeholder="0"
                    className="w-full bg-dark-400 border border-dark-500 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500"
                />
                </div>

                {/* Filtre Budget Max */}
                <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Budget Max (€)
                </label>
                <input
                    type="number"
                    value={filters.maxBudget}
                    onChange={(e) => handleFilterChange('maxBudget', e.target.value)}
                    placeholder="100000"
                    className="w-full bg-dark-400 border border-dark-500 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500"
                />
                </div>
            </div>
            </div>
        )}
        </div>
    );
};

export default SearchBar;