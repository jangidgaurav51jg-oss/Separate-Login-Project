import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { mockInvoices } from '../../data/mockData';
import { FileDown, CreditCard, Receipt } from 'lucide-react';

export const InvoiceDetails = () => {
  const { id } = useParams();
  // Find invoice or default to the first one for prototype demo purposes if ID doesn't match
  const initialInvoice = mockInvoices.find(i => i.id === id) || mockInvoices[0];
  const [invoice, setInvoice] = useState(initialInvoice);
  const [isPaying, setIsPaying] = useState(false);

  if (!invoice) return <div>Invoice not found.</div>;

  const total = invoice.amount + invoice.tax - invoice.discount;

  const handlePayment = () => {
    setIsPaying(true);
    // Mock payment delay
    setTimeout(() => {
      setInvoice({
        ...invoice,
        status: 'Paid',
        history: [
          ...invoice.history,
          { date: new Date().toISOString().split('T')[0], action: 'Payment Received via Mock Gateway' }
        ]
      });
      setIsPaying(false);
    }, 1500);
  };

  return (
    <div className="invoice-details animate-fade-in">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="mb-2">Invoice {invoice.id}</h1>
          <p className="text-muted">Project: {invoice.projectName}</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="btn btn-secondary">
            <FileDown size={18} /> Download PDF
          </button>
          {invoice.status !== 'Paid' && (
            <button 
              className="btn btn-primary" 
              onClick={handlePayment} 
              disabled={isPaying}
            >
              <CreditCard size={18} /> {isPaying ? 'Processing...' : 'Pay Now'}
            </button>
          )}
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Invoice Summary */}
        <div className="glass-panel p-6">
          <div className="flex justify-between items-center mb-6 border-b pb-4" style={{ borderBottomColor: 'var(--surface-border)' }}>
            <div>
              <p className="text-muted text-sm mb-1">Status</p>
              <div className={`badge ${invoice.status === 'Paid' ? 'badge-success' : invoice.status === 'Overdue' ? 'badge-danger' : 'badge-warning'}`}>
                {invoice.status}
              </div>
            </div>
            <div className="text-right">
              <p className="text-muted text-sm mb-1">Total Amount Due</p>
              <h2 className={invoice.status === 'Paid' ? 'text-success' : ''}>
                ${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </h2>
            </div>
          </div>

          <div className="flex justify-between mb-6">
            <div>
              <p className="text-muted text-sm">Issue Date</p>
              <p className="font-medium">{invoice.issueDate}</p>
            </div>
            <div className="text-right">
              <p className="text-muted text-sm">Due Date</p>
              <p className="font-medium">{invoice.dueDate}</p>
            </div>
          </div>

          <h3 className="mb-4">Line Items</h3>
          <div className="flex-col gap-2 mb-6">
            <div className="flex justify-between text-xs text-muted uppercase tracking-wider pb-2 border-b" style={{ borderBottomColor: 'var(--surface-border)' }}>
              <span>Description</span>
              <span>Total</span>
            </div>
            {invoice.lineItems.map((item, idx) => (
              <div key={idx} className="flex justify-between py-2 border-b" style={{ borderBottomColor: 'rgba(255,255,255,0.05)' }}>
                <span>{item.description} <span className="text-muted text-sm">x{item.quantity}</span></span>
                <span>${item.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
            ))}
          </div>

          <div className="flex-col gap-2 ml-auto w-1/2">
            <div className="flex justify-between text-sm">
              <span className="text-muted">Subtotal</span>
              <span>${invoice.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted">Tax</span>
              <span>${invoice.tax.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            </div>
            {invoice.discount > 0 && (
              <div className="flex justify-between text-sm text-success">
                <span>Discount</span>
                <span>-${invoice.discount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
            )}
            <div className="flex justify-between font-bold pt-2 mt-2 border-t" style={{ borderTopColor: 'var(--surface-border)' }}>
              <span>Total</span>
              <span>${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>

        {/* Payment History */}
        <div className="glass-panel p-6 h-fit">
          <h3 className="flex items-center gap-2 mb-4">
            <Receipt size={20} /> Payment History
          </h3>
          <div className="flex-col gap-4 relative">
            <div className="absolute left-2.5 top-2 bottom-2 w-0.5" style={{ background: 'var(--surface-border)' }}></div>
            {invoice.history.map((event, idx) => (
              <div key={idx} className="flex gap-4 relative z-10">
                <div className="mt-1 bg-color rounded-full">
                  <div className="w-5 h-5 rounded-full border-2 border-primary bg-bg flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm mb-1">{event.action}</h4>
                  <p className="text-xs text-muted">{event.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};