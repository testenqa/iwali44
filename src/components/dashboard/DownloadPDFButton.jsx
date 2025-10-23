import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Download, FileText } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function DownloadPDFButton({ title, todayRevenue, totalCustomers, totalDue, totalAdvance, transactions, t }) {
  const [downloading, setDownloading] = useState(false);

  const generatePDF = async () => {
    setDownloading(true);
    try {
      const pdf = new jsPDF();
      
      // Add title
      pdf.setFontSize(20);
      pdf.text(title, 20, 30);
      
      // Add date
      pdf.setFontSize(12);
      pdf.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 45);
      
      // Add stats
      pdf.setFontSize(14);
      pdf.text('Summary Statistics', 20, 65);
      
      pdf.setFontSize(10);
      pdf.text(`Today's Revenue: ₹${todayRevenue.toFixed(2)}`, 20, 80);
      pdf.text(`Total Customers: ${totalCustomers}`, 20, 90);
      pdf.text(`Amount Due: ₹${totalDue.toFixed(2)}`, 20, 100);
      pdf.text(`Advance Received: ₹${totalAdvance.toFixed(2)}`, 20, 110);
      
      // Add recent transactions
      if (transactions && transactions.length > 0) {
        pdf.setFontSize(14);
        pdf.text('Recent Transactions', 20, 130);
        
        pdf.setFontSize(8);
        let y = 145;
        transactions.slice(0, 20).forEach((transaction, index) => {
          if (y > 280) {
            pdf.addPage();
            y = 20;
          }
          
          const date = new Date(transaction.created_at).toLocaleDateString();
          const amount = transaction.total_amount?.toFixed(2) || '0.00';
          const customer = transaction.customer_name || 'Unknown';
          
          pdf.text(`${index + 1}. ${customer} - ₹${amount} (${date})`, 20, y);
          y += 5;
        });
      }
      
      // Save the PDF
      pdf.save(`${title.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Button
      onClick={generatePDF}
      disabled={downloading}
      variant="outline"
      className="bg-white text-slate-700 hover:bg-slate-100 border"
    >
      {downloading ? (
        <>
          <div className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-slate-400 border-t-transparent" />
          Generating...
        </>
      ) : (
        <>
          <Download className="w-4 h-4 mr-2" />
          Download PDF
        </>
      )}
    </Button>
  );
}
