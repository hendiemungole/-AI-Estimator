// app/lib/types.ts — Shared TypeScript interfaces for the AI Estimator frontend

export type EstimateStatus = 'draft' | 'sent' | 'approved' | 'rejected';

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  total: number;
}

export interface Estimate {
  id: string;
  estimateNumber: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  jobType: string;
  jobAddress: string;
  propertyType: string;
  jobDescription: string;
  photosUrls: string[];
  lineItems: LineItem[];
  subtotal: number;
  tax: number;
  total: number;
  estimateText: string;
  beforeAfterImage?: string;
  status: EstimateStatus;
  createdAt: string;
  sentAt?: string;
  openedAt?: string;
  approvedAt?: string;
  customerNote?: string;
  customerRating?: number;
  customerFeedback?: string;
}

export interface DashboardStats {
  totalEstimates: number;
  totalEstimatesLabel: string;
  avgTimeToEstimate: string;
  acceptanceRate: number;
  revenueThisMonth: number;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  companyName: string;
  companyEmail: string;
  phone: string;
  avatar?: string;
  serviceType: string;
  timezone: string;
  plan: string;
  planPrice: number;
  nextBillingDate: string;
  createdAt: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  usageCount: number;
  updatedAt: string;
  previewImage?: string;
}

export interface Notification {
  id: string;
  type: 'estimate_opened' | 'estimate_approved' | 'estimate_rejected' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface HelpCategory {
  id: string;
  name: string;
  icon: string;
  articleCount: number;
}

export interface HelpArticle {
  id: string;
  categoryId: string;
  title: string;
  summary: string;
}

// Form types for the estimate wizard
export interface JobDetailsFormData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  jobType: string;
  jobAddress: string;
  propertyType: string;
  jobDescription: string;
  estimatedArea: string;
}

export interface DeliveryOptions {
  method: 'email' | 'sms' | 'both';
  customerNote: string;
  includeLogo: boolean;
}

export type SidebarNavItem = {
  label: string;
  href: string;
  icon: string;
};
