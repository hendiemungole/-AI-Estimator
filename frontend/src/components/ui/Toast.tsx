"use client";

import { useEffect, useState } from "react";
import { CheckCircle, AlertCircle, Info, X } from "lucide-react";

type ToastType = "success" | "error" | "info";

interface ToastData {
  id: string;
  type: ToastType;
  message: string;
}

const icons: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle className="h-5 w-5 text-success" />,
  error: <AlertCircle className="h-5 w-5 text-error" />,
  info: <Info className="h-5 w-5 text-info" />,
};

const bgColors: Record<ToastType, string> = {
  success: "bg-success-light border-success/20",
  error: "bg-error-light border-error/20",
  info: "bg-info-light border-info/20",
};

/* ─── Toast Store (simple global state) ───────────────────────────────────── */

let listeners: Array<(toasts: ToastData[]) => void> = [];
let toasts: ToastData[] = [];

function emitChange() {
  listeners.forEach((l) => l([...toasts]));
}

export function toast(type: ToastType, message: string) {
  const id = Math.random().toString(36).slice(2);
  toasts = [...toasts, { id, type, message }];
  emitChange();
  setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== id);
    emitChange();
  }, 4000);
}

/* ─── Toast Container ─────────────────────────────────────────────────────── */

export const ToastContainer = () => {
  const [items, setItems] = useState<ToastData[]>([]);

  useEffect(() => {
    listeners.push(setItems);
    return () => {
      listeners = listeners.filter((l) => l !== setItems);
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 max-w-sm">
      {items.map((t) => (
        <div
          key={t.id}
          className={`
            flex items-center gap-3 px-4 py-3 rounded-[var(--radius-md)]
            border shadow-md animate-in slide-in-from-right duration-300
            ${bgColors[t.type]}
          `}
        >
          {icons[t.type]}
          <p className="text-sm text-charcoal flex-1">{t.message}</p>
          <button
            onClick={() => {
              toasts = toasts.filter((x) => x.id !== t.id);
              emitChange();
            }}
            className="text-gray-400 hover:text-gray-600 shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
