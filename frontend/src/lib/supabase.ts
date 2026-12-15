// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const isValidUrl = (u: string) => {
	try {
		return /^https?:\/\//.test(u);
	} catch {
		return false;
	}
};

let supabase: ReturnType<typeof createClient> | any;

if (!isValidUrl(supabaseUrl) || !supabaseAnonKey) {
	if (!isValidUrl(supabaseUrl)) console.warn('Supabase: invalid NEXT_PUBLIC_SUPABASE_URL; using stubbed client.');
	if (!supabaseAnonKey) console.warn('Supabase: missing NEXT_PUBLIC_SUPABASE_ANON_KEY; using stubbed client.');
	// Provide a safe stub so Next.js can prerender without env vars.
	supabase = {
		auth: {
			getSession: async () => ({ data: { session: null } }),
			onAuthStateChange: (_: any) => ({ data: { subscription: { unsubscribe: () => {} } } }),
			signInWithPassword: async () => ({ data: { session: null }, error: null }),
			signUp: async () => ({ data: { session: null }, error: null }),
			signOut: async () => ({ error: null }),
		},
	};
} else {
	supabase = createClient(supabaseUrl, supabaseAnonKey);
}

export { supabase };
