import React, { useState } from 'react';
import { Upload, Download, FileText } from 'lucide-react';
import * as XLSX from 'xlsx';

const UploadZone = ({ onDataImport }) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleFileUpload = (file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(firstSheet);
        onDataImport(jsonData);
        };
        reader.readAsArrayBuffer(file);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file && (file.name.endsWith('.xlsx') || file.name.endsWith('.xls'))) {
        handleFileUpload(file);
        }
    };

    const handleFileInput = (e) => {
        const file = e.target.files[0];
        if (file) handleFileUpload(file);
    };

    return (
        <div className="flex gap-4">
        <label className={`
            flex items-center gap-3 px-6 py-3 bg-primary-500 text-white rounded-xl font-semibold 
            cursor-pointer hover:bg-primary-600 transition-all duration-300 transform hover:scale-105
            ${isDragging ? 'scale-105' : ''}
        `}>
            <Upload size={20} />
            Importer Excel
            <input 
            type="file" 
            accept=".xlsx,.xls" 
            onChange={handleFileInput}
            className="hidden"
            />
        </label>
        </div>
    );
};

export default UploadZone;