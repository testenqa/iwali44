import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Search, Plus, Minus, Package, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ItemsForm({ items, selectedItems, onItemsConfirm, onBack, discount, onDiscountChange }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory && item.is_available;
  });

  const handleItemToggle = (item) => {
    const existingItem = selectedItems.find(si => si.id === item.id);
    if (existingItem) {
      // Remove item
      onItemsConfirm(
        selectedItems.filter(si => si.id !== item.id),
        calculateTotal(selectedItems.filter(si => si.id !== item.id))
      );
    } else {
      // Add item
      const newItem = {
        ...item,
        quantity: 1,
        amount: item.rate
      };
      onItemsConfirm(
        [...selectedItems, newItem],
        calculateTotal([...selectedItems, newItem])
      );
    }
  };

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      // Remove item
      const updatedItems = selectedItems.filter(si => si.id !== itemId);
      onItemsConfirm(updatedItems, calculateTotal(updatedItems));
    } else {
      // Update quantity
      const updatedItems = selectedItems.map(si => 
        si.id === itemId 
          ? { ...si, quantity: newQuantity, amount: si.rate * newQuantity }
          : si
      );
      onItemsConfirm(updatedItems, calculateTotal(updatedItems));
    }
  };

  const calculateTotal = (items) => {
    return items.reduce((sum, item) => sum + item.amount, 0);
  };

  const totalAmount = calculateTotal(selectedItems);
  const finalAmount = totalAmount - (discount || 0);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Select Items</h2>
        <p className="text-slate-600">Choose items for this sale</p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            placeholder="Search items by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 border border-slate-200 rounded-lg bg-white text-slate-900"
        >
          <option value="all">All Categories</option>
          <option value="Groceries">Groceries</option>
          <option value="Vegetables">Vegetables</option>
          <option value="Fruits">Fruits</option>
          <option value="Dairy">Dairy</option>
          <option value="Beverages">Beverages</option>
          <option value="Snacks">Snacks</option>
          <option value="Household">Household</option>
          <option value="Personal Care">Personal Care</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Available Items */}
        <div>
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Available Items</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            <AnimatePresence>
              {filteredItems.map(item => {
                const isSelected = selectedItems.some(si => si.id === item.id);
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <Card
                      className={`cursor-pointer transition-all duration-300 ${
                        isSelected 
                          ? 'bg-gradient-to-r from-teal-50 to-blue-50 border-teal-200' 
                          : 'bg-white/80 backdrop-blur-sm border-0 hover:shadow-md'
                      }`}
                      onClick={() => handleItemToggle(item)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                              <Package className="w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-slate-900">{item.name}</h4>
                              <p className="text-sm text-slate-500">
                                {item.category} • ₹{item.rate}/{item.unit}
                              </p>
                              <p className="text-xs text-slate-400">
                                Stock: {item.stock_quantity} {item.unit}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-slate-900">₹{item.rate}</p>
                            {isSelected && (
                              <Badge className="bg-teal-100 text-teal-700 mt-1">
                                Selected
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Selected Items */}
        <div>
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Selected Items</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            <AnimatePresence>
              {selectedItems.map(item => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <Card className="bg-gradient-to-r from-teal-50 to-blue-50 border-teal-200">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900">{item.name}</h4>
                          <p className="text-sm text-slate-500">₹{item.rate}/{item.unit}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="w-12 text-center font-medium">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleItemToggle(item)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="mt-2 text-right">
                        <p className="font-semibold text-slate-900">
                          ₹{item.amount.toFixed(2)}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Discount */}
          <div className="mt-6 p-4 bg-slate-50 rounded-lg">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Discount (₹)
            </label>
            <Input
              type="number"
              value={discount || 0}
              onChange={(e) => onDiscountChange(parseFloat(e.target.value) || 0)}
              placeholder="Enter discount amount"
              min="0"
              step="0.01"
            />
          </div>

          {/* Total */}
          <div className="mt-4 p-4 bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-600">Subtotal:</span>
              <span className="font-semibold">₹{totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-600">Discount:</span>
              <span className="font-semibold text-red-600">-₹{(discount || 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-lg font-bold text-slate-900 border-t border-slate-200 pt-2">
              <span>Total:</span>
              <span>₹{finalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button
          onClick={onBack}
          variant="outline"
          className="flex-1"
        >
          Back
        </Button>
        <Button
          onClick={() => onItemsConfirm(selectedItems, totalAmount)}
          className="flex-1 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white"
          disabled={selectedItems.length === 0}
        >
          Continue to Payment
        </Button>
      </div>
    </div>
  );
}
