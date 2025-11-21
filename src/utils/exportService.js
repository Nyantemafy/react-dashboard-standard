import * as XLSX from 'xlsx';

export const exportService = {
  // Export Excel complet
    toExcel: (projects, fileName = 'projets') => {
        try {
        const data = projects.map(project => ({
            'Nom du Projet': project.name || 'Non spécifié',
            'Client': project.client || 'Non spécifié',
            'Statut': exportService.getStatusText(project.status),
            'Priorité': exportService.getPriorityText(project.priority),
            'Budget (€)': project.budget || 0,
            'Dépensé (€)': project.spent || 0,
            'Progression (%)': project.progress || 0,
            'Date Début': project.startDate || '',
            'Date Fin': project.endDate || '',
            'Équipe': Array.isArray(project.team) ? project.team.join(', ') : '',
            'Description': project.description || '',
            'Budget Restant': (project.budget || 0) - (project.spent || 0),
            'Taux Utilisation (%)': project.budget > 0 ? 
            (((project.spent || 0) / (project.budget || 1)) * 100).toFixed(1) : 0
        }));

        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Projets");
        
        // Styles des colonnes
        const colWidths = [
            { wch: 25 }, { wch: 20 }, { wch: 12 }, { wch: 12 }, 
            { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, 
            { wch: 12 }, { wch: 20 }, { wch: 30 }, { wch: 15 }, { wch: 15 }
        ];
        ws['!cols'] = colWidths;

        XLSX.writeFile(wb, `${fileName}-${new Date().toISOString().split('T')[0]}.xlsx`);
        return true;
        } catch (error) {
        console.error('Export Excel error:', error);
        return false;
        }
    },

    // Export CSV
    toCSV: (projects, fileName = 'projets') => {
        try {
        const headers = [
            'Nom du Projet', 'Client', 'Statut', 'Priorité', 
            'Budget (€)', 'Dépensé (€)', 'Progression (%)', 
            'Date Début', 'Date Fin', 'Équipe'
        ];
        
        const csvContent = [
            headers.join(','),
            ...projects.map(project => [
            `"${(project.name || '').replace(/"/g, '""')}"`,
            `"${(project.client || '').replace(/"/g, '""')}"`,
            `"${exportService.getStatusText(project.status)}"`,
            `"${exportService.getPriorityText(project.priority)}"`,
            project.budget || 0,
            project.spent || 0,
            project.progress || 0,
            project.startDate || '',
            project.endDate || '',
            `"${(Array.isArray(project.team) ? project.team.join(', ') : '').replace(/"/g, '""')}"`
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${fileName}-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        URL.revokeObjectURL(url);
        return true;
        } catch (error) {
        console.error('Export CSV error:', error);
        return false;
        }
    },

    // Export JSON
    toJSON: (projects, fileName = 'projets') => {
        try {
        const dataStr = JSON.stringify(projects, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${fileName}-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
        return true;
        } catch (error) {
        console.error('Export JSON error:', error);
        return false;
        }
    },

    // Helper functions
    getStatusText: (status) => {
        const statusMap = {
        'planned': 'Planifié',
        'active': 'En cours',
        'completed': 'Terminé',
        'on-hold': 'En attente'
        };
        return statusMap[status] || status;
    },

    getPriorityText: (priority) => {
        const priorityMap = {
        'high': 'Élevée',
        'medium': 'Moyenne',
        'low': 'Basse'
        };
        return priorityMap[priority] || priority;
    }
};