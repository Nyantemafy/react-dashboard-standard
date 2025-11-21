import React, { useState } from 'react';
import { TrendingUp, Users, DollarSign, Target } from 'lucide-react';
import StatsGrid from '../components/Dashboard/StatsGrid';
import UploadZone from '../components/CRUD/UploadZone';

const Dashboard = () => {
    const [excelData, setExcelData] = useState(null);

    const stats = [
        {
        title: "Projets Actifs",
        value: "12",
        change: "+2",
        icon: Users,
        color: "from-blue-500 to-cyan-500"
        },
        {
        title: "Budget Total",
        value: "€245,000",
        change: "+15%",
        icon: DollarSign,
        color: "from-green-500 to-emerald-500"
        },
        {
        title: "Taux de Réussite",
        value: "84%",
        change: "+5%",
        icon: Target,
        color: "from-purple-500 to-pink-500"
        },
        {
        title: "Délai Moyen",
        value: "45j",
        change: "-3j",
        icon: TrendingUp,
        color: "from-orange-500 to-red-500"
        }
    ];

    return (
        <div className="space-y-6">
        {/* En-tête */}
        <div className="flex justify-between items-center">
            <div>
            <h1 className="text-3xl font-bold">Tableau de Bord</h1>
            <p className="text-gray-400">Vue d'ensemble de vos projets</p>
            </div>
            <UploadZone onDataImport={setExcelData} />
        </div>

        {/* Cartes statistiques */}
        <StatsGrid stats={stats} />

        {/* Contenu principal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Graphiques */}
            <div className="bg-dark-200 rounded-2xl p-6 border border-dark-300">
            <h3 className="text-xl font-semibold mb-4">Évolution des Projets</h3>
            <div className="h-64 bg-dark-300 rounded-lg flex items-center justify-center">
                <p className="text-gray-400">Graphique à venir...</p>
            </div>
            </div>

            {/* Projets récents */}
            <div className="bg-dark-200 rounded-2xl p-6 border border-dark-300">
            <h3 className="text-xl font-semibold mb-4">Projets Récents</h3>
            <div className="space-y-4">
                {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center justify-between p-4 bg-dark-300 rounded-lg">
                    <div>
                    <p className="font-medium">Projet {i}</p>
                    <p className="text-sm text-gray-400">En cours • 75% complété</p>
                    </div>
                    <div className="w-20 bg-dark-400 rounded-full h-2">
                    <div className="bg-accent-400 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                </div>
                ))}
            </div>
            </div>
        </div>
        </div>
    );
};

export default Dashboard;