import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ArrowLeft, Save, CheckCircle, User, Package, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TransactionSummary({ saleData, onSave, onBack }) {
  const finalAmount = (saleData.totalAmount || 0) - (saleData.discount || 0);
  const balanceAdjustment = (saleData.paymentAmount || 0) - finalAmount;
  const newBalance = (saleData.customer?.balance || 0) + balanceAdjustment;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Transaction Summary</h2>
        <p className="text-slate-600">Review and confirm the transaction details</p>
      </div>

      {/* Customer Information */}
      <Card className="bg-gradient-to-r from-blue-50 to-teal-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-lg text-blue-900 flex items-center gap-2">
            <User className="w-5 h-5" />
            Customer Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-slate-600">Name</p>
              <p className="font-semibold text-slate-900">{saleData.customer?.name}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Phone</p>
              <p className="font-semibold text-slate-900">{saleData.customer?.phone}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Email</p>
              <p className="font-semibold text-slate-900">{saleData.customer?.email || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Current Balance</p>
              <p className={`font-semibold ${
                (saleData.customer?.balance || 0) >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                ₹{(saleData.customer?.balance || 0).toFixed(2)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Items */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg text-slate-900 flex items-center gap-2">
            <Package className="w-5 h-5" />
            Items ({saleData.selectedItems?.length || 0})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {saleData.selectedItems?.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
              >
                <div className="flex-1">
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-500">
                    ₹{item.rate}/{item.unit} × {item.quantity}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-900">₹{item.amount.toFixed(2)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment Summary */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-lg text-green-900 flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Payment Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Subtotal:</span>
              <span className="font-semibold">₹{(saleData.totalAmount || 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Discount:</span>
              <span className="font-semibold text-red-600">-₹{(saleData.discount || 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-lg font-bold text-slate-900 border-t border-slate-200 pt-3">
              <span>Total Amount:</span>
              <span>₹{finalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Payment Mode:</span>
              <Badge className="bg-blue-100 text-blue-700">
                {saleData.paymentMode || 'Cash'}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Amount Paid:</span>
              <span className="font-semibold">₹{(saleData.paymentAmount || 0).toFixed(2)}</span>
            </div>
            {Math.abs(balanceAdjustment) > 0.01 && (
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Balance Adjustment:</span>
                <span className={`font-semibold ${
                  balanceAdjustment > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {balanceAdjustment > 0 ? '+' : ''}₹{balanceAdjustment.toFixed(2)}
                </span>
              </div>
            )}
            <div className="flex justify-between items-center text-lg font-bold text-slate-900 border-t border-slate-200 pt-3">
              <span>New Customer Balance:</span>
              <span className={newBalance >= 0 ? 'text-green-600' : 'text-red-600'}>
                ₹{newBalance.toFixed(2)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      {saleData.notes && (
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-4">
            <h4 className="font-semibold text-yellow-900 mb-2">Notes</h4>
            <p className="text-yellow-800">{saleData.notes}</p>
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Button
          onClick={onBack}
          variant="outline"
          className="flex-1"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button
          onClick={onSave}
          className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg"
        >
          <Save className="w-4 h-4 mr-2" />
          Save Transaction
        </Button>
      </div>

      {/* Success Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center p-4 bg-green-50 border border-green-200 rounded-lg"
      >
        <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
        <p className="text-green-800 font-medium">Ready to process transaction</p>
        <p className="text-green-600 text-sm">Click "Save Transaction" to complete the sale</p>
      </motion.div>
    </div>
  );
}
