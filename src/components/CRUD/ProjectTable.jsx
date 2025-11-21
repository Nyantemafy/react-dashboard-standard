import React from 'react';
import { Edit, Trash2, MoreVertical, Calendar, Users } from 'lucide-react';

const ProjectTable = ({ projects, onEdit, onDelete }) => {
    const getStatusColor = (status) => {
        const colors = {
        planned: 'bg-blue-500',
        active: 'bg-green-500',
        completed: 'bg-purple-500',
        'on-hold': 'bg-orange-500'
        };
        return colors[status] || 'bg-gray-500';
    };

    const getPriorityColor = (priority) => {
        const colors = {
        high: 'bg-red-500',
        medium: 'bg-yellow-500',
        low: 'bg-green-500'
        };
        return colors[priority] || 'bg-gray-500';
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
        }).format(amount);
    };

    return (
        <div className="bg-dark-200 rounded-2xl border border-dark-300 overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full">
            <thead>
                <tr className="border-b border-dark-300">
                <th className="text-left p-6 font-semibold text-gray-400">Projet</th>
                <th className="text-left p-6 font-semibold text-gray-400">Client</th>
                <th className="text-left p-6 font-semibold text-gray-400">Statut</th>
                <th className="text-left p-6 font-semibold text-gray-400">Priorité</th>
                <th className="text-left p-6 font-semibold text-gray-400">Budget</th>
                <th className="text-left p-6 font-semibold text-gray-400">Progression</th>
                <th className="text-left p-6 font-semibold text-gray-400">Équipe</th>
                <th className="text-left p-6 font-semibold text-gray-400">Actions</th>
                </tr>
            </thead>
            <tbody>
                {projects.map((project) => (
                <tr key={project.id} className="border-b border-dark-300 hover:bg-dark-300 transition-colors">
                    {/* Nom du projet */}
                    <td className="p-6">
                    <div>
                        <p className="font-semibold">{project.name}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-400 mt-1">
                        <Calendar size={14} />
                        <span>
                            {new Date(project.startDate).toLocaleDateString()} - {new Date(project.endDate).toLocaleDateString()}
                        </span>
                        </div>
                    </div>
                    </td>

                    {/* Client */}
                    <td className="p-6">
                    <span className="font-medium">{project.client}</span>
                    </td>

                    {/* Statut */}
                    <td className="p-6">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)} text-white`}>
                        {project.status === 'planned' && 'Planifié'}
                        {project.status === 'active' && 'En cours'}
                        {project.status === 'completed' && 'Terminé'}
                        {project.status === 'on-hold' && 'En attente'}
                    </span>
                    </td>

                    {/* Priorité */}
                    <td className="p-6">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(project.priority)} text-white`}>
                        {project.priority === 'high' && 'Élevée'}
                        {project.priority === 'medium' && 'Moyenne'}
                        {project.priority === 'low' && 'Basse'}
                    </span>
                    </td>

                    {/* Budget */}
                    <td className="p-6">
                    <div>
                        <p className="font-semibold">{formatCurrency(project.budget)}</p>
                        <p className="text-sm text-gray-400">
                        Dépensé: {formatCurrency(project.spent)}
                        </p>
                    </div>
                    </td>

                    {/* Progression */}
                    <td className="p-6">
                    <div className="w-32">
                        <div className="flex justify-between text-sm mb-1">
                        <span>{project.progress}%</span>
                        <span className="text-gray-400">100%</span>
                        </div>
                        <div className="w-full bg-dark-400 rounded-full h-2">
                        <div 
                            className="bg-gradient-to-r from-primary-500 to-accent-400 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${project.progress}%` }}
                        ></div>
                        </div>
                    </div>
                    </td>

                    {/* Équipe */}
                    <td className="p-6">
                    <div className="flex items-center gap-2">
                        <Users size={16} className="text-gray-400" />
                        <span className="text-sm">{project.team.length} membres</span>
                    </div>
                    </td>

                    {/* Actions */}
                    <td className="p-6">
                    <div className="flex items-center gap-2">
                        <button
                        onClick={() => onEdit(project)}
                        className="p-2 hover:bg-dark-400 rounded-lg transition-colors text-blue-400 hover:text-blue-300"
                        title="Modifier"
                        >
                        <Edit size={16} />
                        </button>
                        <button
                        onClick={() => onDelete(project.id)}
                        className="p-2 hover:bg-dark-400 rounded-lg transition-colors text-red-400 hover:text-red-300"
                        title="Supprimer"
                        >
                        <Trash2 size={16} />
                        </button>
                    </div>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>

            {projects.length === 0 && (
            <div className="text-center py-12">
                <p className="text-gray-400 text-lg">Aucun projet trouvé</p>
                <p className="text-gray-500 text-sm mt-2">
                {searchTerm ? 'Essayez de modifier vos critères de recherche' : 'Commencez par créer votre premier projet'}
                </p>
            </div>
            )}
        </div>
        </div>
    );
};

export default ProjectTable;