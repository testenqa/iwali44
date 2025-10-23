import React, { useState, useEffect } from "react";
import { Transaction, Customer, Item } from "../entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Search, RotateCcw, ArrowLeft, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../components/utils/LanguageContext";

export default function Returns() {
  const { t } = useLanguage();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [returnItems, setReturnItems] = useState([]);
  const [returnReason, setReturnReason] = useState('');

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    setLoading(true);
    try {
      const data = await Transaction.list('-created_at', 50);
      // Only show sale transactions for returns
      const saleTransactions = data.filter(t => t.type === 'sale');
      setTransactions(saleTransactions || []);
    } catch (error) {
      console.error("Error loading transactions:", error);
      setTransactions([]);
    }
    setLoading(false);
  };

  const handleReturnTransaction = (transaction) => {
    setSelectedTransaction(transaction);
    setReturnItems(transaction.items.map(item => ({ ...item, returnQuantity: 0 })));
    setReturnReason('');
  };

  const handleReturnQuantityChange = (itemIndex, quantity) => {
    const maxQuantity = returnItems[itemIndex].quantity;
    const returnQuantity = Math.min(Math.max(0, quantity), maxQuantity);
    
    setReturnItems(prev => prev.map((item, index) => 
      index === itemIndex ? { ...item, returnQuantity } : item
    ));
  };

  const processReturn = async () => {
    if (!selectedTransaction) return;

    try {
      const itemsToReturn = returnItems.filter(item => item.returnQuantity > 0);
      
      if (itemsToReturn.length === 0) {
        alert('Please select items to return');
        return;
      }

      const returnTransaction = {
        customer_id: selectedTransaction.customer_id,
        customer_name: selectedTransaction.customer_name,
        customer_phone: selectedTransaction.customer_phone,
        type: 'return',
        items: itemsToReturn.map(item => ({
          item_name: item.item_name,
          quantity: item.returnQuantity,
          rate: item.rate,
          amount: item.rate * item.returnQuantity
        })),
        total_amount: itemsToReturn.reduce((sum, item) => sum + (item.rate * item.returnQuantity), 0),
        payment_amount: 0,
        payment_mode: 'Refund',
        notes: `Return: ${returnReason || 'No reason provided'}`,
        original_transaction_id: selectedTransaction.id
      };

      await Transaction.create(returnTransaction);
      
      // Update customer balance (refund amount)
      const refundAmount = returnTransaction.total_amount;
      const customer = await Customer.list().then(customers => 
        customers.find(c => c.id === selectedTransaction.customer_id)
      );
      
      if (customer) {
        await Customer.update(customer.id, { 
          balance: customer.balance + refundAmount 
        });
      }

      setSelectedTransaction(null);
      setReturnItems([]);
      setReturnReason('');
      loadTransactions();
      
      alert('Return processed successfully');
    } catch (error) {
      console.error('Error processing return:', error);
      alert('Error processing return');
    }
  };

  const filteredTransactions = transactions.filter(transaction => {
    const term = (searchTerm || '').toLowerCase();
    return (transaction.customer_name || '').toLowerCase().includes(term) ||
      (transaction.customer_phone || '').includes(searchTerm) ||
      (transaction.id || '').includes(searchTerm);
  });

  return (
    <div className="p-4 md:p-8 bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2 flex items-center gap-3">
              <RotateCcw className="w-8 h-8 text-red-500" />
              Returns & Refunds
            </h1>
            <p className="text-slate-600">Process returns and refunds for previous sales</p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <Input
              placeholder="Search transactions by customer name, phone, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white/80"
            />
          </div>
        </div>

        {/* Transactions List */}
        <div className="grid gap-4">
          {loading ? (
            Array(5).fill(0).map((_, i) => (
              <Card key={i} className="bg-white/80 p-6">
                <div className="h-20 w-full animate-pulse bg-slate-200 rounded-md"></div>
              </Card>
            ))
          ) : (
            <AnimatePresence>
              {filteredTransactions.map(transaction => (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <Card className="bg-white/80 backdrop-blur-sm border-0 shadow hover:shadow-md transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-4 mb-2">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                              {transaction.customer_name[0]?.toUpperCase()}
                            </div>
                            <div>
                              <h3 className="font-semibold text-slate-900">{transaction.customer_name}</h3>
                              <p className="text-sm text-slate-500">{transaction.customer_phone}</p>
                              <p className="text-xs text-slate-400">
                                {new Date(transaction.created_at).toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="ml-16">
                            <div className="flex flex-wrap gap-2 mb-2">
                              {transaction.items.map((item, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {item.item_name} x{item.quantity}
                                </Badge>
                              ))}
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                              <span className="font-medium">Total: ₹{transaction.total_amount}</span>
                              <span className="text-slate-500">Payment: {transaction.payment_mode}</span>
                            </div>
                          </div>
                        </div>
                        <Button
                          onClick={() => handleReturnTransaction(transaction)}
                          className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white"
                        >
                          <RotateCcw className="w-4 h-4 mr-2" />
                          Process Return
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {!loading && filteredTransactions.length === 0 && (
          <div className="text-center py-16 text-slate-500">
            <RotateCcw className="mx-auto h-12 w-12 text-slate-300" />
            <h3 className="mt-2 text-lg font-medium">No transactions found</h3>
            <p className="mt-1 text-sm">No sale transactions available for returns</p>
          </div>
        )}

        {/* Return Modal */}
        <AnimatePresence>
          {selectedTransaction && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-slate-900">Process Return</h2>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setSelectedTransaction(null);
                        setReturnItems([]);
                        setReturnReason('');
                      }}
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <h3 className="font-semibold text-slate-900 mb-2">Original Transaction</h3>
                      <p className="text-sm text-slate-600">
                        Customer: {selectedTransaction.customer_name} ({selectedTransaction.customer_phone})
                      </p>
                      <p className="text-sm text-slate-600">
                        Date: {new Date(selectedTransaction.created_at).toLocaleString()}
                      </p>
                      <p className="text-sm text-slate-600">
                        Total: ₹{selectedTransaction.total_amount}
                      </p>
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-900 mb-3">Select Items to Return</h3>
                      <div className="space-y-3">
                        {returnItems.map((item, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                            <div className="flex-1">
                              <p className="font-medium text-slate-900">{item.item_name}</p>
                              <p className="text-sm text-slate-500">
                                Rate: ₹{item.rate} | Available: {item.quantity}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleReturnQuantityChange(index, item.returnQuantity - 1)}
                                disabled={item.returnQuantity <= 0}
                              >
                                -
                              </Button>
                              <span className="w-12 text-center font-medium">{item.returnQuantity}</span>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleReturnQuantityChange(index, item.returnQuantity + 1)}
                                disabled={item.returnQuantity >= item.quantity}
                              >
                                +
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Return Reason
                      </label>
                      <Input
                        placeholder="Enter reason for return..."
                        value={returnReason}
                        onChange={(e) => setReturnReason(e.target.value)}
                      />
                    </div>

                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                      <h4 className="font-semibold text-red-900 mb-2">Refund Summary</h4>
                      <p className="text-sm text-red-700">
                        Total Refund Amount: ₹{returnItems.reduce((sum, item) => 
                          sum + (item.rate * item.returnQuantity), 0
                        ).toFixed(2)}
                      </p>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button
                        onClick={processReturn}
                        className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white"
                        disabled={returnItems.every(item => item.returnQuantity === 0)}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Process Return
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setSelectedTransaction(null);
                          setReturnItems([]);
                          setReturnReason('');
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
