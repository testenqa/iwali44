import React, { useState, useEffect } from "react";
import { Item, Inventory as InventoryEntity } from "../entities/all";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Plus, Search, Package, AlertTriangle, Upload } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../components/utils/LanguageContext";
import ItemForm from "../components/items/ItemForm";
import ItemList from "../components/items/ItemList";
import StockAlerts from "../components/items/StockAlerts";
import InventoryUploadForm from "../components/inventory/InventoryUploadForm";
import InventoryHistory from "../components/inventory/InventoryHistory";
import InventorySheetTemplate from "../components/inventory/InventorySheetTemplate";

export default function Items() {
  const { t } = useLanguage();
  const [items, setItems] = useState([]);
  const [inventories, setInventories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showUpload, setShowUpload] = useState(false);
  const [showTemplate, setShowTemplate] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [itemData, inventoryData] = await Promise.all([
        Item.list('-name').catch(() => []),
        InventoryEntity.list('-delivery_date', 50).catch(() => [])
      ]);
      setItems(itemData || []);
      setInventories(inventoryData || []);
    } catch (error) {
      console.error('Error loading data:', error);
      setItems([]);
      setInventories([]);
    }
    setLoading(false);
  };

  const handleSaveItem = async (itemData) => {
    try {
      if (editingItem) {
        await Item.update(editingItem.id, itemData);
      } else {
        await Item.create(itemData);
      }
      setShowForm(false);
      setEditingItem(null);
      loadData();
    } catch (error) {
      console.error('Error saving item:', error);
    }
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDeleteItem = async (itemId) => {
    try {
      await Item.delete(itemId);
      loadData();
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const handleToggleAvailability = async (item) => {
    try {
      await Item.update(item.id, { ...item, is_available: !item.is_available });
      loadData();
    } catch (error) {
      console.error('Error updating availability:', error);
    }
  };

  const handleInventoryProcessed = () => {
    setShowUpload(false);
    loadData();
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const lowStockItems = items.filter(item => 
    item.stock_quantity <= item.min_stock_level && item.is_available
  );

  const recentDeliveries = inventories.slice(0, 5);
  const totalDeliveries = inventories.length;
  const pendingProcessing = inventories.filter(i => i.status === 'processing').length;

  return (
    <div className="p-4 md:p-8 bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{t("Items & Inventory")}</h1>
            <p className="text-slate-600">Manage your store's products and inventory</p>
          </div>
        </div>

        <Tabs defaultValue="items" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="items" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              {t("Items")}
            </TabsTrigger>
            <TabsTrigger value="inventory" className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Inventory
            </TabsTrigger>
          </TabsList>

          <TabsContent value="items" className="space-y-6">
            {/* Stats for Items */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-xl">
                      <Package className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-slate-600">Total Items</p>
                      <p className="text-2xl font-bold text-slate-900">{items.length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-100 rounded-xl">
                      <Package className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-slate-600">Available Items</p>
                      <p className="text-2xl font-bold text-slate-900">
                        {items.filter(i => i.is_available).length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-red-100 rounded-xl">
                      <AlertTriangle className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <p className="text-slate-600">Low Stock</p>
                      <p className="text-2xl font-bold text-slate-900">{lowStockItems.length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Low Stock Alerts */}
            {lowStockItems.length > 0 && (
              <StockAlerts lowStockItems={lowStockItems} />
            )}

            {/* Add Item Button */}
            <div className="flex justify-end mb-6">
              <Button 
                onClick={() => {
                  setShowForm(true);
                  setEditingItem(null);
                }}
                className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white shadow-lg"
              >
                <Plus className="w-4 h-4 mr-2" />
                {t("Add New Item")}
              </Button>
            </div>

            {/* Item Form Modal */}
            <AnimatePresence>
              {showForm && (
                <ItemForm 
                  item={editingItem}
                  onSave={handleSaveItem}
                  onCancel={() => {
                    setShowForm(false);
                    setEditingItem(null);
                  }}
                />
              )}
            </AnimatePresence>

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search items by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-white/80"
                />
              </div>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-slate-200 rounded-lg bg-white/80 text-slate-900"
              >
                <option value="all">All Categories</option>
                <option value="Groceries">{t("Groceries")}</option>
                <option value="Vegetables">{t("Vegetables")}</option>
                <option value="Fruits">{t("Fruits")}</option>
                <option value="Dairy">{t("Dairy")}</option>
                <option value="Beverages">{t("Beverages")}</option>
                <option value="Snacks">{t("Snacks")}</option>
                <option value="Household">{t("Household")}</option>
                <option value="Personal Care">{t("Personal Care")}</option>
                <option value="Other">{t("Other")}</option>
              </select>
            </div>

            {/* Items List */}
            <ItemList 
              items={filteredItems}
              loading={loading}
              onEdit={handleEditItem}
              onDelete={handleDeleteItem}
              onToggleAvailability={handleToggleAvailability}
            />
          </TabsContent>

          <TabsContent value="inventory" className="space-y-6">
            {/* Stats for Inventory */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-xl">
                      <Upload className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-slate-600 text-sm">📊 Total Deliveries</p>
                      <p className="text-2xl font-bold text-slate-900">{totalDeliveries}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-orange-100 rounded-xl">
                      <AlertTriangle className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-slate-600 text-sm">⏳ Processing</p>
                      <p className="text-2xl font-bold text-slate-900">{pendingProcessing}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-100 rounded-xl">
                      <Package className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-slate-600 text-sm">📋 Total Items</p>
                      <p className="text-2xl font-bold text-slate-900">{items.length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Inventory Actions */}
            <div className="flex gap-3 justify-end mb-6">
              <Button
                variant="outline"
                onClick={() => setShowTemplate(true)}
                className="bg-white/80"
              >
                📋 {t("View Template")}
              </Button>
              <Button 
                onClick={() => setShowUpload(true)}
                className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white shadow-lg"
              >
                <Plus className="w-4 h-4 mr-2" />
                📷 {t("Upload Delivery Sheet")}
              </Button>
            </div>

            {/* Upload Form Modal */}
            <AnimatePresence>
              {showUpload && (
                <InventoryUploadForm
                  items={items}
                  onClose={() => setShowUpload(false)}
                  onProcessed={handleInventoryProcessed}
                />
              )}
            </AnimatePresence>

            {/* Template Modal */}
            <AnimatePresence>
              {showTemplate && (
                <InventorySheetTemplate
                  items={items}
                  onClose={() => setShowTemplate(false)}
                />
              )}
            </AnimatePresence>

            {/* Recent Deliveries */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg mb-8">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  🚚 Recent Deliveries
                </CardTitle>
              </CardHeader>
              <CardContent>
                {recentDeliveries.length > 0 ? (
                  <div className="space-y-4">
                    {recentDeliveries.map((delivery) => (
                      <div key={delivery.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-teal-500 rounded-full flex items-center justify-center text-white font-bold">
                            📦
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">🏪 {delivery.supplier_name}</p>
                            <p className="text-sm text-slate-500">
                              📅 {new Date(delivery.delivery_date).toLocaleDateString()} • 
                              📋 {delivery.total_items || 0} items • 
                              💰 ₹{(delivery.total_cost || 0).toFixed(2)}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {delivery.status === 'completed' && (
                            <Badge className="bg-green-100 text-green-700">
                              ✅ Completed
                            </Badge>
                          )}
                          {delivery.status === 'processing' && (
                            <Badge className="bg-orange-100 text-orange-700">
                              ⏳ Processing
                            </Badge>
                          )}
                          {delivery.status === 'error' && (
                            <Badge variant="destructive">
                              ❌ Error
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-500">
                    <div className="text-4xl mb-2">📦</div>
                    <p>No deliveries recorded yet</p>
                    <p className="text-xs mt-2">Upload your first inventory sheet above</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Full History */}
            <InventoryHistory inventories={inventories} loading={loading} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
