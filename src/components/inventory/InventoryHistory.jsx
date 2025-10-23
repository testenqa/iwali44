import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Package, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

export default function InventoryHistory({ inventories, loading }) {
  if (loading) {
    return (
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="space-y-4">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="h-16 w-full animate-pulse bg-slate-200 rounded-md"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Package className="w-6 h-6" />
          Delivery History
        </CardTitle>
      </CardHeader>
      <CardContent>
        {inventories.length > 0 ? (
          <div className="space-y-4">
            <AnimatePresence>
              {inventories.map((inventory, index) => (
                <motion.div
                  key={inventory.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-teal-500 rounded-full flex items-center justify-center text-white font-bold">
                        📦
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900">{inventory.supplier_name}</h4>
                        <p className="text-sm text-slate-500">
                          {format(new Date(inventory.delivery_date), 'MMM d, yyyy')} • 
                          {inventory.total_items || 0} items • 
                          ₹{(inventory.total_cost || 0).toFixed(2)}
                        </p>
                        {inventory.invoice_number && (
                          <p className="text-xs text-slate-400">
                            Invoice: {inventory.invoice_number}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {inventory.status === 'completed' && (
                        <Badge className="bg-green-100 text-green-700">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Completed
                        </Badge>
                      )}
                      {inventory.status === 'processing' && (
                        <Badge className="bg-orange-100 text-orange-700">
                          <Clock className="w-3 h-3 mr-1" />
                          Processing
                        </Badge>
                      )}
                      {inventory.status === 'error' && (
                        <Badge variant="destructive">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Error
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  {/* Items List */}
                  {inventory.items_received && inventory.items_received.length > 0 && (
                    <div className="mt-3 ml-16">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {inventory.items_received.slice(0, 4).map((item, itemIndex) => (
                          <div key={itemIndex} className="text-xs text-slate-600 bg-white p-2 rounded">
                            {item.item_name} - {item.quantity_received} × ₹{item.cost_price}
                          </div>
                        ))}
                        {inventory.items_received.length > 4 && (
                          <div className="text-xs text-slate-500 bg-white p-2 rounded">
                            +{inventory.items_received.length - 4} more items
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500">
            <Package className="mx-auto h-12 w-12 text-slate-300 mb-4" />
            <h3 className="text-lg font-medium">No delivery history</h3>
            <p className="text-sm">Upload your first delivery sheet to get started</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
