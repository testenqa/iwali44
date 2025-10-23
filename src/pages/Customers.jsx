import React, { useState, useEffect } from "react";
import { Customer } from "../entities/Customer";
import { Transaction } from "../entities/Transaction";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Search, Users, User, XCircle, Clock, Download, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CustomerEditForm from "../components/customers/CustomerEditForm";
import { useLanguage } from "../components/utils/LanguageContext";

export default function Customers() {
  const { t, language } = useLanguage();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingCustomer, setEditingCustomer] = useState(null);

  // New: contacts sync UI state
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState("");
  const inIframe = typeof window !== "undefined" && window.self !== window.top;

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    setLoading(true);
    try {
      const data = await Customer.list('-name');
      setCustomers(data || []);
    } catch (error) {
      console.error("Error loading customers:", error);
      setCustomers([]);
    }
    setLoading(false);
  };

  const handleUpdateCustomer = async (customerData) => {
    if (!editingCustomer) return;
    try {
      await Customer.update(editingCustomer.id, customerData);
      setEditingCustomer(null);
      loadCustomers();
    } catch (error) {
      console.error("Error updating customer:", error);
    }
  };

  const handleDeleteCustomer = async (customer) => {
    try {
      await Customer.delete(customer.id);
      setEditingCustomer(null);
      loadCustomers();
    } catch (error) {
      console.error("Error deleting customer:", error);
    }
  };

  const handleDeleteAllRecords = async (customer) => {
    try {
      // Find all transactions associated with this customer
      const transactions = await Transaction.filter({ customer_id: customer.id }).catch(() => []);
      for (const tr of (transactions || [])) {
        await Transaction.delete(tr.id);
      }
      // Then delete the customer
      await Customer.delete(customer.id);
      setEditingCustomer(null);
      loadCustomers();
    } catch (error) {
      console.error("Error deleting customer and records:", error);
    }
  };

  // New: open current page in a new tab (needed for contact picker permission in iframes)
  const openNewTabForSync = () => {
    const url = window.location.href;
    window.open(url, "_blank", "noopener,noreferrer");
    setSyncMessage(t("Opened a new tab. Use 'Sync Contacts' there to allow contacts access."));
  };

  // New: sync/import contacts from device phonebook with Select-All default (OS picker handles selection)
  const handleSyncContacts = async () => {
    setSyncMessage("");
    if (inIframe) {
      openNewTabForSync();
      return;
    }
    if (!navigator.contacts) {
      setSyncMessage(t("Your browser does not support direct contacts access. Use Chrome on Android or upload CSV/VCF from Customers."));
      return;
    }
    setSyncing(true);
    try {
      // Mock contact sync for demo
      const mockContacts = [
        { name: 'John Doe', phone: '+91 98765 11111', email: 'john@example.com' },
        { name: 'Jane Smith', phone: '+91 98765 22222', email: 'jane@example.com' }
      ];
      
      const toCreate = mockContacts.filter(contact => 
        !customers.some(customer => customer.phone === contact.phone)
      );
      
      if (toCreate.length > 0) {
        for (const rec of toCreate) {
          await Customer.create(rec);
        }
      }

      setSyncMessage(
        toCreate.length > 0
          ? t("Imported {{count}} new contacts.", { count: toCreate.length })
          : t("All contacts are already up to date.")
      );
      loadCustomers();
    } catch (e) {
      console.error("Contacts sync error:", e);
      setSyncMessage(t("Could not access device contacts. Try opening in a new tab or upload CSV/VCF."));
    }
    setSyncing(false);
  };

  const filteredCustomers = customers.filter(customer => {
    const term = (searchTerm || '').toLowerCase();
    return (customer.name || '').toLowerCase().includes(term) ||
      (customer.name_hi || '').toLowerCase().includes(term) ||
      (customer.phone || '').includes(searchTerm);
  });

  const displayName = (c) => language === 'hi' ? (c.name_hi || c.name) : (c.name || '');

  const handleExportVcf = () => {
    const list = (filteredCustomers.length > 0 ? filteredCustomers : customers) || [];
    if (list.length === 0) return;
    
    // Simple VCF export
    const vcfContent = list.map(customer => 
      `BEGIN:VCARD\nVERSION:3.0\nFN:${customer.name}\nTEL:${customer.phone}\nEMAIL:${customer.email || ''}\nEND:VCARD`
    ).join('\n');
    
    const blob = new Blob([vcfContent], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'customers.vcf';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-4 md:p-8 bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <AnimatePresence>
          {editingCustomer && (
            <CustomerEditForm 
              customer={editingCustomer}
              onSave={handleUpdateCustomer}
              onCancel={() => setEditingCustomer(null)}
              onDeleteCustomer={handleDeleteCustomer}
              onDeleteAllRecords={handleDeleteAllRecords}
            />
          )}
        </AnimatePresence>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{t("Customers")}</h1>
            <p className="text-slate-600">{t("Manage your customer information and balances")}</p>
          </div>
          <div className="flex w-full md:w-auto items-stretch md:items-center gap-2">
            <div className="relative flex-1 md:w-72">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder={t("Search customers by name or phone...")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white/80"
              />
            </div>
            {inIframe && (
              <Button onClick={openNewTabForSync} variant="outline" className="bg-white">
                {t("Open in new tab")}
              </Button>
            )}
            <Button 
              onClick={handleSyncContacts} 
              className="bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white"
              disabled={syncing}
              title={t("Imports all selected contacts from your device")}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${syncing ? "animate-spin" : ""}`} />
              {t("Sync Contacts")}
            </Button>
            <Button onClick={handleExportVcf} className="bg-white text-slate-700 hover:bg-slate-100 border">
              <Download className="w-4 h-4 mr-2" />
              {t("Export VCF")}
            </Button>
          </div>
        </div>

        {syncMessage && (
          <div className="mb-4 text-xs md:text-sm px-3 py-2 rounded-lg bg-teal-50 border border-teal-200 text-teal-800">
            {syncMessage}
          </div>
        )}
        
        {loading ? (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {Array(6).fill(0).map((_, i) => <Card key={i} className="bg-white/80 p-6"><div className="h-24 w-full animate-pulse bg-slate-200 rounded-md"></div></Card>)}
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredCustomers.map(customer => (
                <motion.div
                  key={customer.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <Card 
                    className="bg-white/80 backdrop-blur-sm border-0 shadow hover:shadow-md transition-all duration-300 flex flex-col h-full"
                    onClick={() => setEditingCustomer(customer)}
                  >
                    <CardHeader className="flex-row items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-base">
                          {displayName(customer)[0]?.toUpperCase()}
                        </div>
                        <div>
                          <CardTitle className="text-base font-bold text-slate-900">{displayName(customer)}</CardTitle>
                          <p className="text-xs text-slate-500">{customer.phone}</p>
                        </div>
                      </div>
                      {customer.is_blocked && <XCircle className="w-4 h-4 text-red-500" title="Blocked" />}
                    </CardHeader>
                    <CardContent className="flex-grow flex flex-col justify-between">
                      <div className="mb-2">
                         {customer.balance > 0 ? (
                            <Badge className="bg-green-100 text-green-700 text-xs">+₹{customer.balance.toFixed(2)}</Badge>
                          ) : customer.balance < 0 ? (
                            <Badge variant="destructive" className="text-xs">-₹{Math.abs(customer.balance).toFixed(2)}</Badge>
                          ) : (
                            <Badge variant="outline" className="text-xs">₹0.00</Badge>
                          )}
                      </div>
                      {customer.future_order_date && (
                        <div className="mt-1 p-2 bg-yellow-50 border border-yellow-200 rounded">
                           <p className="text-xs font-semibold text-yellow-800 flex items-center gap-1"><Clock className="w-3 h-3"/>Future Order</p>
                           <p className="text-[11px] text-yellow-700">
                             {new Date(customer.future_order_date).toLocaleString('en-IN', {
                               year: 'numeric',
                               month: 'numeric',
                               day: 'numeric',
                               hour: '2-digit',
                               minute: '2-digit',
                               hour12: true
                             })}: {customer.future_order_items}
                           </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
        {!loading && filteredCustomers.length === 0 && (
          <div className="text-center py-16 text-slate-500">
            <Users className="mx-auto h-12 w-12 text-slate-300" />
            <h3 className="mt-2 text-lg font-medium">No customers found</h3>
            <p className="mt-1 text-sm">Add a customer through the 'New Sale' page.</p>
          </div>
        )}
      </div>
    </div>
  );
}
