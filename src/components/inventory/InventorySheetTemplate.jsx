import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { X, Download, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export default function InventorySheetTemplate({ items, onClose }) {
  const generateTemplate = () => {
    const headers = ['Item Name', 'Quantity Received', 'Cost Price', 'Total Cost'];
    const sampleItems = items.slice(0, 5).map(item => [
      item.name,
      '0',
      item.rate.toString(),
      '0'
    ]);

    // Add empty rows for manual entry
    const emptyRows = Array(5).fill(['', '', '', '']);

    const allRows = [...sampleItems, ...emptyRows];
    
    // Create CSV content
    const csvContent = [
      headers.join(','),
      ...allRows.map(row => row.join(','))
    ].join('\n');

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'inventory-delivery-template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-6 h-6" />
              Inventory Sheet Template
            </h2>
            <Button
              variant="ghost"
              onClick={onClose}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-6">
            {/* Instructions */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-lg text-blue-900">Instructions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm text-blue-800">
                  <p>1. Download the template below or create your own sheet with these columns:</p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li><strong>Item Name:</strong> Exact name of the item (must match existing items)</li>
                    <li><strong>Quantity Received:</strong> Number of units received</li>
                    <li><strong>Cost Price:</strong> Price per unit paid to supplier</li>
                    <li><strong>Total Cost:</strong> Quantity × Cost Price</li>
                  </ul>
                  <p>2. Fill in the details for all items received in this delivery</p>
                  <p>3. Save as CSV, Excel, or take a photo/scan of the sheet</p>
                  <p>4. Upload the completed sheet using the "Upload Delivery Sheet" button</p>
                </div>
              </CardContent>
            </Card>

            {/* Sample Template */}
            <Card className="bg-white border-slate-200">
              <CardHeader>
                <CardTitle className="text-lg text-slate-900">Sample Template</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-slate-300">
                    <thead>
                      <tr className="bg-slate-100">
                        <th className="border border-slate-300 px-4 py-2 text-left font-semibold">Item Name</th>
                        <th className="border border-slate-300 px-4 py-2 text-left font-semibold">Quantity Received</th>
                        <th className="border border-slate-300 px-4 py-2 text-left font-semibold">Cost Price</th>
                        <th className="border border-slate-300 px-4 py-2 text-left font-semibold">Total Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.slice(0, 5).map((item, index) => (
                        <tr key={index} className={index % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                          <td className="border border-slate-300 px-4 py-2 text-sm">{item.name}</td>
                          <td className="border border-slate-300 px-4 py-2 text-sm text-center">0</td>
                          <td className="border border-slate-300 px-4 py-2 text-sm text-center">₹{item.rate}</td>
                          <td className="border border-slate-300 px-4 py-2 text-sm text-center">₹0</td>
                        </tr>
                      ))}
                      {Array(3).fill(0).map((_, index) => (
                        <tr key={`empty-${index}`} className="bg-yellow-50">
                          <td className="border border-slate-300 px-4 py-2 text-sm text-slate-400 italic">Enter item name</td>
                          <td className="border border-slate-300 px-4 py-2 text-sm text-center text-slate-400">0</td>
                          <td className="border border-slate-300 px-4 py-2 text-sm text-center text-slate-400">0</td>
                          <td className="border border-slate-300 px-4 py-2 text-sm text-center text-slate-400">0</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Current Items Reference */}
            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-lg text-green-900">Current Items in System</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 max-h-40 overflow-y-auto">
                  {items.map(item => (
                    <div key={item.id} className="text-xs bg-white p-2 rounded border">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-slate-500 ml-1">(₹{item.rate}/{item.unit})</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-green-700 mt-2">
                  Use exact item names from this list for best results
                </p>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={generateTemplate}
                className="flex-1 bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Template
              </Button>
              <Button
                onClick={onClose}
                variant="outline"
                className="flex-1"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
