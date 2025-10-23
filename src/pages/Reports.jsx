import React, { useState, useEffect } from "react";
import { Transaction, Customer, Item } from "../entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { 
    TrendingUp, 
    Users, 
    ShoppingCart, 
    IndianRupee,
    Plus
} from "lucide-react";
import { format } from "date-fns";
import StatsCard from "../components/dashboard/StatsCard";
import RecentTransactions from "../components/dashboard/RecentTransactions";
import TopCustomers from "../components/dashboard/TopCustomers";
import { useLanguage } from "../components/utils/LanguageContext";
import DownloadPDFButton from "../components/dashboard/DownloadPDFButton";

export default function Reports() {
  const { t } = useLanguage();
  const [transactions, setTransactions] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [transactionData, customerData] = await Promise.all([
        Transaction.list('-created_at', 20),
        Customer.list('-updated_at', 50)
      ]);
      setTransactions(transactionData || []);
      setCustomers(customerData || []);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      setTransactions([]);
      setCustomers([]);
    }
    setLoading(false);
  };

  const todayTransactions = (transactions || []).filter(t => {
    const today = new Date();
    const transactionDate = new Date(t.created_at);
    return transactionDate.toDateString() === today.toDateString();
  });

  const todayRevenue = todayTransactions
    .filter(t => t.type === 'sale')
    .reduce((sum, t) => sum + (t.total_amount || 0), 0);

  const totalDue = (customers || []).reduce((sum, c) => sum + (c.balance < 0 ? Math.abs(c.balance) : 0), 0);
  const totalAdvance = (customers || []).reduce((sum, c) => sum + (c.balance > 0 ? c.balance : 0), 0);

  return (
    <div className="p-4 md:p-8 bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{t("Reports & Overview")}</h1>
            <p className="text-slate-600">{t("Welcome back! Here's your store overview")}</p>
          </div>
          <div className="flex gap-3">
            <DownloadPDFButton 
              title={t("Reports & Overview")}
              todayRevenue={todayRevenue}
              totalCustomers={customers.length}
              totalDue={totalDue}
              totalAdvance={totalAdvance}
              transactions={transactions}
              t={t}
            />
            <Link to="/dashboard">
              <Button className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white shadow-lg">
                <Plus className="w-4 h-4 mr-2" />
                {t("New Sale")}
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title={t("Today's Revenue")}
            value={`₹${todayRevenue.toFixed(2)}`}
            icon={IndianRupee}
            trend={t("{{count}} sales today", { count: todayTransactions.filter(t => t.type === 'sale').length })}
            bgGradient="from-green-500 to-emerald-600"
          />
          <StatsCard
            title={t("Total Customers")}
            value={customers.length}
            icon={Users}
            trend={t("All time")}
            bgGradient="from-blue-500 to-cyan-600"
          />
          <StatsCard
            title={t("Amount Due")}
            value={`₹${totalDue.toFixed(2)}`}
            icon={TrendingUp}
            trend={t("To be collected")}
            bgGradient="from-red-500 to-pink-600"
          />
          <StatsCard
            title={t("Advance Received")}
            value={`₹${totalAdvance.toFixed(2)}`}
            icon={ShoppingCart}
            trend={t("Customer advances")}
            bgGradient="from-purple-500 to-indigo-600"
          />
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RecentTransactions transactions={transactions} loading={loading} />
          </div>
          <div>
            <TopCustomers customers={customers} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
}
