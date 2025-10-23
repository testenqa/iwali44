import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { X, Upload, FileText, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function InventoryUploadForm({ items, onClose, onProcessed }) {
  const [formData, setFormData] = useState({
    delivery_date: new Date().toISOString().split('T')[0],
    supplier_name: '',
    supplier_contact: '',
    invoice_number: '',
    notes: ''
  });
  const [uploading, setUploading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    try {
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock inventory creation
      const inventoryData = {
        ...formData,
        items_received: [
          { item_name: 'Sample Item 1', quantity_received: 10, cost_price: 50, total_cost: 500 },
          { item_name: 'Sample Item 2', quantity_received: 5, cost_price: 100, total_cost: 500 }
        ],
        total_items: 2,
        total_cost: 1000,
        status: 'completed'
      };

      // Here you would normally call the API to create inventory
      console.log('Creating inventory:', inventoryData);
      
      onProcessed();
    } catch (error) {
      console.error('Error processing inventory:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Upload className="w-6 h-6" />
              Upload Delivery Sheet
            </h2>
            <Button
              variant="ghost"
              onClick={onClose}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Delivery Information */}
            <Card className="bg-slate-50 border-slate-200">
              <CardHeader>
                <CardTitle className="text-lg text-slate-900">Delivery Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Delivery Date *
                    </label>
                    <Input
                      type="date"
                      value={formData.delivery_date}
                      onChange={(e) => handleInputChange('delivery_date', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Invoice Number
                    </label>
                    <Input
                      value={formData.invoice_number}
                      onChange={(e) => handleInputChange('invoice_number', e.target.value)}
                      placeholder="Enter invoice number"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Supplier Name *
                    </label>
                    <Input
                      value={formData.supplier_name}
                      onChange={(e) => handleInputChange('supplier_name', e.target.value)}
                      placeholder="Enter supplier name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Supplier Contact
                    </label>
                    <Input
                      value={formData.supplier_contact}
                      onChange={(e) => handleInputChange('supplier_contact', e.target.value)}
                      placeholder="Enter supplier contact"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Notes
                  </label>
                  <Input
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    placeholder="Enter any additional notes"
                  />
                </div>
              </CardContent>
            </Card>

            {/* File Upload */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-lg text-blue-900">Upload Delivery Sheet</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center">
                  <FileText className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                  <p className="text-slate-600 mb-4">
                    Upload an image or PDF of your delivery sheet
                  </p>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="inline-flex items-center px-4 py-2 border border-blue-300 rounded-lg bg-white text-blue-700 hover:bg-blue-50 cursor-pointer"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Choose File
                  </label>
                  <p className="text-xs text-slate-500 mt-2">
                    Supported formats: JPG, PNG, PDF
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Processing Info */}
            <Card className="bg-yellow-50 border-yellow-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-yellow-900 mb-1">Processing Information</h4>
                    <p className="text-sm text-yellow-800">
                      The system will automatically process your delivery sheet and update inventory levels. 
                      This may take a few moments.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={uploading}
                className="flex-1 bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white"
              >
                {uploading ? (
                  <>
                    <div className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    Process Delivery Sheet
                  </>
                )}
              </Button>
              <Button
                type="button"
                onClick={onClose}
                variant="outline"
                className="flex-1"
                disabled={uploading}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
