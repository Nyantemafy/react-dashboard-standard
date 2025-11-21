import React, { useState, useEffect } from 'react';
import { X, Save, Calendar, Euro, Users } from 'lucide-react';

const ProjectForm = ({ project, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        client: '',
        status: 'planned',
        priority: 'medium',
        budget: '',
        spent: '',
        progress: '',
        startDate: '',
        endDate: '',
        description: '',
        team: []
    });

    const [teamMember, setTeamMember] = useState('');

    useEffect(() => {
        if (project) {
        setFormData({
            name: project.name || '',
            client: project.client || '',
            status: project.status || 'planned',
            priority: project.priority || 'medium',
            budget: project.budget || '',
            spent: project.spent || '',
            progress: project.progress || '',
            startDate: project.startDate || '',
            endDate: project.endDate || '',
            description: project.description || '',
            team: project.team || []
        });
        }
    }, [project]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const submitData = {
        ...formData,
        id: project?.id,
        budget: parseFloat(formData.budget) || 0,
        spent: parseFloat(formData.spent) || 0,
        progress: parseInt(formData.progress) || 0
        };
        onSubmit(submitData);
    };

    const handleAddTeamMember = () => {
        if (teamMember.trim() && !formData.team.includes(teamMember.trim())) {
        setFormData(prev => ({
            ...prev,
            team: [...prev.team, teamMember.trim()]
        }));
        setTeamMember('');
        }
    };

    const handleRemoveTeamMember = (member) => {
        setFormData(prev => ({
        ...prev,
        team: prev.team.filter(m => m !== member)
        }));
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-dark-200 rounded-2xl border border-dark-300 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            {/* En-tête */}
            <div className="flex justify-between items-center p-6 border-b border-dark-300">
            <h2 className="text-2xl font-bold">
                {project ? 'Modifier le Projet' : 'Nouveau Projet'}
            </h2>
            <button
                onClick={onCancel}
                className="p-2 hover:bg-dark-300 rounded-lg transition-colors"
            >
                <X size={24} />
            </button>
            </div>

            {/* Formulaire */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Nom du projet */}
                <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Nom du projet *
                </label>
                <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-dark-300 border border-dark-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Ex: Site E-commerce"
                />
                </div>

                {/* Client */}
                <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Client *
                </label>
                <input
                    type="text"
                    required
                    value={formData.client}
                    onChange={(e) => setFormData(prev => ({ ...prev, client: e.target.value }))}
                    className="w-full bg-dark-300 border border-dark-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Ex: Entreprise XYZ"
                />
                </div>

                {/* Statut */}
                <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Statut
                </label>
                <select
                    value={formData.status}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full bg-dark-300 border border-dark-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                    <option value="planned">Planifié</option>
                    <option value="active">En cours</option>
                    <option value="completed">Terminé</option>
                    <option value="on-hold">En attente</option>
                </select>
                </div>

                {/* Priorité */}
                <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Priorité
                </label>
                <select
                    value={formData.priority}
                    onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value }))}
                    className="w-full bg-dark-300 border border-dark-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                    <option value="low">Basse</option>
                    <option value="medium">Moyenne</option>
                    <option value="high">Élevée</option>
                </select>
                </div>

                {/* Budget */}
                <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Budget (€)
                </label>
                <div className="relative">
                    <Euro className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                    type="number"
                    value={formData.budget}
                    onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
                    className="w-full bg-dark-300 border border-dark-400 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="0.00"
                    />
                </div>
                </div>

                {/* Dépensé */}
                <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Dépensé (€)
                </label>
                <div className="relative">
                    <Euro className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                    type="number"
                    value={formData.spent}
                    onChange={(e) => setFormData(prev => ({ ...prev, spent: e.target.value }))}
                    className="w-full bg-dark-300 border border-dark-400 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="0.00"
                    />
                </div>
                </div>

                {/* Progression */}
                <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Progression (%)
                </label>
                <input
                    type="number"
                    min="0"
                    max="100"
                    value={formData.progress}
                    onChange={(e) => setFormData(prev => ({ ...prev, progress: e.target.value }))}
                    className="w-full bg-dark-300 border border-dark-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="0-100"
                />
                </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Date de début
                </label>
                <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                    className="w-full bg-dark-300 border border-dark-400 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                </div>
                </div>

                <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Date de fin
                </label>
                <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                    className="w-full bg-dark-300 border border-dark-400 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                </div>
                </div>
            </div>

            {/* Équipe */}
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                Équipe
                </label>
                <div className="flex gap-2 mb-3">
                <input
                    type="text"
                    value={teamMember}
                    onChange={(e) => setTeamMember(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTeamMember())}
                    className="flex-1 bg-dark-300 border border-dark-400 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Ajouter un membre d'équipe"
                />
                <button
                    type="button"
                    onClick={handleAddTeamMember}
                    className="px-4 py-2 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors"
                >
                    <Users size={20} />
                </button>
                </div>
                
                {/* Liste des membres */}
                <div className="flex flex-wrap gap-2">
                {formData.team.map((member, index) => (
                    <span
                    key={index}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-primary-500 text-white rounded-full text-sm"
                    >
                    {member}
                    <button
                        type="button"
                        onClick={() => handleRemoveTeamMember(member)}
                        className="hover:text-red-300"
                    >
                        <X size={14} />
                    </button>
                    </span>
                ))}
                </div>
            </div>

            {/* Description */}
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                Description
                </label>
                <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows="4"
                className="w-full bg-dark-300 border border-dark-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Description du projet..."
                />
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-4 pt-6 border-t border-dark-300">
                <button
                type="button"
                onClick={onCancel}
                className="px-6 py-3 bg-dark-300 text-gray-300 rounded-xl font-semibold hover:bg-dark-400 transition-colors"
                >
                Annuler
                </button>
                <button
                type="submit"
                className="flex items-center gap-2 px-6 py-3 bg-accent-500 text-white rounded-xl font-semibold hover:bg-accent-600 transition-colors"
                >
                <Save size={20} />
                {project ? 'Mettre à jour' : 'Créer le projet'}
                </button>
            </div>
            </form>
        </div>
        </div>
    );
};

export default ProjectForm;