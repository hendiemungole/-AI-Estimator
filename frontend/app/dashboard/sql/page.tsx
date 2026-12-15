"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, Disc, Play, Search, ChevronLeft } from "lucide-react";
import Link from "next/link";

type QueryItem = {
  id: string;
  title: string;
  sql: string;
  favorite?: boolean;
  shared?: boolean;
  createdAt: string;
};

const STORAGE_KEY = "sql_queries_v1";

function uid() {
  return `q_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
}

export default function SqlEditorPage() {
  const [queries, setQueries] = useState<QueryItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [status, setStatus] = useState("Saved");
  const [search, setSearch] = useState("");
  const editorRef = useRef<HTMLTextAreaElement | null>(null);
  const saveTimer = useRef<number | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setQueries(JSON.parse(raw));
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        handleSave();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        handleRun();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [activeId, queries]);

  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      if (!activeId) return;
      const q = queries.find((t) => t.id === activeId);
      if (!q) return;
      persistQueries(queries);
      setStatus("Saved");
    }, 800);
    return () => {
      if (saveTimer.current) window.clearTimeout(saveTimer.current);
    };
  }, [queries, activeId]);

  const persistQueries = (list: QueryItem[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  };

  const handleNew = () => {
    const id = uid();
    const q: QueryItem = { id, title: "Untitled Query", sql: "-- write SQL here", createdAt: new Date().toISOString() };
    const next = [q, ...queries];
    setQueries(next);
    setActiveId(id);
    setStatus("Unsaved");
  };

  const handleSelect = (id: string) => {
    setActiveId(id);
    setStatus("Saved");
  };

  const handleChangeSql = (val: string) => {
    if (!activeId) return;
    setQueries((prev) => prev.map((q) => (q.id === activeId ? { ...q, sql: val } : q)));
    setStatus("Unsaved");
  };

  const handleSave = () => {
    if (!activeId) return;
    persistQueries(queries);
    setStatus("Saved");
    setLogs((l) => [`Saved ${new Date().toLocaleTimeString()}`, ...l].slice(0, 50));
  };

  const handleRun = () => {
    const q = queries.find((t) => t.id === activeId);
    if (!q) return;
    // For safety: do not run arbitrary SQL from the client against Supabase service role.
    // Here we simulate execution and log it; integrate with a secure backend if you want real runs.
    const result = `Ran ${q.title} — ${new Date().toLocaleTimeString()} — rows: ${Math.floor(Math.random() * 120)}`;
    setLogs((l) => [result, ...l].slice(0, 50));
    setStatus("Saved");
  };

  const handleDelete = (id: string) => {
    const next = queries.filter((q) => q.id !== id);
    setQueries(next);
    persistQueries(next);
    if (activeId === id) setActiveId(next[0]?.id ?? null);
  };

  const filtered = queries.filter((q) => q.title.toLowerCase().includes(search.toLowerCase()) || q.sql.toLowerCase().includes(search.toLowerCase()));

  const active = queries.find((q) => q.id === activeId) ?? filtered[0] ?? null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
      <aside className="lg:col-span-1 bg-white rounded-lg border p-4 h-[70vh] overflow-auto">
        <div className="flex items-center gap-2 mb-3">
          <button onClick={handleNew} className="inline-flex items-center gap-2 px-3 py-1 rounded bg-teal text-white text-sm"><Plus size={14} /> New</button>
          <a className="ml-auto text-xs text-gray-500" href="https://supabase.com/dashboard/project/ofuyhkwocgwooqlonfxs/observability/connections" target="_blank" rel="noreferrer">View running queries</a>
        </div>
        <div className="mb-3">
          <div className="flex items-center gap-2 text-sm text-gray-500"><Search size={14} /> <input placeholder="Search queries" value={search} onChange={(e) => setSearch(e.target.value)} className="w-full text-sm outline-none" /></div>
        </div>
        <div className="space-y-2">
          <div className="text-xs font-semibold text-gray-400">Shared</div>
          <div className="text-xs font-semibold text-gray-400 mt-3">Favorites</div>
          <div className="text-xs font-semibold text-gray-400 mt-3">Private</div>
        </div>
        <div className="mt-4">
          {filtered.length === 0 ? <div className="text-sm text-gray-400">No queries yet. Click New to create one.</div> : (
            <ul className="space-y-2">
              {filtered.map((q) => (
                <li key={q.id} className={`p-2 rounded cursor-pointer ${q.id === active?.id ? 'bg-gray-100' : 'hover:bg-gray-50'}`} onClick={() => handleSelect(q.id)}>
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">{q.title}</div>
                    <div className="text-xs text-gray-400">{new Date(q.createdAt).toLocaleDateString()}</div>
                  </div>
                  <div className="text-xs text-gray-500 truncate">{q.sql.split('\n')[0]}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>

      <main className="lg:col-span-4 bg-white rounded-lg border p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold">SQL Editor</h2>
            <div className="text-sm text-gray-500">{status}</div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleSave} className="inline-flex items-center gap-2 px-3 py-1 rounded border text-sm"><Disc size={14} /> Save <span className="ml-2 text-xs text-gray-400">Ctrl S</span></button>
            <button onClick={handleRun} className="inline-flex items-center gap-2 px-3 py-1 rounded bg-teal text-white text-sm"><Play size={14} /> Run <span className="ml-2 text-xs text-white">Ctrl ↵</span></button>
          </div>
        </div>
        <div>
          <input className="w-full mb-2 p-2 border rounded" value={active?.title ?? ''} onChange={(e) => {
            if (!active) return;
            setQueries((prev) => prev.map((t) => (t.id === active.id ? { ...t, title: e.target.value } : t)));
            setStatus('Unsaved');
          }} />
          <textarea ref={editorRef} value={active?.sql ?? ''} onChange={(e) => handleChangeSql(e.target.value)} className="w-full h-[48vh] p-3 border rounded font-mono text-sm" />
        </div>
      </main>

      <aside className="lg:col-span-1 bg-white rounded-lg border p-4 h-[70vh] overflow-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm font-semibold">Logs</div>
          <button onClick={() => setLogs([])} className="text-xs text-gray-400">Clear</button>
        </div>
        <div className="space-y-2 text-xs text-gray-600">
          {logs.length === 0 ? <div className="text-gray-400">No query runs yet.</div> : logs.map((l, i) => <div key={i} className="p-2 bg-gray-50 rounded">{l}</div>)}
        </div>
        <div className="mt-6 text-xs text-gray-400">Queries will be automatically saved once you start writing in the editor.</div>
        <div className="mt-3 text-xs">
          <a href="https://supabase.com/dashboard/project/ofuyhkwocgwooqlonfxs/observability/connections" target="_blank" rel="noreferrer" className="text-teal">View running queries</a>
        </div>
      </aside>
    </div>
  );
}
