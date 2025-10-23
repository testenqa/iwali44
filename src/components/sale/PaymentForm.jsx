import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { CreditCard, Smartphone, Banknote, ArrowLeft, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PaymentForm({ totalAmount, discount, customerBalance, onPaymentConfirm, onBack }) {
  const [paymentMode, setPaymentMode] = useState('Cash');
  const [paymentAmount, setPaymentAmount] = useState(totalAmount - (discount || 0));
  const [notes, setNotes] = useState('');

  const finalAmount = totalAmount - (discount || 0);
  const balanceAdjustment = paymentAmount - finalAmount;
  const newBalance = customerBalance + balanceAdjustment;

  const paymentModes = [
    { id: 'Cash', label: 'Cash', icon: Banknote, color: 'from-green-500 to-emerald-600' },
    { id: 'UPI', label: 'UPI', icon: Smartphone, color: 'from-blue-500 to-cyan-600' },
    { id: 'Card', label: 'Card', icon: CreditCard, color: 'from-purple-500 to-indigo-600' },
    { id: 'Bank Transfer', label: 'Bank Transfer', icon: Banknote, color: 'from-orange-500 to-red-600' },
    { id: 'Cheque', label: 'Cheque', icon: CreditCard, color: 'from-gray-500 to-slate-600' }
  ];

  const handlePaymentAmountChange = (value) => {
    const amount = parseFloat(value) || 0;
    setPaymentAmount(amount);
  };

  const handleQuickAmount = (amount) => {
    setPaymentAmount(amount);
  };

  const handleSubmit = () => {
    onPaymentConfirm({
      paymentAmount,
      paymentMode,
      notes
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Payment Details</h2>
        <p className="text-slate-600">Complete the payment for this transaction</p>
      </div>

      {/* Amount Summary */}
      <Card className="bg-gradient-to-r from-slate-50 to-blue-50 border-slate-200">
        <CardContent className="p-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Subtotal:</span>
              <span className="font-semibold">₹{totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Discount:</span>
              <span className="font-semibold text-red-600">-₹{(discount || 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-lg font-bold text-slate-900 border-t border-slate-200 pt-3">
              <span>Total Amount:</span>
              <span>₹{finalAmount.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Mode Selection */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Payment Method</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {paymentModes.map(mode => (
            <motion.div
              key={mode.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card
                className={`cursor-pointer transition-all duration-300 ${
                  paymentMode === mode.id
                    ? 'ring-2 ring-teal-500 bg-gradient-to-r from-teal-50 to-blue-50'
                    : 'hover:shadow-md bg-white/80 backdrop-blur-sm border-0'
                }`}
                onClick={() => setPaymentMode(mode.id)}
              >
                <CardContent className="p-4 text-center">
                  <mode.icon className={`w-8 h-8 mx-auto mb-2 ${
                    paymentMode === mode.id ? 'text-teal-600' : 'text-slate-600'
                  }`} />
                  <p className={`font-medium ${
                    paymentMode === mode.id ? 'text-teal-900' : 'text-slate-900'
                  }`}>
                    {mode.label}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Payment Amount */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Payment Amount</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Amount Paid (₹)
            </label>
            <Input
              type="number"
              value={paymentAmount}
              onChange={(e) => handlePaymentAmountChange(e.target.value)}
              placeholder="Enter payment amount"
              min="0"
              step="0.01"
              className="text-lg"
            />
          </div>

          {/* Quick Amount Buttons */}
          <div>
            <p className="text-sm text-slate-600 mb-2">Quick Amount:</p>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickAmount(finalAmount)}
              >
                Full Amount (₹{finalAmount.toFixed(2)})
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickAmount(finalAmount / 2)}
              >
                Half (₹{(finalAmount / 2).toFixed(2)})
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickAmount(0)}
              >
                No Payment
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Balance Impact */}
      {Math.abs(balanceAdjustment) > 0.01 && (
        <Card className={`${
          balanceAdjustment > 0 
            ? 'bg-green-50 border-green-200' 
            : 'bg-red-50 border-red-200'
        }`}>
          <CardContent className="p-4">
            <h4 className="font-semibold text-slate-900 mb-2">Customer Balance Impact</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Current Balance:</span>
                <span className="font-medium">₹{customerBalance.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Adjustment:</span>
                <span className={`font-medium ${
                  balanceAdjustment > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {balanceAdjustment > 0 ? '+' : ''}₹{balanceAdjustment.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between font-semibold border-t border-slate-200 pt-2">
                <span>New Balance:</span>
                <span className={newBalance >= 0 ? 'text-green-600' : 'text-red-600'}>
                  ₹{newBalance.toFixed(2)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Notes (Optional)
        </label>
        <Input
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add any notes for this transaction..."
        />
      </div>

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
          onClick={handleSubmit}
          className="flex-1 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white"
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          Complete Payment
        </Button>
      </div>
    </div>
  );
}
