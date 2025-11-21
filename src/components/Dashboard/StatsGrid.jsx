import React from 'react';

const StatsGrid = ({ stats }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
            <div key={index} className={`
                bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white relative overflow-hidden group
            `}>
                {/* Effet de fond animé */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
                
                <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                    <Icon size={32} className="opacity-80" />
                    <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
                    {stat.change}
                    </span>
                </div>
                
                <h3 className="text-lg font-semibold opacity-90 mb-2">{stat.title}</h3>
                <p className="text-3xl font-bold">{stat.value}</p>
                </div>
            </div>
            );
        })}
        </div>
    );
};

export default StatsGrid;