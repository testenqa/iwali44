import React, { useState, useEffect } from "react";
import { Store } from "../entities/Store";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Settings, Store as StoreIcon, User, CreditCard, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "../components/utils/LanguageContext";

export default function ShopOwner() {
  const { t } = useLanguage();
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    loadStoreData();
  }, []);

  const loadStoreData = async () => {
    setLoading(true);
    try {
      const storeData = await Store.get();
      setStore(storeData);
      setFormData(storeData);
    } catch (error) {
      console.error('Error loading store data:', error);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    try {
      await Store.update(formData);
      setStore(formData);
      setEditing(false);
      alert('Store settings updated successfully');
    } catch (error) {
      console.error('Error updating store:', error);
      alert('Error updating store settings');
    }
  };

  const handleCancel = () => {
    setFormData(store);
    setEditing(false);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (loading) {
    return (
      <div className="p-6 bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 min-h-screen">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-5xl mb-4">⚙️</div>
          <div className="text-3xl animate-spin mb-4">⏳</div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Loading...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2 flex items-center gap-3">
              <Settings className="w-8 h-8 text-slate-600" />
              Store Settings
            </h1>
            <p className="text-slate-600">Manage your store information and preferences</p>
          </div>
          <div className="flex gap-3">
            {editing ? (
              <>
                <Button
                  onClick={handleCancel}
                  variant="outline"
                  className="bg-white"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white shadow-lg"
                >
                  Save Changes
                </Button>
              </>
            ) : (
              <Button
                onClick={() => setEditing(true)}
                className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white shadow-lg"
              >
                Edit Settings
              </Button>
            )}
          </div>
        </div>

        <div className="grid gap-6">
          {/* Store Information */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <StoreIcon className="w-6 h-6 text-blue-600" />
                Store Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    App Name
                  </label>
                  <Input
                    value={formData.app_name || ''}
                    onChange={(e) => handleInputChange('app_name', e.target.value)}
                    disabled={!editing}
                    placeholder="Enter app name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Store Name
                  </label>
                  <Input
                    value={formData.store_name || ''}
                    onChange={(e) => handleInputChange('store_name', e.target.value)}
                    disabled={!editing}
                    placeholder="Enter store name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Store Address
                </label>
                <Input
                  value={formData.store_address || ''}
                  onChange={(e) => handleInputChange('store_address', e.target.value)}
                  disabled={!editing}
                  placeholder="Enter store address"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Phone Number
                  </label>
                  <Input
                    value={formData.store_phone || ''}
                    onChange={(e) => handleInputChange('store_phone', e.target.value)}
                    disabled={!editing}
                    placeholder="Enter phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    value={formData.store_email || ''}
                    onChange={(e) => handleInputChange('store_email', e.target.value)}
                    disabled={!editing}
                    placeholder="Enter email address"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Business Information */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <User className="w-6 h-6 text-green-600" />
                Business Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    GST Number
                  </label>
                  <Input
                    value={formData.gst_number || ''}
                    onChange={(e) => handleInputChange('gst_number', e.target.value)}
                    disabled={!editing}
                    placeholder="Enter GST number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Business Type
                  </label>
                  <select
                    value={formData.business_type || 'Grocery Store'}
                    onChange={(e) => handleInputChange('business_type', e.target.value)}
                    disabled={!editing}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white text-slate-900"
                  >
                    <option value="Grocery Store">Grocery Store</option>
                    <option value="Supermarket">Supermarket</option>
                    <option value="Convenience Store">Convenience Store</option>
                    <option value="Departmental Store">Departmental Store</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Default Tax Rate (%)
                  </label>
                  <Input
                    type="number"
                    value={formData.default_tax_rate || 0}
                    onChange={(e) => handleInputChange('default_tax_rate', parseFloat(e.target.value) || 0)}
                    disabled={!editing}
                    placeholder="Enter tax rate"
                    min="0"
                    max="100"
                    step="0.1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Store Hours
                  </label>
                  <Input
                    value={formData.store_hours || ''}
                    onChange={(e) => handleInputChange('store_hours', e.target.value)}
                    disabled={!editing}
                    placeholder="e.g., 9:00 AM - 9:00 PM"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Banking Information */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <CreditCard className="w-6 h-6 text-purple-600" />
                Banking Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Bank Name
                  </label>
                  <Input
                    value={formData.bank_name || ''}
                    onChange={(e) => handleInputChange('bank_name', e.target.value)}
                    disabled={!editing}
                    placeholder="Enter bank name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Account Number
                  </label>
                  <Input
                    value={formData.account_number || ''}
                    onChange={(e) => handleInputChange('account_number', e.target.value)}
                    disabled={!editing}
                    placeholder="Enter account number"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* System Information */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-6 h-6 text-orange-600" />
                System Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-600">Created:</p>
                  <p className="font-medium text-slate-900">
                    {store?.created_at ? new Date(store.created_at).toLocaleString() : 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-slate-600">Last Updated:</p>
                  <p className="font-medium text-slate-900">
                    {store?.updated_at ? new Date(store.updated_at).toLocaleString() : 'N/A'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
