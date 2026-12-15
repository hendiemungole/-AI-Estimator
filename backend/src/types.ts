// src/types.ts
export interface User {
  id: number;
  email: string;
  password_hash: string;
  company_name?: string;
  created_at: string;
}

export interface Estimate {
  id: number;
  user_id: number;
  customer_name: string;
  customer_email?: string;
  customer_phone?: string;
  job_description: string;
  photos_urls?: string[];
  estimate_text?: string;
  before_after_image?: string;
  status: 'draft' | 'sent' | 'approved';
  created_at: string;
  sent_at?: string;
}
