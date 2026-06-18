export const mockUser = {
  id: 'usr_1',
  name: 'Jane Doe',
  company: 'Acme Corp',
  email: 'jane.doe@acmecorp.com',
  role: 'CLIENT', // 'ADMIN' or 'CLIENT'
};

export const mockProjects = [
  {
    id: 'prj_1',
    name: 'Website Redesign',
    status: 'In Progress', // 'Not Started', 'In Progress', 'In Review', 'Completed'
    description: 'Complete overhaul of the main corporate website including new branding and responsive design.',
    manager: {
      name: 'Alex Smith',
      email: 'alex@agency.com',
      phone: '+1 555-0100',
    },
    startDate: '2026-05-01',
    expectedCompletion: '2026-07-15',
    progress: 65,
    milestones: [
      { id: 'ms_1', title: 'Discovery & Planning', status: 'Completed', date: '2026-05-15' },
      { id: 'ms_2', title: 'Design Mockups', status: 'Completed', date: '2026-06-01' },
      { id: 'ms_3', title: 'Frontend Development', status: 'In Progress', date: '2026-06-30' },
      { id: 'ms_4', title: 'Backend Integration', status: 'Pending', date: '2026-07-10' },
      { id: 'ms_5', title: 'Final Review & Launch', status: 'Pending', date: '2026-07-15' },
    ],
    deliverables: [
      { id: 'file_1', name: 'Brand_Guidelines.pdf', size: '2.4 MB', uploadedAt: '2026-05-20', url: '#' },
      { id: 'file_2', name: 'Homepage_Mockup_v2.fig', size: '15.1 MB', uploadedAt: '2026-06-02', url: '#' },
    ],
    updates: [
      { id: 'upd_1', date: '2026-06-10', content: 'Frontend development has started. The header and footer components are complete.' },
      { id: 'upd_2', date: '2026-06-03', content: 'Design mockups approved. Moving to the development phase.' },
    ],
    feedback: [
      { id: 'fb_1', author: 'Jane Doe', role: 'CLIENT', date: '2026-06-02', content: 'The new logo looks great, but can we make the hero banner text a bit larger?' },
      { id: 'fb_2', author: 'Alex Smith', role: 'ADMIN', date: '2026-06-03', content: 'Absolutely, we have increased the font size in v2.' },
    ]
  },
  {
    id: 'prj_2',
    name: 'SEO Optimization Strategy',
    status: 'In Review',
    description: 'Comprehensive SEO audit and keyword strategy implementation for Q3.',
    manager: {
      name: 'Sarah Connor',
      email: 'sarah@agency.com',
      phone: '+1 555-0102',
    },
    startDate: '2026-06-01',
    expectedCompletion: '2026-06-20',
    progress: 90,
    milestones: [
      { id: 'ms_11', title: 'Technical Audit', status: 'Completed', date: '2026-06-05' },
      { id: 'ms_12', title: 'Keyword Research', status: 'Completed', date: '2026-06-10' },
      { id: 'ms_13', title: 'Strategy Delivery', status: 'In Review', date: '2026-06-15' },
    ],
    deliverables: [
      { id: 'file_3', name: 'Technical_SEO_Audit.pdf', size: '1.1 MB', uploadedAt: '2026-06-05', url: '#' },
      { id: 'file_4', name: 'Q3_Keyword_Strategy.xlsx', size: '450 KB', uploadedAt: '2026-06-14', url: '#' },
    ],
    updates: [
      { id: 'upd_3', date: '2026-06-14', content: 'The keyword strategy document is ready for your review.' }
    ],
    feedback: []
  }
];

export const mockInvoices = [
  {
    id: 'INV-2026-041',
    projectId: 'prj_1',
    projectName: 'Website Redesign',
    status: 'Pending', // 'Paid', 'Pending', 'Overdue'
    issueDate: '2026-06-01',
    dueDate: '2026-06-15', // Due today
    amount: 5000.00,
    currency: 'USD',
    tax: 400.00,
    discount: 0,
    lineItems: [
      { description: 'Discovery & Planning Phase', quantity: 1, rate: 2000.00, total: 2000.00 },
      { description: 'Design Mockups', quantity: 1, rate: 3000.00, total: 3000.00 },
    ],
    history: [
      { date: '2026-06-01', action: 'Invoice Created' },
      { date: '2026-06-01', action: 'Sent to Client' },
    ]
  },
  {
    id: 'INV-2026-035',
    projectId: 'prj_1',
    projectName: 'Website Redesign',
    status: 'Paid',
    issueDate: '2026-05-01',
    dueDate: '2026-05-15',
    amount: 1500.00,
    currency: 'USD',
    tax: 120.00,
    discount: 0,
    lineItems: [
      { description: 'Project Setup & Deposit', quantity: 1, rate: 1500.00, total: 1500.00 },
    ],
    history: [
      { date: '2026-05-01', action: 'Invoice Created' },
      { date: '2026-05-01', action: 'Sent to Client' },
      { date: '2026-05-10', action: 'Payment Received via Credit Card' },
    ]
  },
  {
    id: 'INV-2026-020',
    projectId: 'prj_2',
    projectName: 'SEO Optimization Strategy',
    status: 'Overdue',
    issueDate: '2026-05-15',
    dueDate: '2026-05-30',
    amount: 2500.00,
    currency: 'USD',
    tax: 200.00,
    discount: 250.00,
    lineItems: [
      { description: 'Comprehensive SEO Audit', quantity: 1, rate: 2500.00, total: 2500.00 },
    ],
    history: [
      { date: '2026-05-15', action: 'Invoice Created' },
      { date: '2026-05-15', action: 'Sent to Client' },
      { date: '2026-06-01', action: 'Overdue Notice Sent' },
    ]
  }
];