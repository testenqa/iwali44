import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Users, TrendingUp, TrendingDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TopCustomers({ customers, loading }) {
  if (loading) {
    return (
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-slate-900">Top Customers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array(5).fill(0).map((_, i) => (
              <div key={i} className="h-16 w-full animate-pulse bg-slate-200 rounded-md"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  // Sort customers by total purchases
  const sortedCustomers = [...customers]
    .sort((a, b) => (b.total_purchases || 0) - (a.total_purchases || 0))
    .slice(0, 10);

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Users className="w-6 h-6" />
          Top Customers
        </CardTitle>
      </CardHeader>
      <CardContent>
        {sortedCustomers.length > 0 ? (
          <div className="space-y-3">
            <AnimatePresence>
              {sortedCustomers.map((customer, index) => (
                <motion.div
                  key={customer.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {customer.name[0]?.toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{customer.name}</p>
                      <p className="text-xs text-slate-500">{customer.phone}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-slate-900">
                        ₹{(customer.total_purchases || 0).toFixed(2)}
                      </span>
                      {customer.balance > 0 ? (
                        <TrendingUp className="w-3 h-3 text-green-500" />
                      ) : customer.balance < 0 ? (
                        <TrendingDown className="w-3 h-3 text-red-500" />
                      ) : null}
                    </div>
                    <div className="flex items-center gap-2">
                      {customer.balance > 0 ? (
                        <Badge className="bg-green-100 text-green-700 text-xs">
                          +₹{customer.balance.toFixed(2)}
                        </Badge>
                      ) : customer.balance < 0 ? (
                        <Badge variant="destructive" className="text-xs">
                          -₹{Math.abs(customer.balance).toFixed(2)}
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-xs">
                          ₹0.00
                        </Badge>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500">
            <Users className="mx-auto h-12 w-12 text-slate-300 mb-4" />
            <h3 className="text-lg font-medium">No customers yet</h3>
            <p className="text-sm">Add customers to see them here</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
