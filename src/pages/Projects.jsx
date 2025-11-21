import React, { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Edit, Trash2, Eye } from 'lucide-react';
import ProjectTable from '../components/CRUD/ProjectTable';
import ProjectForm from '../components/CRUD/ProjectForm';
import UploadZone from '../components/CRUD/UploadZone';
import ExportButton from '../components/CRUD/ExportButton';

const Projects = () => {
    const [projects, setProjects] = useState([
        {
            id: 1,
            name: "Site E-commerce",
            client: "FashionCo",
            status: "active",
            priority: "high",
            budget: 25000,
            spent: 18000,
            progress: 72,
            startDate: "2024-01-15",
            endDate: "2024-06-30",
            team: ["Alice", "Bob"]
        },
        {
            id: 2,
            name: "App Mobile",
            client: "TechStart",
            status: "completed",
            priority: "medium",
            budget: 50000,
            spent: 48000,
            progress: 100,
            startDate: "2024-02-01",
            endDate: "2024-05-15",
            team: ["Charlie", "David"]
        },
        {
            id: 3,
            name: "Refonte API",
            client: "DataCorp",
            status: "planned",
            priority: "low",
            budget: 15000,
            spent: 0,
            progress: 0,
            startDate: "2024-06-01",
            endDate: "2024-08-31",
            team: ["Eve"]
        }
    ]);

    const [showForm, setShowForm] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    // CRUD Operations
    const handleCreate = (projectData) => {
        const newProject = {
            ...projectData,
            id: Math.max(...projects.map(p => p.id)) + 1,
            progress: 0,
            spent: 0
        };
        setProjects([...projects, newProject]);
        setShowForm(false);
    };

    const handleUpdate = (projectData) => {
        setProjects(projects.map(p => 
            p.id === projectData.id ? projectData : p
        ));
        setEditingProject(null);
        setShowForm(false);
    };

    const handleDelete = (projectId) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) {
            setProjects(projects.filter(p => p.id !== projectId));
        }
    };

    const handleEdit = (project) => {
        setEditingProject(project);
        setShowForm(true);
    };

    // Filtrage et recherche
    const filteredProjects = projects.filter(project => {
        const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            project.client.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = statusFilter === 'all' || project.status === statusFilter;
        return matchesSearch && matchesFilter;
    });

    // Fonction pour préparer les données pour l'export PDF
    const getProjectsForExport = () => {
        const exportData = filteredProjects.map(project => ({
            ...project,
            budget: Number(project.budget) || 0,
            spent: Number(project.spent) || 0,
            progress: Number(project.progress) || 0,
            name: cleanText(project.name),
            client: cleanText(project.client),
            status: project.status
        }));

        console.log("🔹 Projects for Export:", exportData); // <- ici
        return exportData;
    };

    // Fonction de nettoyage du texte
    const cleanText = (text) => {
        if (typeof text !== 'string') return String(text);
        return text
            .replace(/&[^;]+;/g, '') // Supprimer les entités HTML
            .replace(/[^\w\sàâäéèêëïîôöùûüçÀÂÄÉÈÊËÏÎÔÖÙÛÜÇ.,!?@#$%^&*()\-+=<>/[\]{}:;'"|\\~`]/g, '')
            .normalize('NFC'); // Utiliser NFC au lieu de NFD pour garder les accents
    };

    return (
        <div className="space-y-6">
            {/* En-tête avec actions */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Gestion des Projets</h1>
                    <p className="text-gray-400">{filteredProjects.length} projets trouvés</p>
                </div>
                
                <div className="flex gap-4">
                    <UploadZone onDataImport={(data) => {
                        // Convertir les données Excel en format projet
                        const newProjects = data.map((item, index) => ({
                            id: Date.now() + index,
                            name: cleanText(item.Project || item.Name || `Projet ${index + 1}`),
                            client: cleanText(item.Client || 'Non spécifié'),
                            status: mapStatus(item.Status),
                            priority: mapPriority(item.Priority),
                            budget: parseFloat(item.Budget?.toString().replace(/&/g, '')) || 0,
                            spent: parseFloat(item.Spent?.toString().replace(/&/g, '')) || 0,
                            progress: parseFloat(item.Progress?.toString().replace(/&/g, '')) || 0,
                            startDate: item['Start Date'] || new Date().toISOString().split('T')[0],
                            endDate: item['End Date'] || new Date().toISOString().split('T')[0],
                            team: [],
                            description: item.Notes || item.Description || ''
                        }));
                        console.log("🔹 New Projects Imported:", newProjects);
                        setProjects([...projects, ...newProjects]);
                    }} />
                    
                    {/* Nouveau bouton d'export avec données nettoyées */}
                    <ExportButton projects={getProjectsForExport()} />
                    
                    <button
                        onClick={() => setShowForm(true)}
                        className="flex items-center gap-2 px-6 py-3 bg-accent-500 text-white rounded-xl font-semibold hover:bg-accent-600 transition-all duration-300 transform hover:scale-105"
                    >
                        <Plus size={20} />
                        Nouveau Projet
                    </button>
                </div>
            </div>

            {/* Barre de recherche et filtres */}
            <div className="flex gap-4 items-center">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Rechercher un projet ou client..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-dark-300 border border-dark-400 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                </div>
                
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-dark-300 border border-dark-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                    <option value="all">Tous les statuts</option>
                    <option value="planned">Planifié</option>
                    <option value="active">En cours</option>
                    <option value="completed">Terminé</option>
                    <option value="on-hold">En attente</option>
                </select>
            </div>

            {/* Tableau des projets */}
            <ProjectTable
                projects={filteredProjects}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {/* Modal de formulaire */}
            {showForm && (
                <ProjectForm
                    project={editingProject}
                    onSubmit={editingProject ? handleUpdate : handleCreate}
                    onCancel={() => {
                        setShowForm(false);
                        setEditingProject(null);
                    }}
                />
            )}
        </div>
    );
};

const mapStatus = (status) => {
    if (!status) return 'planned';
    const statusMap = {
        'active': 'active', 'actif': 'active', 'en cours': 'active',
        'completed': 'completed', 'terminé': 'completed', 
        'planned': 'planned', 'planifié': 'planned',
        'on-hold': 'on-hold', 'en attente': 'on-hold'
    };
    return statusMap[status.toLowerCase()] || 'planned';
};

const mapPriority = (priority) => {
    if (!priority) return 'medium';
    const priorityMap = {
        'high': 'high', 'élevée': 'high',
        'medium': 'medium', 'moyenne': 'medium',
        'low': 'low', 'basse': 'low'
    };
    return priorityMap[priority.toLowerCase()] || 'medium';
};

export default Projects;