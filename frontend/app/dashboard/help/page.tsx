"use client";

import React, { useState } from 'react';
import { helpCategories, helpArticles } from '../../lib/mock-data';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function HelpPage() {
  const [q, setQ] = useState('');
  const [active, setActive] = useState<string | null>(helpCategories[0]?.id ?? null);

  const filtered = helpArticles.filter((a) => {
    if (active && a.categoryId !== active) return false;
    if (!q) return true;
    return a.title.toLowerCase().includes(q.toLowerCase()) || a.summary.toLowerCase().includes(q.toLowerCase());
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-1">
        <Card padding="md">
          <h2 className="text-sm font-semibold text-gray-700 mb-2">Help & Docs</h2>
          <p className="text-xs text-gray-500">Find guides and FAQs to get started.</p>
          <div className="mt-4">
            <Input placeholder="Search articles" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <nav className="mt-4">
            <ul className="flex flex-col gap-2">
              {helpCategories.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => setActive(c.id)}
                    className={`w-full text-left px-3 py-2 rounded-[var(--radius-md)] transition-colors ${active === c.id ? 'bg-teal text-white' : 'hover:bg-gray-50 text-gray-700'}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{c.name}</span>
                      <span className="text-xs text-gray-400">{c.articleCount}</span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </Card>
      </div>

      <div className="lg:col-span-3">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold">{helpCategories.find((c) => c.id === active)?.name ?? 'Help & Docs'}</h1>
          <p className="text-sm text-gray-500">{filtered.length} articles</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((a) => (
            <Card key={a.id} padding="sm" className="hover:shadow-md">
              <h3 className="text-sm font-semibold text-charcoal">{a.title}</h3>
              <p className="text-xs text-gray-500 mt-2">{a.summary}</p>
              <div className="mt-4 flex items-center justify-between">
                <a href="#" className="text-sm font-medium text-teal">Read article →</a>
                <span className="text-xs text-gray-400">{a.id.replace('ha_', '')}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
