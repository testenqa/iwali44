import React, { useState, useEffect } from "react";
import { Inventory as InventoryEntity, Item } from "../entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Plus, Package, Truck, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import InventoryUploadForm from "../components/inventory/InventoryUploadForm";
import InventoryHistory from "../components/inventory/InventoryHistory";
import InventorySheetTemplate from "../components/inventory/InventorySheetTemplate";

export default function Inventory() {
  const [inventories, setInventories] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUpload, setShowUpload] = useState(false);
  const [showTemplate, setShowTemplate] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [inventoryData, itemData] = await Promise.all([
        InventoryEntity.list('-delivery_date', 50).catch(() => []),
        Item.list('-name').catch(() => [])
      ]);
      setInventories(inventoryData || []);
      setItems(itemData || []);
    } catch (error) {
      console.error('Error loading inventory data:', error);
      setInventories([]);
      setItems([]);
    }
    setLoading(false);
  };

  const handleInventoryProcessed = () => {
    setShowUpload(false);
    loadData();
  };

  const recentDeliveries = inventories.slice(0, 5);
  const totalDeliveries = inventories.length;
  const pendingProcessing = inventories.filter(i => i.status === 'processing').length;

  return (
    <div className="p-4 md:p-8 bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2 flex items-center gap-3">
              📦 Inventory Management
            </h1>
            <p className="text-slate-600">Upload supplier delivery sheets to auto-update inventory</p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setShowTemplate(true)}
              className="bg-white/80"
            >
              📋 View Template
            </Button>
            <Button 
              onClick={() => setShowUpload(true)}
              className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white shadow-lg"
            >
              <Plus className="w-4 h-4 mr-2" />
              📷 Upload Delivery Sheet
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <Truck className="w-6 h-6 text-blue-600" />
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
                  <Clock className="w-6 h-6 text-orange-600" />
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
                          📅 {format(new Date(delivery.delivery_date), 'MMM d, yyyy')} • 
                          📋 {delivery.total_items || 0} items • 
                          💰 ₹{(delivery.total_cost || 0).toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {delivery.status === 'completed' && (
                        <Badge className="bg-green-100 text-green-700">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          ✅ Completed
                        </Badge>
                      )}
                      {delivery.status === 'processing' && (
                        <Badge className="bg-orange-100 text-orange-700">
                          <Clock className="w-3 h-3 mr-1" />
                          ⏳ Processing
                        </Badge>
                      )}
                      {delivery.status === 'error' && (
                        <Badge variant="destructive">
                          <AlertCircle className="w-3 h-3 mr-1" />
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
      </div>
    </div>
  );
}
