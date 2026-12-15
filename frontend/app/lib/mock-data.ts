// app/lib/mock-data.ts — Structured mock data for the AI Estimator frontend

import type {
  Estimate,
  DashboardStats,
  User,
  Template,
  Notification,
  HelpCategory,
  HelpArticle,
} from './types';

// ─── Dashboard Statistics ────────────────────────────────────────────────────

export const dashboardStats: DashboardStats = {
  totalEstimates: 24,
  totalEstimatesLabel: 'This Month',
  avgTimeToEstimate: '2 min 15 sec',
  acceptanceRate: 68,
  revenueThisMonth: 12400,
};

// ─── Current User ────────────────────────────────────────────────────────────

export const currentUser: User = {
  id: 'usr_001',
  email: 'john@greenscape.com',
  fullName: 'John Smith',
  companyName: 'Greenscape LLC',
  companyEmail: 'info@greenscape.com',
  phone: '(512) 555-0198',
  avatar: '',
  serviceType: 'Landscaping',
  timezone: '(GMT-05:00) Eastern Time (US & Canada)',
  plan: 'Professional',
  planPrice: 299,
  nextBillingDate: 'Sep 1, 2024',
  createdAt: '2024-01-15T00:00:00Z',
};

// ─── Estimates ───────────────────────────────────────────────────────────────

