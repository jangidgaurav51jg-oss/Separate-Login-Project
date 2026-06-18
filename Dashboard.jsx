import React from 'react';
import { Link } from 'react-router-dom';
import { mockProjects, mockInvoices } from '../../data/mockData';
import { CreditCard, CheckCircle, Clock, AlertCircle, FolderKanban } from 'lucide-react';

export const Dashboard = () => {
  // Compute some stats
  const activeProjects = mockProjects.filter(p => p.status !== 'Completed').length;
  const pendingInvoices = mockInvoices.filter(i => i.status !== 'Paid');
  const totalOutstanding = pendingInvoices.reduce((sum, inv) => sum + inv.amount, 0);

  // Get upcoming milestones across all active projects
  const upcomingMilestones = mockProjects
    .filter(p => p.status !== 'Completed')
    .flatMap(p => p.milestones.filter(m => m.status === 'Pending').map(m => ({ ...m, projectName: p.name })))
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 4);

  return (
    <div className="dashboard animate-fade-in">
      <h1 className="mb-6">Dashboard Overview</h1>

      {/* Summary Cards */}
      <div className="dashboard-grid mb-6">
        <div className="glass-card flex items-center gap-4">
          <div className="p-4 rounded-full" style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary-color)' }}>
            <FolderKanban size={24} />
          </div>
          <div>
            <p className="text-muted">Active Projects</p>
            <h2>{activeProjects}</h2>
          </div>
        </div>

        <div className="glass-card flex items-center gap-4">
          <div className="p-4 rounded-full" style={{ background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' }}>
            <CreditCard size={24} />
          </div>
          <div>
            <p className="text-muted">Outstanding Balance</p>
            <h2>${totalOutstanding.toLocaleString()}</h2>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Pending Invoices */}
        <div className="glass-panel p-6">
          <h3 className="flex items-center gap-2 mb-4">
            <AlertCircle size={20} color="var(--warning-color)" /> Action Required: Pending Invoices
          </h3>
          {pendingInvoices.length === 0 ? (
            <p className="text-muted">You have no pending invoices.</p>
          ) : (
            <div className="flex-col gap-4">
              {pendingInvoices.map(invoice => (
                <div key={invoice.id} className="flex justify-between items-center p-4 border rounded" style={{ borderColor: 'var(--surface-border)' }}>
                  <div>
                    <h4 className="mb-1">{invoice.projectName}</h4>
                    <p className="text-muted text-sm">{invoice.id} • Due: {invoice.dueDate}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-lg">${invoice.amount.toLocaleString()}</span>
                    <Link to={`/client-portal/invoices/${invoice.id}`} className="btn btn-primary">
                      Pay Now
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Milestones */}
        <div className="glass-panel p-6">
          <h3 className="flex items-center gap-2 mb-4">
            <Clock size={20} color="var(--primary-color)" /> Upcoming Milestones
          </h3>
          <div className="flex-col gap-4">
            {upcomingMilestones.map(milestone => (
              <div key={milestone.id} className="flex items-start gap-4">
                <div className="mt-1">
                  <CheckCircle size={16} color="var(--text-secondary)" />
                </div>
                <div>
                  <h4 className="mb-1 text-sm">{milestone.title}</h4>
                  <p className="text-muted text-xs">{milestone.projectName} • {milestone.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
