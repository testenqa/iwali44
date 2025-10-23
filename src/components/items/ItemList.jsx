import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Edit, Trash2, Package, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ItemList({ items, loading, onEdit, onDelete, onToggleAvailability }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array(6).fill(0).map((_, i) => (
          <Card key={i} className="bg-white/80 p-6">
            <div className="h-32 w-full animate-pulse bg-slate-200 rounded-md"></div>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence>
        {items.map(item => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            layout
          >
            <Card className={`bg-white/80 backdrop-blur-sm border-0 shadow hover:shadow-md transition-all duration-300 ${
              !item.is_available ? 'opacity-60' : ''
            }`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                      <Package className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{item.name}</h3>
                      <p className="text-sm text-slate-500">{item.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {item.is_available ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                </div>

                {item.description && (
                  <p className="text-sm text-slate-600 mb-3 line-clamp-2">{item.description}</p>
                )}

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Rate:</span>
                    <span className="font-semibold text-slate-900">₹{item.rate}/{item.unit}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Stock:</span>
                    <span className={`font-semibold ${
                      item.stock_quantity <= item.min_stock_level ? 'text-red-600' : 'text-slate-900'
                    }`}>
                      {item.stock_quantity} {item.unit}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Min Level:</span>
                    <span className="text-sm text-slate-600">{item.min_stock_level} {item.unit}</span>
                  </div>
                </div>

                {/* Low Stock Alert */}
                {item.stock_quantity <= item.min_stock_level && item.is_available && (
                  <div className="mb-4 p-2 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                      <span className="text-sm text-red-700 font-medium">Low Stock Alert</span>
                    </div>
                  </div>
                )}

                {/* Status Badge */}
                <div className="mb-4">
                  <Badge className={
                    item.is_available 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }>
                    {item.is_available ? 'Available' : 'Unavailable'}
                  </Badge>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    onClick={() => onEdit(item)}
                    variant="outline"
                    size="sm"
                    className="flex-1"
                  >
                    <Edit className="w-3 h-3 mr-1" />
                    Edit
                  </Button>
                  <Button
                    onClick={() => onToggleAvailability(item)}
                    variant="outline"
                    size="sm"
                    className="flex-1"
                  >
                    {item.is_available ? 'Disable' : 'Enable'}
                  </Button>
                  <Button
                    onClick={() => onDelete(item.id)}
                    variant="outline"
                    size="sm"
                    className="text-red-600 border-red-200 hover:bg-red-50"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
