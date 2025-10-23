import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { X, Save, Trash2, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CustomerEditForm({ customer, onSave, onCancel, onDeleteCustomer, onDeleteAllRecords }) {
  const [formData, setFormData] = useState({
    name: customer.name || '',
    name_hi: customer.name_hi || '',
    phone: customer.phone || '',
    email: customer.email || '',
    address: customer.address || '',
    balance: customer.balance || 0,
    is_blocked: customer.is_blocked || false,
    remarks: customer.remarks || '',
    future_order_date: customer.future_order_date || '',
    future_order_time: customer.future_order_time || '',
    future_order_items: customer.future_order_items || ''
  });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteType, setDeleteType] = useState('');

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onSave(formData);
  };

  const handleDelete = (type) => {
    setDeleteType(type);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    if (deleteType === 'customer') {
      onDeleteCustomer(customer);
    } else if (deleteType === 'all') {
      onDeleteAllRecords(customer);
    }
    setShowDeleteConfirm(false);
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
            <h2 className="text-xl font-bold text-slate-900">Edit Customer</h2>
            <Button
              variant="ghost"
              onClick={onCancel}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-6">
            {/* Basic Information */}
            <Card className="bg-slate-50 border-slate-200">
              <CardHeader>
                <CardTitle className="text-lg text-slate-900">Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Name (English) *
                    </label>
                    <Input
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter customer name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Name (Hindi)
                    </label>
                    <Input
                      value={formData.name_hi}
                      onChange={(e) => handleInputChange('name_hi', e.target.value)}
                      placeholder="Enter customer name in Hindi"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Phone Number *
                    </label>
                    <Input
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="Enter phone number"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter email address"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Address
                  </label>
                  <Input
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Enter customer address"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Financial Information */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-lg text-blue-900">Financial Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Current Balance (₹)
                  </label>
                  <Input
                    type="number"
                    value={formData.balance}
                    onChange={(e) => handleInputChange('balance', parseFloat(e.target.value) || 0)}
                    placeholder="Enter current balance"
                    step="0.01"
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    Positive = Advance payment, Negative = Amount due
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="is_blocked"
                    checked={formData.is_blocked}
                    onChange={(e) => handleInputChange('is_blocked', e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  <label htmlFor="is_blocked" className="text-sm font-medium text-slate-700">
                    Block customer from new sales
                  </label>
                </div>
              </CardContent>
            </Card>

            {/* Future Order Information */}
            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-lg text-green-900">Future Order</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Future Order Date
                    </label>
                    <Input
                      type="date"
                      value={formData.future_order_date}
                      onChange={(e) => handleInputChange('future_order_date', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Future Order Time
                    </label>
                    <Input
                      type="time"
                      value={formData.future_order_time}
                      onChange={(e) => handleInputChange('future_order_time', e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Future Order Items
                  </label>
                  <Input
                    value={formData.future_order_items}
                    onChange={(e) => handleInputChange('future_order_items', e.target.value)}
                    placeholder="Enter items for future order"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Remarks */}
            <Card className="bg-yellow-50 border-yellow-200">
              <CardHeader>
                <CardTitle className="text-lg text-yellow-900">Remarks</CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Additional Notes
                  </label>
                  <Input
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value)}
                    placeholder="Enter any additional remarks"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={handleSave}
                className="flex-1 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
              <Button
                onClick={onCancel}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>

            {/* Delete Actions */}
            <div className="border-t border-slate-200 pt-4">
              <h4 className="text-sm font-medium text-slate-700 mb-3">Danger Zone</h4>
              <div className="flex gap-3">
                <Button
                  onClick={() => handleDelete('customer')}
                  variant="outline"
                  className="text-red-600 border-red-200 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Customer Only
                </Button>
                <Button
                  onClick={() => handleDelete('all')}
                  variant="outline"
                  className="text-red-600 border-red-200 hover:bg-red-50"
                >
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Delete Customer & All Records
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-60">
            <Card className="max-w-md w-full">
              <CardContent className="p-6">
                <div className="text-center">
                  <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    Confirm Deletion
                  </h3>
                  <p className="text-slate-600 mb-6">
                    {deleteType === 'customer' 
                      ? 'Are you sure you want to delete this customer? This action cannot be undone.'
                      : 'Are you sure you want to delete this customer and ALL their transaction records? This action cannot be undone.'
                    }
                  </p>
                  <div className="flex gap-3">
                    <Button
                      onClick={confirmDelete}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white"
                    >
                      Yes, Delete
                    </Button>
                    <Button
                      onClick={() => setShowDeleteConfirm(false)}
                      variant="outline"
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </motion.div>
    </div>
  );
}
