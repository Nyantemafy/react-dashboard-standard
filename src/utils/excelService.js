import * as XLSX from 'xlsx';

export const excelService = {
    // Import depuis Excel
    importFromExcel: (file) => {
        return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            const jsonData = XLSX.utils.sheet_to_json(firstSheet);
            
            // Transformation des données
            const projects = jsonData.map((item, index) => ({
                id: Date.now() + index,
                name: item.Project || item.Name || item.Projet || `Projet ${index + 1}`,
                client: item.Client || item.Customer || 'Non spécifié',
                status: mapStatus(item.Status || item.Statut || 'planned'),
                priority: mapPriority(item.Priority || item.Priorité || 'medium'),
                budget: parseFloat(item.Budget || item.Budget || 0),
                spent: parseFloat(item.Spent || item.Dépensé || item.Spent || 0),
                progress: parseFloat(item.Progress || item.Progression || item.Progress || 0),
                startDate: formatDate(item['Start Date'] || item['Date Début'] || item.StartDate),
                endDate: formatDate(item['End Date'] || item['Date Fin'] || item.EndDate),
                description: item.Description || item.Notes || '',
                team: parseTeam(item.Team || item.Équipe || '')
            }));
            
            resolve(projects);
            } catch (error) {
            reject(new Error('Erreur lors de la lecture du fichier Excel'));
            }
        };
        
        reader.onerror = () => reject(new Error('Erreur de lecture du fichier'));
        reader.readAsArrayBuffer(file);
        });
    },

    // Export vers Excel
    exportToExcel: (projects, fileName = 'projets-export') => {
        const data = projects.map(project => ({
        'Nom du Projet': project.name,
        'Client': project.client,
        'Statut': getStatusText(project.status),
        'Priorité': getPriorityText(project.priority),
        'Budget (€)': project.budget,
        'Dépensé (€)': project.spent,
        'Progression (%)': project.progress,
        'Date Début': project.startDate,
        'Date Fin': project.endDate,
        'Équipe': project.team.join(', '),
        'Description': project.description,
        'Budget Restant': project.budget - project.spent,
        'Taux Utilisation': project.budget > 0 ? ((project.spent / project.budget) * 100).toFixed(1) + '%' : '0%'
        }));

        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Projets");
        
        // Style des colonnes
        if (ws['!cols'] === undefined) ws['!cols'] = [];
        const columnWidths = [25, 20, 15, 15, 12, 12, 12, 12, 12, 20, 25, 15, 15];
        ws['!cols'] = columnWidths.map(width => ({ width }));
        
        XLSX.writeFile(wb, `${fileName}-${new Date().toISOString().split('T')[0]}.xlsx`);
    },

    // Générer un template Excel
    generateTemplate: () => {
        const templateData = [
        {
            'Project': 'Site E-commerce',
            'Client': 'FashionCo',
            'Status': 'Active',
            'Priority': 'High',
            'Budget': 25000,
            'Spent': 18000,
            'Progress': 72,
            'Start Date': '2024-01-15',
            'End Date': '2024-06-30',
            'Team': 'Alice, Bob',
            'Description': 'Développement site e-commerce'
        }
        ];

        const ws = XLSX.utils.json_to_sheet(templateData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Template");
        XLSX.writeFile(wb, "template-projets.xlsx");
    }
};

// Fonctions helpers
const mapStatus = (status) => {
    const statusMap = {
        'active': 'active', 'actif': 'active', 'en cours': 'active',
        'completed': 'completed', 'terminé': 'completed', 'fini': 'completed',
        'planned': 'planned', 'planifié': 'planned',
        'on-hold': 'on-hold', 'en attente': 'on-hold', 'pause': 'on-hold'
    };
    return statusMap[status.toLowerCase()] || 'planned';
};

const mapPriority = (priority) => {
    const priorityMap = {
        'high': 'high', 'élevée': 'high', 'urgent': 'high',
        'medium': 'medium', 'moyenne': 'medium', 'normal': 'medium',
        'low': 'low', 'basse': 'low', 'faible': 'low'
    };
    return priorityMap[priority.toLowerCase()] || 'medium';
};

const formatDate = (date) => {
    if (!date) return new Date().toISOString().split('T')[0];
    if (date instanceof Date) return date.toISOString().split('T')[0];
    return date;
};

const parseTeam = (team) => {
    if (!team) return [];
    if (Array.isArray(team)) return team;
    return team.split(',').map(member => member.trim()).filter(member => member);
};

const getStatusText = (status) => {
    const statusMap = {
        'planned': 'Planifié',
        'active': 'En cours',
        'completed': 'Terminé',
        'on-hold': 'En attente'
    };
    return statusMap[status] || status;
};

const getPriorityText = (priority) => {
    const priorityMap = {
        'high': 'Élevée',
        'medium': 'Moyenne',
        'low': 'Basse'
    };
    return priorityMap[priority] || priority;
};