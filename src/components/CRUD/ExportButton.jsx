import React, { useState } from 'react';
import { Download, FileText, Sheet, FileDown, BarChart3 } from 'lucide-react';
import * as XLSX from 'xlsx';
import { pdfService } from '../../utils/pdfServiceSimple';
import Notification from '../common/Notification';

const ExportButton = ({ 
    projects = [], 
    customExport = false, 
    exportType = 'projects',
    analyticsData = [] 
}) => {
    const [showExportMenu, setShowExportMenu] = useState(false);
    const [notification, setNotification] = useState(null);

    const showNotification = (message, type = 'success') => {
        setNotification({ message, type });
    };

    const exportToExcel = () => {
        if (customExport && exportType === 'analytics') {
            exportAnalyticsToExcel();
        } else {
            exportProjectsToExcel();
        }
    };

    const exportProjectsToExcel = () => {
        console.log("🔹 Projects received by ExportButton:", projects);
        if (projects.length === 0) {
            showNotification('Aucune donnée à exporter', 'error');
            return;
        }

        try {
            const data = projects.map(project => ({
                'Nom du Projet': project.name || 'Non spécifié',
                'Client': project.client || 'Non spécifié',
                'Statut': getStatusText(project.status),
                'Priorité': getPriorityText(project.priority),
                'Budget (€)': project.budget || 0,
                'Dépensé (€)': project.spent || 0,
                'Progression (%)': project.progress || 0,
                'Date Début': project.startDate || '',
                'Date Fin': project.endDate || '',
                'Équipe': Array.isArray(project.team) ? project.team.join(', ') : '',
                'Description': project.description || '',
                'Budget Restant': (project.budget || 0) - (project.spent || 0),
                'Taux Utilisation': project.budget > 0 ? 
                    (((project.spent || 0) / (project.budget || 1)) * 100).toFixed(1) + '%' : '0%'
            }));

            const ws = XLSX.utils.json_to_sheet(data);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "Projets");
            
            const colWidths = [
                { wch: 25 }, { wch: 20 }, { wch: 15 }, { wch: 15 }, 
                { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, 
                { wch: 12 }, { wch: 20 }, { wch: 25 }, { wch: 15 }, { wch: 15 }
            ];
            
            if (!ws['!cols']) ws['!cols'] = [];
            ws['!cols'] = colWidths;

            XLSX.writeFile(wb, `projets-export-${new Date().toISOString().split('T')[0]}.xlsx`);
            showNotification('Export Excel réussi!');
            setShowExportMenu(false);
            
        } catch (error) {
            console.error('Erreur export Excel:', error);
            showNotification('Erreur lors de l\'export Excel', 'error');
        }
    };

    const exportAnalyticsToExcel = () => {
        try {
            // Données de rapport analytique
            const reportData = [
                {
                    'Rapport Généré le': new Date().toLocaleDateString('fr-FR'),
                    'Période analysée': 'Dernier trimestre',
                    'Total projets analysés': '45',
                    'Taux de réussite moyen': '84%',
                    'Délai moyen de réalisation': '45 jours'
                },
                {}, // Ligne vide pour séparation
                {
                    'Métrique': '=== PERFORMANCE ===',
                    'Valeur': '',
                    'Tendance': '',
                    'Catégorie': ''
                },
                {
                    'Métrique': 'Taux de Réussite',
                    'Valeur': '84%',
                    'Tendance': '+5%',
                    'Catégorie': 'Performance'
                },
                {
                    'Métrique': 'Satisfaction Client',
                    'Valeur': '4.8/5',
                    'Tendance': '+0.2',
                    'Catégorie': 'Qualité'
                },
                {}, // Ligne vide
                {
                    'Métrique': '=== EFFICACITÉ ===',
                    'Valeur': '',
                    'Tendance': '',
                    'Catégorie': ''
                },
                {
                    'Métrique': 'Délai Moyen',
                    'Valeur': '45 jours',
                    'Tendance': '-3j',
                    'Catégorie': 'Efficacité'
                },
                {
                    'Métrique': 'Retard Moyen',
                    'Valeur': '3.2 jours',
                    'Tendance': '-1.5j',
                    'Catégorie': 'Ponctualité'
                },
                {}, // Ligne vide
                {
                    'Métrique': '=== FINANCES ===',
                    'Valeur': '',
                    'Tendance': '',
                    'Catégorie': ''
                },
                {
                    'Métrique': 'Budget Utilisé',
                    'Valeur': '72%',
                    'Tendance': '+8%',
                    'Catégorie': 'Finances'
                },
                {
                    'Métrique': 'Projets Actifs',
                    'Valeur': '12',
                    'Tendance': '+2',
                    'Catégorie': 'Volume'
                }
            ];

            const ws = XLSX.utils.json_to_sheet(reportData);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "Rapport Analytique");
            
            // Styles pour le rapport
            if (!ws['!cols']) ws['!cols'] = [];
            ws['!cols'] = [
                { wch: 30 }, // Métrique
                { wch: 15 }, // Valeur
                { wch: 12 }, // Tendance
                { wch: 15 }  // Catégorie
            ];

            XLSX.writeFile(wb, `rapport-analytique-${new Date().toISOString().split('T')[0]}.xlsx`);
            showNotification('Rapport Excel généré avec succès!');
            setShowExportMenu(false);
            
        } catch (error) {
            console.error('Erreur export rapport:', error);
            showNotification('Erreur lors de l\'export du rapport', 'error');
        }
    };

    const exportToJSON = () => {
        if (customExport && exportType === 'analytics') {
            exportAnalyticsToJSON();
        } else {
            exportProjectsToJSON();
        }
    };

    const exportProjectsToJSON = () => {
        if (projects.length === 0) {
            showNotification('Aucune donnée à exporter', 'error');
            return;
        }

        try {
            const jsonData = JSON.stringify(projects, null, 2);
            const blob = new Blob([jsonData], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `projets-${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showNotification('Export JSON réussi!');
            setShowExportMenu(false);
        } catch (error) {
            console.error('Erreur export JSON:', error);
            showNotification('Erreur lors de l\'export JSON', 'error');
        }
    };

    const exportAnalyticsToJSON = () => {
        try {
            const analyticsReport = {
                metadata: {
                    title: "Rapport Analytique des Projets",
                    generatedAt: new Date().toISOString(),
                    period: "Dernier trimestre",
                    totalProjects: 45
                },
                summary: {
                    successRate: "84%",
                    averageDelay: "45 jours",
                    budgetUtilization: "72%",
                    clientSatisfaction: "4.8/5"
                },
                detailedMetrics: [
                    {
                        metric: "Taux de Réussite",
                        value: "84%",
                        trend: "+5%",
                        category: "Performance"
                    },
                    {
                        metric: "Délai Moyen",
                        value: "45 jours",
                        trend: "-3j",
                        category: "Efficacité"
                    },
                    {
                        metric: "Budget Utilisé",
                        value: "72%",
                        trend: "+8%",
                        category: "Finances"
                    },
                    {
                        metric: "Satisfaction Client",
                        value: "4.8/5",
                        trend: "+0.2",
                        category: "Qualité"
                    }
                ],
                recommendations: [
                    "Maintenir le taux de réussite actuel",
                    "Continuer à réduire les délais de livraison",
                    "Surveiller l'utilisation du budget",
                    "Capitaliser sur la satisfaction client élevée"
                ]
            };

            const jsonData = JSON.stringify(analyticsReport, null, 2);
            const blob = new Blob([jsonData], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `rapport-analytique-${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showNotification('Rapport JSON généré avec succès!');
            setShowExportMenu(false);
        } catch (error) {
            console.error('Erreur export JSON analytique:', error);
            showNotification('Erreur lors de l\'export du rapport JSON', 'error');
        }
    };

    const exportToPDF = async () => {
        console.log("🔹 Projects to PDF:", projects);
        if (customExport && exportType === 'analytics') {

            const analyticsReportData = [
                { id: 1, metric: 'Taux de Réussite', value: '84%', trend: '+5%', category: 'Performance' },
                { id: 2, metric: 'Délai Moyen', value: '45 jours', trend: '-3j', category: 'Efficacité' },
                { id: 3, metric: 'Budget Utilisé', value: '72%', trend: '+8%', category: 'Finances' },
                { id: 4, metric: 'Satisfaction Client', value: '4.8/5', trend: '+0.2', category: 'Qualité' },
                { id: 5, metric: 'Projets Actifs', value: '12', trend: '+2', category: 'Volume' },
                { id: 6, metric: 'Retard Moyen', value: '3.2 jours', trend: '-1.5j', category: 'Ponctualité' }
            ];

            const success = await pdfService.exportAnalyticsToPDF(analyticsReportData, 'rapport-analytique');

            if (success) {
                showNotification('Rapport analytique PDF généré avec succès!');
            } else {
                showNotification('Erreur lors de la génération du PDF', 'error');
            }
        } else {
            if (projects.length === 0) {
                showNotification('Aucune donnée à exporter', 'error');
                return;
            }

            const success = await pdfService.exportProjectsToPDF(projects, 'liste-projets');

            if (success) {
                showNotification('PDF des projets généré avec succès!');
            } else {
                showNotification('Erreur lors de la génération du PDF', 'error');
            }
        }
        
        setShowExportMenu(false);
    };

    // Fonctions helpers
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

    const getButtonText = () => {
        if (customExport && exportType === 'analytics') {
            return `Exporter Rapport`;
        }
        return `Exporter (${projects.length})`;
    };

    const getButtonDisabled = () => {
        if (customExport) return false;
        return projects.length === 0;
    };

    return (
        <div className="relative">
            <button
                onClick={() => setShowExportMenu(!showExportMenu)}
                className="flex items-center gap-2 px-6 py-3 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={getButtonDisabled()}
            >
                {customExport && exportType === 'analytics' ? (
                    <BarChart3 size={20} />
                ) : (
                    <Download size={20} />
                )}
                {getButtonText()}
            </button>

            {showExportMenu && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-dark-200 border border-dark-300 rounded-xl shadow-2xl z-50 animate-fade-in">
                    <div className="p-2 space-y-1">
                        <button
                            onClick={exportToExcel}
                            className="flex items-center gap-3 w-full px-4 py-3 text-left hover:bg-dark-300 rounded-lg transition-colors"
                        >
                            <Sheet size={18} className="text-green-400" />
                            <div>
                                <p className="font-medium text-white">Excel (.xlsx)</p>
                                <p className="text-xs text-gray-400">
                                    {customExport && exportType === 'analytics' ? 'Rapport détaillé' : 'Format tableur'}
                                </p>
                            </div>
                        </button>

                        <button
                            onClick={exportToPDF}
                            className="flex items-center gap-3 w-full px-4 py-3 text-left hover:bg-dark-300 rounded-lg transition-colors"
                        >
                            <FileText size={18} className="text-red-400" />
                            <div>
                                <p className="font-medium text-white">PDF</p>
                                <p className="text-xs text-gray-400">
                                    {customExport && exportType === 'analytics' ? 'Rapport formaté' : 'Document imprimable'}
                                </p>
                            </div>
                        </button>

                        <button
                            onClick={exportToJSON}
                            className="flex items-center gap-3 w-full px-4 py-3 text-left hover:bg-dark-300 rounded-lg transition-colors"
                        >
                            <FileDown size={18} className="text-purple-400" />
                            <div>
                                <p className="font-medium text-white">JSON</p>
                                <p className="text-xs text-gray-400">
                                    {customExport && exportType === 'analytics' ? 'Données structurées' : 'Données brutes'}
                                </p>
                            </div>
                        </button>
                    </div>
                </div>
            )}

            {notification && (
                <Notification
                    message={notification.message}
                    type={notification.type}
                    onClose={() => setNotification(null)}
                />
            )}
        </div>
    );
};

export default ExportButton;