export const estimates: Estimate[] = [
  {
    id: 'est_001',
    estimateNumber: 'EST-10024',
    userId: 'usr_001',
    customerName: 'Mike Johnson',
    customerEmail: 'mike@example.com',
    customerPhone: '(512) 555-1234',
    jobType: 'Landscaping',
    jobAddress: '123 Maple Street, Austin, TX 78701',
    propertyType: 'Residential',
    jobDescription: 'Front and backyard landscaping, new plants, and irrigation system.',
    photosUrls: [],
    lineItems: [
      { id: 'li_1', description: 'Lawn Installation', quantity: 1, unit: 'job', unitPrice: 1200, total: 1200 },
      { id: 'li_2', description: 'Plants & Shrubs', quantity: 16, unit: 'units', unitPrice: 50, total: 800 },
      { id: 'li_3', description: 'Mulch', quantity: 10, unit: 'bags', unitPrice: 45, total: 450 },
      { id: 'li_4', description: 'Irrigation System', quantity: 1, unit: 'system', unitPrice: 350, total: 350 },
      { id: 'li_5', description: 'Labor', quantity: 12, unit: 'hrs', unitPrice: 60, total: 720 },
    ],
    subtotal: 2490,
    tax: 199.20,
    total: 2868.63,
    estimateText: 'Complete front and backyard landscaping including new sod installation, ornamental shrubs, mulching, and a drip irrigation system.',
    status: 'approved',
    createdAt: '2024-05-24T10:00:00Z',
    sentAt: '2024-05-24T10:05:00Z',
    openedAt: '2024-05-24T14:30:00Z',
    approvedAt: '2024-06-24T09:00:00Z',
    customerNote: 'Thank you for the opportunity! We look forward to working with you.',
    customerRating: 5,
    customerFeedback: 'Very professional estimate. Clear breakdown of costs.',
  },
  {
    id: 'est_002',
    estimateNumber: 'EST-10023',
    userId: 'usr_001',
    customerName: 'Sarah Williams',
    customerEmail: 'sarah@example.com',
    customerPhone: '(512) 555-5678',
    jobType: 'Lawn Maintenance',
    jobAddress: '456 Oak Ave, Austin, TX 78702',
    propertyType: 'Residential',
    jobDescription: 'Monthly lawn maintenance including mowing, edging, and leaf cleanup.',
    photosUrls: [],
    lineItems: [
      { id: 'li_6', description: 'Monthly Mowing', quantity: 4, unit: 'visits', unitPrice: 150, total: 600 },
      { id: 'li_7', description: 'Edging & Trimming', quantity: 4, unit: 'visits', unitPrice: 75, total: 300 },
      { id: 'li_8', description: 'Leaf Cleanup', quantity: 2, unit: 'visits', unitPrice: 150, total: 300 },
    ],
    subtotal: 1200,
    tax: 0,
    total: 1200,
    estimateText: 'Monthly lawn maintenance package.',
    status: 'sent',
    createdAt: '2024-05-23T09:00:00Z',
    sentAt: '2024-05-23T09:15:00Z',
  },
  {
    id: 'est_003',
    estimateNumber: 'EST-10022',
    userId: 'usr_001',
    customerName: 'Robert Brown',
    customerEmail: 'robert@example.com',
    customerPhone: '(512) 555-9012',
    jobType: 'Irrigation System',
    jobAddress: '789 Pine Rd, Austin, TX 78703',
    propertyType: 'Commercial',
    jobDescription: 'Full irrigation system installation for a commercial property.',
    photosUrls: [],
    lineItems: [
      { id: 'li_9', description: 'Irrigation Design', quantity: 1, unit: 'job', unitPrice: 500, total: 500 },
      { id: 'li_10', description: 'Sprinkler Heads', quantity: 24, unit: 'units', unitPrice: 35, total: 840 },
      { id: 'li_11', description: 'PVC Piping', quantity: 200, unit: 'ft', unitPrice: 5, total: 1000 },
      { id: 'li_12', description: 'Controller', quantity: 1, unit: 'unit', unitPrice: 350, total: 350 },
      { id: 'li_13', description: 'Labor', quantity: 16, unit: 'hrs', unitPrice: 65, total: 1040 },
    ],
    subtotal: 3730,
    tax: 298.40,
    total: 3660,
    estimateText: 'Full commercial irrigation system installation.',
    status: 'draft',
    createdAt: '2024-05-22T14:00:00Z',
  },
  {
    id: 'est_004',
    estimateNumber: 'EST-10021',
    userId: 'usr_001',
    customerName: 'Emily Davis',
    customerEmail: 'emily@example.com',
    customerPhone: '(512) 555-3456',
    jobType: 'Landscape Design',
    jobAddress: '321 Elm Blvd, Austin, TX 78704',
    propertyType: 'Residential',
    jobDescription: 'Complete backyard landscape design with patio and water feature.',
    photosUrls: [],
    lineItems: [
      { id: 'li_14', description: 'Design Consultation', quantity: 1, unit: 'job', unitPrice: 800, total: 800 },
      { id: 'li_15', description: 'Patio Installation', quantity: 200, unit: 'sqft', unitPrice: 12, total: 2400 },
      { id: 'li_16', description: 'Water Feature', quantity: 1, unit: 'unit', unitPrice: 1200, total: 1200 },
    ],
    subtotal: 4400,
    tax: 0,
    total: 4200,
    estimateText: 'Backyard landscape design and installation.',
    status: 'approved',
    createdAt: '2024-05-21T11:00:00Z',
    sentAt: '2024-05-21T11:30:00Z',
    approvedAt: '2024-05-22T08:00:00Z',
  },
  {
    id: 'est_005',
    estimateNumber: 'EST-10020',
    userId: 'usr_001',
    customerName: 'David Wilson',
    customerEmail: 'david@example.com',
    customerPhone: '(512) 555-7890',
    jobType: 'Hardscaping',
    jobAddress: '654 Cedar Ln, Austin, TX 78705',
    propertyType: 'Residential',
    jobDescription: 'Front walkway and retaining wall installation.',
    photosUrls: [],
    lineItems: [
      { id: 'li_17', description: 'Walkway Pavers', quantity: 100, unit: 'sqft', unitPrice: 15, total: 1500 },
      { id: 'li_18', description: 'Retaining Wall', quantity: 30, unit: 'ft', unitPrice: 45, total: 1350 },
    ],
    subtotal: 2850,
    tax: 0,
    total: 2100,
    estimateText: 'Walkway and retaining wall installation.',
    status: 'rejected',
    createdAt: '2024-05-20T16:00:00Z',
    sentAt: '2024-05-20T16:15:00Z',
  },
];

// ─── Templates ───────────────────────────────────────────────────────────────

export const templates: Template[] = [
  {
    id: 'tpl_001',
    name: 'Basic Lawn Care',
    description: 'Standard lawn maintenance template with mowing, edging, and cleanup.',
    category: 'Lawn Maintenance',
    usageCount: 45,
    updatedAt: '2024-05-25T00:00:00Z',
  },
  {
    id: 'tpl_002',
    name: 'Landscape Design Package',
    description: 'Full landscape design with plants, hardscaping, and irrigation.',
    category: 'Landscaping',
    usageCount: 32,
    updatedAt: '2024-05-18T00:00:00Z',
  },
  {
    id: 'tpl_003',
    name: 'Irrigation Installation',
    description: 'Complete irrigation system install including design and materials.',
    category: 'Irrigation',
    usageCount: 28,
    updatedAt: '2024-05-12T00:00:00Z',
  },
  {
    id: 'tpl_004',
    name: 'Seasonal Cleanup',
    description: 'Spring/fall cleanup including leaf removal, pruning, and bed prep.',
    category: 'Lawn Maintenance',
    usageCount: 51,
    updatedAt: '2024-04-08T00:00:00Z',
  },
  {
    id: 'tpl_005',
    name: 'Hardscape Project',
    description: 'Walkways, patios, retaining walls, and stone features.',
    category: 'Hardscaping',
    usageCount: 19,
    updatedAt: '2024-03-14T00:00:00Z',
  },
  {
    id: 'tpl_006',
    name: 'Tree & Shrub Planting',
    description: 'Ornamental and shade tree planting with shrub installation.',
    category: 'Landscaping',
    usageCount: 22,
    updatedAt: '2024-03-01T00:00:00Z',
  },
];

