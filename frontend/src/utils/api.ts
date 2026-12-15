// src/utils/api.ts
import { supabase } from '../lib/supabase';

export const API_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';

export const apiFetch = async (path: string, options: RequestInit = {}) => {
  let token: string | null = null;

  if (typeof window !== 'undefined') {
    try {
      const { data } = await supabase.auth.getSession();
      token = data.session?.access_token ?? localStorage.getItem('authToken');
    } catch (e) {
      token = localStorage.getItem('authToken');
    }
  }

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const resp = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });
  if (!resp.ok) {
    const error = await resp.json();
    throw new Error(error.error || resp.statusText);
  }
  return resp.json();
};
