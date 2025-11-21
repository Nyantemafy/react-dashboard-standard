import React from 'react';

const ChartBar = ({ data }) => {
    const maxValue = Math.max(...data.datasets.flatMap(dataset => dataset.data));

    return (
        <div className="bg-dark-200 rounded-2xl p-6 border border-dark-300">
        <h3 className="text-xl font-semibold mb-6">Évolution des Projets</h3>
        <div className="flex items-end justify-between h-64 gap-4">
            {data.labels.map((label, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
                <div className="flex items-end gap-1 w-full justify-center h-48">
                {data.datasets.map((dataset, datasetIndex) => {
                    const height = (dataset.data[index] / maxValue) * 100;
                    return (
                    <div
                        key={datasetIndex}
                        className="flex-1 max-w-8 relative group"
                    >
                        <div
                        className="rounded-t-lg transition-all duration-500 hover:opacity-80 cursor-pointer"
                        style={{
                            height: `${height}%`,
                            backgroundColor: dataset.color,
                            minHeight: '4px'
                        }}
                        >
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {dataset.data[index]}
                        </div>
                        </div>
                    </div>
                    );
                })}
                </div>
                <span className="text-sm text-gray-400 mt-2">{label}</span>
            </div>
            ))}
        </div>
        
        {/* Légende */}
        <div className="flex justify-center gap-6 mt-6">
            {data.datasets.map((dataset, index) => (
            <div key={index} className="flex items-center gap-2">
                <div 
                className="w-4 h-4 rounded" 
                style={{ backgroundColor: dataset.color }}
                ></div>
                <span className="text-sm text-gray-400">{dataset.label}</span>
            </div>
            ))}
        </div>
        </div>
    );
};

export default ChartBar;