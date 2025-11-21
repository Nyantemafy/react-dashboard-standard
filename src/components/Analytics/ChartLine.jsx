import React from 'react';

const ChartLine = ({ data }) => {
    const maxValue = Math.max(...data.datasets.flatMap(dataset => dataset.data));
    const minValue = Math.min(...data.datasets.flatMap(dataset => dataset.data));
    const range = maxValue - minValue;
    
    const getY = (value) => {
        return 100 - ((value - minValue) / range) * 100;
    };

    const createPath = (values, color) => {
        const points = values.map((value, index) => {
        const x = (index / (values.length - 1)) * 100;
        const y = getY(value);
        return `${x},${y}`;
        });
        return `M ${points.join(' L ')}`;
    };

    return (
        <div className="bg-dark-200 rounded-2xl p-6 border border-dark-300">
        <h3 className="text-xl font-semibold mb-6">Tendances et Performance</h3>
        <div className="relative h-64">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* Grille de fond */}
            {[0, 25, 50, 75, 100].map((y) => (
                <line 
                key={y} 
                x1="0" 
                y1={y} 
                x2="100" 
                y2={y} 
                stroke="#363652" 
                strokeWidth="0.5" 
                strokeDasharray="2,2"
                />
            ))}
            
            {/* Lignes des datasets */}
            {data.datasets.map((dataset, index) => (
                <g key={index}>
                <path
                    d={createPath(dataset.data, dataset.color)}
                    fill="none"
                    stroke={dataset.color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="transition-all duration-500"
                />
                
                {/* Points interactifs */}
                {dataset.data.map((value, pointIndex) => {
                    const x = (pointIndex / (dataset.data.length - 1)) * 100;
                    const y = getY(value);
                    return (
                    <circle
                        key={pointIndex}
                        cx={x}
                        cy={y}
                        r="2"
                        fill={dataset.color}
                        className="hover:r-3 transition-all duration-200 cursor-pointer"
                    >
                        <title>
                        {dataset.label}: {value} ({data.labels[pointIndex]})
                        </title>
                    </circle>
                    );
                })}
                </g>
            ))}
            </svg>
            
            {/* Labels de l'axe X */}
            <div className="flex justify-between mt-4 px-2">
            {data.labels.map((label, i) => (
                <span key={i} className="text-xs text-gray-400 font-medium">
                {label}
                </span>
            ))}
            </div>
            
            {/* Légende */}
            <div className="flex justify-center gap-6 mt-4">
            {data.datasets.map((dataset, i) => (
                <div key={i} className="flex items-center gap-2">
                <div 
                    className="w-4 h-1 rounded-full" 
                    style={{ backgroundColor: dataset.color }}
                ></div>
                <span className="text-sm text-gray-400 font-medium">
                    {dataset.label}
                </span>
                </div>
            ))}
            </div>
        </div>
        </div>
    );
};

export default ChartLine;