// ─── Notifications ───────────────────────────────────────────────────────────

export const notifications: Notification[] = [
  {
    id: 'notif_001',
    type: 'estimate_approved',
    title: 'Estimate Approved',
    message: 'Mike Johnson approved estimate EST-10024',
    read: false,
    createdAt: '2024-05-25T09:00:00Z',
  },
  {
    id: 'notif_002',
    type: 'estimate_opened',
    title: 'Estimate Opened',
    message: 'Sarah Williams opened estimate EST-10023',
    read: false,
    createdAt: '2024-05-24T14:30:00Z',
  },
  {
    id: 'notif_003',
    type: 'estimate_rejected',
    title: 'Estimate Rejected',
    message: 'David Wilson rejected estimate EST-10020',
    read: true,
    createdAt: '2024-05-21T10:00:00Z',
  },
  {
    id: 'notif_004',
    type: 'system',
    title: 'Welcome to AI Estimator',
    message: 'Get started by creating your first estimate.',
    read: true,
    createdAt: '2024-01-15T00:00:00Z',
  },
];

// ─── Help Categories ─────────────────────────────────────────────────────────

export const helpCategories: HelpCategory[] = [
  { id: 'hc_01', name: 'Getting Started', icon: 'Rocket', articleCount: 5 },
  { id: 'hc_02', name: 'Creating Estimates', icon: 'FileText', articleCount: 8 },
  { id: 'hc_03', name: 'Managing Estimates', icon: 'FolderOpen', articleCount: 6 },
  { id: 'hc_04', name: 'Uploading Photos', icon: 'Camera', articleCount: 4 },
  { id: 'hc_05', name: 'Templates', icon: 'LayoutTemplate', articleCount: 5 },
  { id: 'hc_06', name: 'Account & Billing', icon: 'CreditCard', articleCount: 7 },
  { id: 'hc_07', name: 'Integrations', icon: 'Plug', articleCount: 3 },
  { id: 'hc_08', name: 'FAQs', icon: 'HelpCircle', articleCount: 12 },
];

export const helpArticles: HelpArticle[] = [
  { id: 'ha_01', categoryId: 'hc_01', title: 'How to create your first estimate', summary: 'Step-by-step guide to creating and sending your first professional estimate.' },
  { id: 'ha_02', categoryId: 'hc_01', title: 'Uploading photos for better estimates', summary: 'Learn how to take and upload quality photos for AI-powered estimates.' },
  { id: 'ha_03', categoryId: 'hc_01', title: 'Understanding the dashboard', summary: 'A tour of your dashboard and what each metric means.' },
  { id: 'ha_04', categoryId: 'hc_02', title: 'Sending estimates to customers', summary: 'How to deliver estimates via email, SMS, or both.' },
  { id: 'ha_05', categoryId: 'hc_02', title: 'Accepting & tracking estimates', summary: 'Monitor estimate status from sent to approved.' },
  { id: 'ha_06', categoryId: 'hc_07', title: 'Integrations (Coming Soon)', summary: 'Connect AI Estimator with your favorite tools.' },
];

// ─── Service Type Options ────────────────────────────────────────────────────

export const serviceTypeOptions = [
  'Landscaping',
  'Painting',
  'HVAC',
  'Roofing',
  'Plumbing',
  'General Contracting',
  'Other',
];

export const revenueRangeOptions = [
  'Under $50K',
  '$50K - $100K',
  '$100K - $250K',
  '$250K - $500K',
  '$500K - $1M',
  'Over $1M',
];

export const timezoneOptions = [
  '(GMT-10:00) Hawaii',
  '(GMT-09:00) Alaska',
  '(GMT-08:00) Pacific Time (US & Canada)',
  '(GMT-07:00) Mountain Time (US & Canada)',
  '(GMT-06:00) Central Time (US & Canada)',
  '(GMT-05:00) Eastern Time (US & Canada)',
];

export const propertyTypeOptions = [
  'Residential',
  'Commercial',
  'Industrial',
  'Municipal',
];

export const jobTypeOptions = [
  'Landscaping',
  'Lawn Maintenance',
  'Irrigation System',
  'Landscape Design',
  'Hardscaping',
  'Tree Service',
  'Snow Removal',
  'Other',
];
