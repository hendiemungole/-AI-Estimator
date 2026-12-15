// app/context/AuthContext.tsx
'use client';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../src/lib/supabase';

interface AuthContextProps {
  token: string | null;
  setToken: (token: string | null) => void;
  logout: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<any>;
  signUp: (email: string, password: string) => Promise<any>;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setTokenState] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    let mounted = true;

    // initialize from Supabase session
    supabase.auth.getSession().then((res: any) => {
      const data = res.data;
      if (!mounted) return;
      const session = data?.session;
      const access = session?.access_token ?? null;
      if (access) {
        localStorage.setItem('authToken', access);
        setTokenState(access);
      }
    });

    // listen for changes
    const { data: listener } = supabase.auth.onAuthStateChange((event: any, session: any) => {
      const access = session?.access_token ?? null;
      if (access) {
        localStorage.setItem('authToken', access);
        setTokenState(access);
      } else {
        localStorage.removeItem('authToken');
        setTokenState(null);
      }
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const setToken = (t: string | null) => {
    if (t) {
      localStorage.setItem('authToken', t);
    } else {
      localStorage.removeItem('authToken');
    }
    setTokenState(t);
  };

  const signIn = async (email: string, password: string) => {
    const res = await supabase.auth.signInWithPassword({ email, password });
    if (res.data?.session?.access_token) setToken(res.data.session.access_token);
    return res;
  };

  const signUp = async (email: string, password: string) => {
    const res = await supabase.auth.signUp({ email, password });
    if (res.data?.session?.access_token) setToken(res.data.session.access_token);
    return res;
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setToken(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ token, setToken, logout, signIn, signUp }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
