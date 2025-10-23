import React, { useState, useEffect } from "react";
import { Transaction, Customer, Item } from "../entities/all";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { ArrowLeft, Plus, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import CustomerForm from "../components/sale/CustomerForm";
import ItemsForm from "../components/sale/ItemsForm";
import PaymentForm from "../components/sale/PaymentForm";
import TransactionSummary from "../components/sale/TransactionSummary";
import WhatsAppMessage from "../components/sale/WhatsAppMessage";
import { useLanguage } from "../components/utils/LanguageContext";

export default function Dashboard() {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [customers, setCustomers] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saleData, setSaleData] = useState({
    customer: null,
    selectedItems: [],
    totalAmount: 0,
    discount: 0,
    paymentAmount: 0,
    paymentMode: 'Cash',
    notes: ''
  });
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const [savedTransaction, setSavedTransaction] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [customerData, itemData] = await Promise.all([
        Customer.list('-name').catch(() => []),
        Item.list('-name').catch(() => [])
      ]);
      setCustomers(customerData || []);
      setItems(itemData || []);
    } catch (error) {
      console.error('Error loading data:', error);
      setCustomers([]);
      setItems([]);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="p-6 bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 min-h-screen">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-5xl mb-4">🛒</div>
          <div className="text-3xl animate-spin mb-4">⏳</div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Loading...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Visual Header - smaller, cleaner */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">🛒</div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">{t("New Sale")}</h1>
          <div className="flex justify-center gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`w-7 h-7 rounded-full flex items-center justify-center text-base font-bold ${
                  i <= step 
                    ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white shadow' 
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                {i === 1 ? '👥' : i === 2 ? '📦' : i === 3 ? '💰' : '✅'}
              </div>
            ))}
          </div>
        </div>

        {!showWhatsApp ? (
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-2xl rounded-3xl overflow-hidden">
            <CardContent className="p-8">
              {step === 1 && (
                <CustomerForm 
                  customers={customers}
                  onCustomerSelect={(customer) => {
                    setSaleData(prev => ({ ...prev, customer }));
                    setStep(2);
                  }}
                />
              )}
              {step === 2 && (
                <ItemsForm 
                  items={items}
                  selectedItems={saleData.selectedItems}
                  onItemsConfirm={(selectedItems, totalAmount) => {
                    const finalAmount = totalAmount - (saleData.discount || 0);
                    setSaleData(prev => ({ 
                      ...prev, 
                      selectedItems: selectedItems || [], 
                      totalAmount: totalAmount || 0,
                      paymentAmount: finalAmount > 0 ? finalAmount : 0
                    }));
                    setStep(3);
                  }}
                  onBack={() => setStep(1)}
                  discount={saleData.discount}
                  onDiscountChange={(discount) => setSaleData(prev => ({...prev, discount}))}
                />
              )}
              {step === 3 && (
                <PaymentForm 
                  totalAmount={saleData.totalAmount || 0}
                  discount={saleData.discount || 0}
                  customerBalance={saleData.customer?.balance || 0}
                  onPaymentConfirm={(paymentData) => {
                    setSaleData(prev => ({ ...prev, ...paymentData }));
                    setStep(4);
                  }}
                  onBack={() => setStep(2)}
                />
              )}
              {step === 4 && (
                <TransactionSummary 
                  saleData={saleData}
                  onSave={async () => {
                    try {
                      const finalAmount = (saleData.totalAmount || 0) - (saleData.discount || 0);
                      const balanceAdjustment = (saleData.paymentAmount || 0) - finalAmount;
                      
                      const transactionData = {
                        customer_id: saleData.customer.id,
                        customer_name: saleData.customer.name,
                        customer_phone: saleData.customer.phone,
                        type: 'sale',
                        items: (saleData.selectedItems || []).map(item => ({
                          item_name: item.name,
                          quantity: item.quantity,
                          rate: item.rate,
                          amount: item.amount
                        })),
                        total_amount: finalAmount,
                        payment_amount: saleData.paymentAmount || 0,
                        payment_mode: saleData.paymentMode || 'Cash',
                        balance_adjustment: balanceAdjustment,
                        notes: saleData.notes || ''
                      };

                      const transaction = await Transaction.create(transactionData);
                      
                      const newBalance = (saleData.customer.balance || 0) + balanceAdjustment;
                      await Customer.update(saleData.customer.id, { balance: newBalance });

                      setSavedTransaction(transaction);
                      setShowWhatsApp(true);
                    } catch (error) {
                      console.error('Error saving transaction:', error);
                    }
                  }}
                  onBack={() => setStep(3)}
                />
              )}
            </CardContent>
          </Card>
        ) : (
          <WhatsAppMessage 
            transaction={savedTransaction}
            customer={saleData.customer}
            onNewSale={() => {
              setStep(1);
              setSaleData({
                customer: null,
                selectedItems: [],
                totalAmount: 0,
                discount: 0,
                paymentAmount: 0,
                paymentMode: 'Cash',
                notes: ''
              });
              setShowWhatsApp(false);
              setSavedTransaction(null);
              loadData(); // Reload data after a new sale, in case customer balances or items changed
            }}
          />
        )}
      </div>
    </div>
  );
}
