// src/components/Card.tsx
import { ReactNode } from "react";

export const Card = ({ children }: { children: ReactNode }) => (
  <div className="rounded-xl bg-white/10 backdrop-blur-md border border-white/20 p-6 w-full max-w-2xl
                  transition transform hover:scale-[1.02] hover:shadow-xl">
    {children}
  </div>
);
