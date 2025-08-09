import React, { useState } from 'react';
import { tournaments } from '../../data/tournamentData';

const ExportData = ({ filteredData }) => {
  const [exportFormat, setExportFormat] = useState('json');
  const [isExporting, setIsExporting] = useState(false);
  
  // Use filtered data or all tournaments if not provided
  const dataToExport = filteredData || tournaments;
  
  const exportJSON = () => {
    setIsExporting(true);
    
    try {
      // Convert to JSON string with proper formatting
      const jsonData = JSON.stringify(dataToExport, null, 2);
      
      // Create a blob and download
      const blob = new Blob([jsonData], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      
      link.href = url;
      link.download = `sports-tournaments-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      
      // Clean up
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting JSON:', error);
      alert('Failed to export data as JSON');
    } finally {
      setIsExporting(false);
    }
  };
  
  const exportCSV = () => {
    setIsExporting(true);
    
    try {
      // Get all field names
      const fields = Object.keys(dataToExport[0]);
      
      // Create CSV header
      let csv = fields.join(',') + '\n';
      
      // Add data rows
      dataToExport.forEach(item => {
        const row = fields.map(field => {
          let value = item[field];
          
          // Handle arrays (like streaming_partners)
          if (Array.isArray(value)) {
            value = `"${value.join('; ')}"`;
          } 
          // Handle strings that may contain commas
          else if (typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n'))) {
            value = `"${value.replace(/"/g, '""')}"`;
          }
          
          return value;
        }).join(',');
        
        csv += row + '\n';
      });
      
      // Create a blob and download
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      
      link.href = url;
      link.download = `sports-tournaments-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      
      // Clean up
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting CSV:', error);
      alert('Failed to export data as CSV');
    } finally {
      setIsExporting(false);
    }
  };
  
  const handleExport = () => {
    if (exportFormat === 'json') {
      exportJSON();
    } else {
      exportCSV();
    }
  };
  
  return (
    <div className="flex items-center space-x-4">
      <select
        value={exportFormat}
        onChange={(e) => setExportFormat(e.target.value)}
        className="block px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
      >
        <option value="json">JSON</option>
        <option value="csv">CSV</option>
      </select>
      
      <button
        onClick={handleExport}
        disabled={isExporting}
        className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none disabled:opacity-50"
      >
        {isExporting ? (
          <>
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Exporting...
          </>
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export {exportFormat.toUpperCase()}
          </>
        )}
      </button>
    </div>
  );
};

export default ExportData;