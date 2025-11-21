import React, { useState } from 'react';
import { BarChart3, PieChart, TrendingUp, Download } from 'lucide-react';
import ChartBar from '../components/Analytics/ChartBar';
import ChartPie from '../components/Analytics/ChartPie';
import ChartLine from '../components/Analytics/ChartLine';
import ExportButton from '../components/CRUD/ExportButton';

const Analytics = () => {
    const [activeChart, setActiveChart] = useState('bar');

    // Données exemple pour les graphiques
    const chartData = {
        bar: {
        labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
        datasets: [
            { label: 'Nouveaux Projets', data: [12, 19, 8, 15, 22, 18], color: '#6366F1' },
            { label: 'Projets Terminés', data: [8, 12, 6, 10, 16, 14], color: '#10B981' }
        ]
        },
        pie: {
        data: [
            { label: 'En cours', value: 45, color: '#6366F1' },
            { label: 'Terminés', value: 30, color: '#10B981' },
            { label: 'Planifiés', value: 15, color: '#F59E0B' },
            { label: 'En attente', value: 10, color: '#EF4444' }
        ]
        },
        line: {
        labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
        datasets: [
            { label: 'Budget Utilisé (k€)', data: [12, 19, 8, 15], color: '#8B5CF6' },
            { label: 'Progression Moyenne (%)', data: [25, 45, 60, 75], color: '#EC4899' }
        ]
        }
    };

    // Données pour l'export des rapports
    const analyticsData = [
        {
        id: 1,
        metric: 'Taux de Réussite',
        value: '84%',
        trend: '+5%',
        category: 'Performance'
        },
        {
        id: 2,
        metric: 'Délai Moyen',
        value: '45 jours',
        trend: '-3j',
        category: 'Efficacité'
        },
        {
        id: 3,
        metric: 'Budget Utilisé',
        value: '72%',
        trend: '+8%',
        category: 'Finances'
        },
        {
        id: 4,
        metric: 'Satisfaction Client',
        value: '4.8/5',
        trend: '+0.2',
        category: 'Qualité'
        },
        {
        id: 5,
        metric: 'Projets Actifs',
        value: '12',
        trend: '+2',
        category: 'Volume'
        },
        {
        id: 6,
        metric: 'Retard Moyen',
        value: '3.2 jours',
        trend: '-1.5j',
        category: 'Ponctualité'
        }
    ];

    const metrics = [
        { label: 'Taux de Réussite', value: '84%', change: '+5%' },
        { label: 'Délai Moyen', value: '45 jours', change: '-3j' },
        { label: 'Budget Utilisé', value: '72%', change: '+8%' },
        { label: 'Satisfaction Client', value: '4.8/5', change: '+0.2' }
    ];

    return (
        <div className="space-y-6">
        {/* En-tête */}
        <div className="flex justify-between items-center">
            <div>
            <h1 className="text-3xl font-bold">Analytics Avancées</h1>
            <p className="text-gray-400">Statistiques détaillées et tendances</p>
            </div>
            <ExportButton 
            projects={analyticsData} 
            customExport={true}
            exportType="analytics"
            />
        </div>

        {/* Métriques rapides */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, index) => (
            <div key={index} className="bg-dark-200 rounded-2xl p-6 border border-dark-300 hover-lift transition-all duration-300">
                <p className="text-gray-400 text-sm mb-2">{metric.label}</p>
                <div className="flex items-end justify-between">
                <p className="text-2xl font-bold">{metric.value}</p>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    metric.change.startsWith('+') 
                    ? 'bg-green-500 text-white' 
                    : 'bg-red-500 text-white'
                }`}>
                    {metric.change}
                </span>
                </div>
            </div>
            ))}
        </div>

        {/* Sélecteur de graphiques */}
        <div className="bg-dark-200 rounded-2xl p-4 border border-dark-300">
            <div className="flex items-center justify-center gap-4">
            {[
                { id: 'bar', label: 'Barres', icon: BarChart3 },
                { id: 'pie', label: 'Circulaire', icon: PieChart },
                { id: 'line', label: 'Ligne', icon: TrendingUp }
            ].map((chart) => {
                const Icon = chart.icon;
                return (
                <button
                    key={chart.id}
                    onClick={() => setActiveChart(chart.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                    activeChart === chart.id
                        ? 'bg-primary-500 text-white shadow-lg'
                        : 'bg-dark-300 text-gray-400 hover:bg-dark-400'
                    }`}
                >
                    <Icon size={20} />
                    {chart.label}
                </button>
                );
            })}
            </div>
        </div>

        {/* Graphiques */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {activeChart === 'bar' && <ChartBar data={chartData.bar} />}
            {activeChart === 'pie' && <ChartPie data={chartData.pie} />}
            {activeChart === 'line' && <ChartLine data={chartData.line} />}
            
            {/* Autres visualisations */}
            <div className="bg-dark-200 rounded-2xl p-6 border border-dark-300">
            <h3 className="text-xl font-semibold mb-4">Répartition par Priorité</h3>
            <div className="space-y-4">
                {[
                { label: 'Élevée', value: 8, color: 'bg-red-500', percent: 40 },
                { label: 'Moyenne', value: 6, color: 'bg-yellow-500', percent: 30 },
                { label: 'Basse', value: 6, color: 'bg-green-500', percent: 30 }
                ].map((item, index) => (
                <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                        {item.label}
                    </span>
                    <span>{item.value} projets ({item.percent}%)</span>
                    </div>
                    <div className="w-full bg-dark-400 rounded-full h-2">
                    <div 
                        className={`h-2 rounded-full ${item.color} transition-all duration-500`}
                        style={{ width: `${item.percent}%` }}
                    ></div>
                    </div>
                </div>
                ))}
            </div>
            </div>
        </div>

        {/* Tableau détaillé des métriques */}
        <div className="bg-dark-200 rounded-2xl border border-dark-300 overflow-hidden">
            <div className="p-6 border-b border-dark-300">
            <h3 className="text-xl font-semibold">Détail des Métriques</h3>
            <p className="text-gray-400 text-sm">Vue détaillée de toutes les mesures de performance</p>
            </div>
            <div className="overflow-x-auto">
            <table className="w-full">
                <thead>
                <tr className="border-b border-dark-300">
                    <th className="text-left p-4 font-semibold text-gray-400">Métrique</th>
                    <th className="text-left p-4 font-semibold text-gray-400">Valeur</th>
                    <th className="text-left p-4 font-semibold text-gray-400">Tendance</th>
                    <th className="text-left p-4 font-semibold text-gray-400">Catégorie</th>
                </tr>
                </thead>
                <tbody>
                {analyticsData.map((item) => (
                    <tr key={item.id} className="border-b border-dark-300 hover:bg-dark-300 transition-colors">
                    <td className="p-4 font-medium">{item.metric}</td>
                    <td className="p-4 text-lg font-bold">{item.value}</td>
                    <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        item.trend.startsWith('+') 
                            ? 'bg-green-500 text-white' 
                            : 'bg-red-500 text-white'
                        }`}>
                        {item.trend}
                        </span>
                    </td>
                    <td className="p-4">
                        <span className="px-3 py-1 bg-primary-500 text-white rounded-full text-xs font-medium">
                        {item.category}
                        </span>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
        </div>
        </div>
    );
};

export default Analytics;