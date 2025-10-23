import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { AlertTriangle, Package } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StockAlerts({ lowStockItems }) {
  if (lowStockItems.length === 0) {
    return null;
  }

  return (
    <Card className="bg-red-50 border-red-200 mb-6">
      <CardHeader>
        <CardTitle className="text-lg text-red-900 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Low Stock Alerts ({lowStockItems.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {lowStockItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-3 bg-white rounded-lg border border-red-200"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <Package className="w-4 h-4 text-red-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900 text-sm">{item.name}</h4>
                  <p className="text-xs text-slate-500">{item.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-red-600">
                    {item.stock_quantity} {item.unit}
                  </p>
                  <p className="text-xs text-slate-500">
                    Min: {item.min_stock_level}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
