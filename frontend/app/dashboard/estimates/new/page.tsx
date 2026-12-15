"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  User,
  MapPin,
  FileText,
  CheckCircle,
  Send,
  Sparkles,
  Plus,
  Trash2,
  ChevronDown,
  Camera,
  X,
} from "lucide-react";
import { jobTypeOptions, propertyTypeOptions } from "@/app/lib/mock-data";

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

interface FormData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  jobType: string;
  jobAddress: string;
  propertyType: string;
  jobDescription: string;
  deliveryMethod: "email" | "sms" | "both";
  customerNote: string;
  lineItems: LineItem[];
  taxRate: number;
  photos: { id: string; url: string; name: string }[];
}

const steps = [
  { id: 1, label: "Job Details", icon: User },
  { id: 2, label: "Line Items", icon: FileText },
  { id: 3, label: "Review & Send", icon: Send },
];

function StepIndicator({ current }: { current: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: "32px" }}>
      {steps.map((step, i) => {
        const Icon = step.icon;
        const done = current > step.id;
        const active = current === step.id;
        return (
          <div key={step.id} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : undefined }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: done ? "var(--color-success)" : active ? "var(--color-teal)" : "var(--color-gray-100)", color: done || active ? "white" : "var(--color-gray-400)", transition: "all 0.25s", fontWeight: 600 }}>
                {done ? <CheckCircle size={18} /> : <Icon size={18} />}
              </div>
              <span style={{ fontSize: "0.75rem", fontWeight: active ? 600 : 400, color: active ? "var(--color-teal)" : done ? "var(--color-success)" : "var(--color-gray-400)", whiteSpace: "nowrap" }}>{step.label}</span>
            </div>
            {i < steps.length - 1 && (
              <div style={{ flex: 1, height: "2px", background: done ? "var(--color-success)" : "var(--color-gray-200)", margin: "0 12px", marginBottom: "20px", transition: "background 0.25s" }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

const inputStyle: React.CSSProperties = { width: "100%", padding: "10px 14px", borderRadius: "var(--radius-md)", border: "1px solid var(--color-gray-300)", fontSize: "0.875rem", color: "var(--color-charcoal)", background: "white", outline: "none", transition: "border-color 0.15s", boxSizing: "border-box" };
const labelStyle: React.CSSProperties = { display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-gray-700)", marginBottom: "6px" };

function Step1({ form, setForm }: { form: FormData; setForm: (f: FormData) => void }) {
  const set = (key: keyof FormData, val: string) => setForm({ ...form, [key]: val });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
          <div style={{ width: "28px", height: "28px", borderRadius: "var(--radius-md)", background: "var(--color-teal-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <User size={14} color="var(--color-teal)" />
          </div>
          <span style={{ fontSize: "0.9375rem", fontWeight: 600, color: "var(--color-charcoal)" }}>Customer Information</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <div>
            <label style={labelStyle}>Customer Name *</label>
            <input id="customer-name" style={inputStyle} placeholder="e.g. John Smith" value={form.customerName} onChange={(e) => set("customerName", e.target.value)} />
          </div>
          <div>
            <label style={labelStyle}>Email Address *</label>
            <input id="customer-email" type="email" style={inputStyle} placeholder="john@example.com" value={form.customerEmail} onChange={(e) => set("customerEmail", e.target.value)} />
          </div>
          <div>
            <label style={labelStyle}>Phone Number</label>
            <input id="customer-phone" type="tel" style={inputStyle} placeholder="(512) 555-0100" value={form.customerPhone} onChange={(e) => set("customerPhone", e.target.value)} />
          </div>
        </div>
      </div>
      <div style={{ borderTop: "1px solid var(--color-gray-100)" }} />
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
          <div style={{ width: "28px", height: "28px", borderRadius: "var(--radius-md)", background: "var(--color-orange-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <MapPin size={14} color="var(--color-orange)" />
          </div>
          <span style={{ fontSize: "0.9375rem", fontWeight: 600, color: "var(--color-charcoal)" }}>Job Information</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label style={labelStyle}>Job Type *</label>
              <div style={{ position: "relative" }}>
                <select id="job-type" style={{ ...inputStyle, appearance: "none", paddingRight: "36px" } as React.CSSProperties} value={form.jobType} onChange={(e) => set("jobType", e.target.value)}>
                  <option value="">Select job type…</option>
                  {jobTypeOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
                <ChevronDown size={16} style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "var(--color-gray-400)" }} />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Property Type</label>
              <div style={{ position: "relative" }}>
                <select id="property-type" style={{ ...inputStyle, appearance: "none", paddingRight: "36px" } as React.CSSProperties} value={form.propertyType} onChange={(e) => set("propertyType", e.target.value)}>
                  <option value="">Select property type…</option>
                  {propertyTypeOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
                <ChevronDown size={16} style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "var(--color-gray-400)" }} />
              </div>
            </div>
          </div>
          <div>
            <label style={labelStyle}>Job Address</label>
            <input id="job-address" style={inputStyle} placeholder="123 Main St, Austin, TX 78701" value={form.jobAddress} onChange={(e) => set("jobAddress", e.target.value)} />
          </div>
          <div>
            <label style={labelStyle}>Job Description *</label>
            <textarea id="job-description" style={{ ...inputStyle, minHeight: "100px", resize: "vertical" } as React.CSSProperties} placeholder="Describe the work to be done in detail…" value={form.jobDescription} onChange={(e) => set("jobDescription", e.target.value)} />
          </div>
        </div>
      </div>

      {/* Photo Upload */}
      <div style={{ borderTop: "1px solid var(--color-gray-100)" }} />
      <PhotoUpload form={form} setForm={setForm} />
    </div>
  );
}

// ─── Photo Upload ─────────────────────────────────────────────────────────────

function PhotoUpload({ form, setForm }: { form: FormData; setForm: (f: FormData) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    const remaining = 10 - form.photos.length;
    const toAdd = Array.from(files).slice(0, remaining);
    const newPhotos = toAdd.map((file) => ({
      id: `photo_${Date.now()}_${Math.random()}`,
      url: URL.createObjectURL(file),
      name: file.name,
    }));
    setForm({ ...form, photos: [...form.photos, ...newPhotos] });
  };

  const removePhoto = (id: string) => {
    setForm({ ...form, photos: form.photos.filter((p) => p.id !== id) });
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
        <div style={{ width: "28px", height: "28px", borderRadius: "var(--radius-md)", background: "#F0F4FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Camera size={14} color="#4F6EF7" />
        </div>
        <span style={{ fontSize: "0.9375rem", fontWeight: 600, color: "var(--color-charcoal)" }}>Job Photos</span>
        <span style={{ marginLeft: "auto", fontSize: "0.75rem", color: "var(--color-gray-400)" }}>{form.photos.length}/10 photos</span>
      </div>

      {/* Drop Zone */}
      {form.photos.length < 10 && (
        <div
          id="photo-drop-zone"
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          style={{
            border: `2px dashed ${dragging ? "var(--color-teal)" : "var(--color-gray-300)"}`,
            borderRadius: "var(--radius-lg)",
            padding: "28px 20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            cursor: "pointer",
            background: dragging ? "var(--color-teal-50)" : "var(--color-gray-50)",
            transition: "all 0.2s",
            marginBottom: form.photos.length > 0 ? "16px" : "0",
          }}
        >
          <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: dragging ? "var(--color-teal-light)" : "white", border: "1px solid var(--color-gray-200)", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}>
            <Camera size={20} color={dragging ? "var(--color-teal)" : "var(--color-gray-400)"} />
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "0.875rem", fontWeight: 600, color: dragging ? "var(--color-teal)" : "var(--color-gray-600)" }}>Drop photos here or click to browse</p>
            <p style={{ fontSize: "0.75rem", color: "var(--color-gray-400)", marginTop: "2px" }}>JPG, PNG or HEIC &bull; up to 10 photos</p>
          </div>
          <input
            ref={inputRef}
            id="photo-upload-input"
            type="file"
            accept="image/*"
            multiple
            style={{ display: "none" }}
            onChange={(e) => addFiles(e.target.files)}
          />
        </div>
      )}

      {/* Thumbnails */}
      {form.photos.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(90px, 1fr))", gap: "10px" }}>
          {form.photos.map((photo) => (
            <div key={photo.id} style={{ position: "relative", aspectRatio: "1", borderRadius: "var(--radius-lg)", overflow: "hidden", border: "1px solid var(--color-gray-200)", background: "var(--color-gray-100)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.url} alt={photo.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <button
                onClick={() => removePhoto(photo.id)}
                title="Remove photo"
                style={{ position: "absolute", top: "4px", right: "4px", width: "20px", height: "20px", borderRadius: "50%", background: "rgba(0,0,0,0.55)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}
              >
                <X size={11} color="white" />
              </button>
            </div>
          ))}
          {form.photos.length < 10 && (
            <div
              onClick={() => inputRef.current?.click()}
              style={{ aspectRatio: "1", borderRadius: "var(--radius-lg)", border: "2px dashed var(--color-gray-300)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", cursor: "pointer", background: "var(--color-gray-50)", transition: "all 0.15s" }}
            >
              <Plus size={18} color="var(--color-gray-400)" />
              <span style={{ fontSize: "0.6875rem", color: "var(--color-gray-400)", fontWeight: 500 }}>Add</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Step2({ form, setForm }: { form: FormData; setForm: (f: FormData) => void }) {
  const addItem = () => setForm({ ...form, lineItems: [...form.lineItems, { id: `li_${Date.now()}`, description: "", quantity: 1, unit: "job", unitPrice: 0 }] });
  const removeItem = (id: string) => setForm({ ...form, lineItems: form.lineItems.filter((li) => li.id !== id) });
  const updateItem = (id: string, key: keyof LineItem, val: string | number) => setForm({ ...form, lineItems: form.lineItems.map((li) => (li.id === id ? { ...li, [key]: val } : li)) });
  const subtotal = form.lineItems.reduce((acc, li) => acc + li.quantity * li.unitPrice, 0);
  const tax = subtotal * (form.taxRate / 100);
  const total = subtotal + tax;
  const thStyle: React.CSSProperties = { padding: "10px 12px", textAlign: "left", fontSize: "0.75rem", fontWeight: 600, color: "var(--color-gray-500)", textTransform: "uppercase", letterSpacing: "0.04em", background: "var(--color-gray-50)" };
  const tdStyle: React.CSSProperties = { padding: "10px 8px", verticalAlign: "middle" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", borderRadius: "var(--radius-lg)", background: "linear-gradient(135deg, var(--color-teal-50), var(--color-teal-100))", border: "1px solid var(--color-teal-100)" }}>
        <Sparkles size={16} color="var(--color-teal)" />
        <p style={{ fontSize: "0.8125rem", color: "var(--color-teal-dark)", fontWeight: 500 }}>Add your line items below. AI-suggested items coming soon based on your job description.</p>
      </div>
      <div style={{ border: "1px solid var(--color-gray-200)", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...thStyle, width: "40%" }}>Description</th>
                <th style={{ ...thStyle, width: "10%" }}>Qty</th>
                <th style={{ ...thStyle, width: "12%" }}>Unit</th>
                <th style={{ ...thStyle, width: "15%" }}>Unit Price</th>
                <th style={{ ...thStyle, width: "15%", textAlign: "right" }}>Total</th>
                <th style={{ ...thStyle, width: "8%" }}></th>
              </tr>
            </thead>
            <tbody>
              {form.lineItems.length === 0 ? (
                <tr><td colSpan={6} style={{ padding: "32px", textAlign: "center", color: "var(--color-gray-400)", fontSize: "0.875rem" }}>No items yet. Click &quot;Add Line Item&quot; below.</td></tr>
              ) : (
                form.lineItems.map((li, i) => (
                  <tr key={li.id} style={{ borderTop: i === 0 ? "none" : "1px solid var(--color-gray-100)" }}>
                    <td style={tdStyle}><input style={{ ...inputStyle, padding: "7px 10px" }} placeholder="e.g. Lawn Installation" value={li.description} onChange={(e) => updateItem(li.id, "description", e.target.value)} /></td>
                    <td style={tdStyle}><input type="number" min={0} style={{ ...inputStyle, padding: "7px 10px" }} value={li.quantity} onChange={(e) => updateItem(li.id, "quantity", Number(e.target.value))} /></td>
                    <td style={tdStyle}><input style={{ ...inputStyle, padding: "7px 10px" }} placeholder="job" value={li.unit} onChange={(e) => updateItem(li.id, "unit", e.target.value)} /></td>
                    <td style={tdStyle}><div style={{ position: "relative" }}><span style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", fontSize: "0.8125rem", color: "var(--color-gray-500)" }}>$</span><input type="number" min={0} step={0.01} style={{ ...inputStyle, padding: "7px 10px 7px 22px" }} value={li.unitPrice} onChange={(e) => updateItem(li.id, "unitPrice", Number(e.target.value))} /></div></td>
                    <td style={{ ...tdStyle, textAlign: "right", fontWeight: 600, fontSize: "0.875rem", color: "var(--color-charcoal)", whiteSpace: "nowrap" }}>${(li.quantity * li.unitPrice).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td style={{ ...tdStyle, textAlign: "center" }}><button onClick={() => removeItem(li.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-error)", padding: "4px" }} title="Remove"><Trash2 size={15} /></button></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      <button id="add-line-item" onClick={addItem} style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "8px 16px", borderRadius: "var(--radius-md)", border: "1px dashed var(--color-gray-300)", background: "transparent", color: "var(--color-gray-600)", fontSize: "0.875rem", fontWeight: 500, cursor: "pointer", alignSelf: "flex-start" }}>
        <Plus size={15} /> Add Line Item
      </button>
      <div style={{ marginLeft: "auto", width: "280px", display: "flex", flexDirection: "column", gap: "8px", padding: "16px", background: "var(--color-gray-50)", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-gray-200)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem", color: "var(--color-gray-600)" }}><span>Subtotal</span><span>${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span></div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.875rem", color: "var(--color-gray-600)" }}>
          <span>Tax</span>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <input id="tax-rate" type="number" min={0} max={100} step={0.1} value={form.taxRate} onChange={(e) => setForm({ ...form, taxRate: Number(e.target.value) })} style={{ width: "52px", padding: "3px 6px", border: "1px solid var(--color-gray-300)", borderRadius: "var(--radius-sm)", fontSize: "0.8125rem", textAlign: "center" }} />
            <span>%</span><span>${tax.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
          </div>
        </div>
        <div style={{ borderTop: "1px solid var(--color-gray-200)", paddingTop: "8px", display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "1rem" }}><span>Total</span><span style={{ color: "var(--color-teal)" }}>${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span></div>
      </div>
    </div>
  );
}

function Step3({ form, setForm }: { form: FormData; setForm: (f: FormData) => void }) {
  const subtotal = form.lineItems.reduce((acc, li) => acc + li.quantity * li.unitPrice, 0);
  const tax = subtotal * (form.taxRate / 100);
  const total = subtotal + tax;
  const R = ({ label, value }: { label: string; value: string }) => (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--color-gray-100)", fontSize: "0.875rem" }}>
      <span style={{ color: "var(--color-gray-500)", fontWeight: 500 }}>{label}</span>
      <span style={{ color: "var(--color-charcoal)", fontWeight: 500 }}>{value || "—"}</span>
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <div style={{ background: "var(--color-gray-50)", borderRadius: "var(--radius-lg)", padding: "16px", border: "1px solid var(--color-gray-200)" }}>
          <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-gray-500)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px" }}>Customer</p>
          <R label="Name" value={form.customerName} /><R label="Email" value={form.customerEmail} /><R label="Phone" value={form.customerPhone} />
        </div>
        <div style={{ background: "var(--color-gray-50)", borderRadius: "var(--radius-lg)", padding: "16px", border: "1px solid var(--color-gray-200)" }}>
          <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-gray-500)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px" }}>Job</p>
          <R label="Type" value={form.jobType} /><R label="Property" value={form.propertyType} /><R label="Address" value={form.jobAddress} />
        </div>
      </div>
      <div style={{ background: "white", border: "1px solid var(--color-gray-200)", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
        <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--color-gray-100)", background: "var(--color-gray-50)" }}>
          <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-gray-500)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Line Items ({form.lineItems.length})</p>
        </div>
        <div style={{ padding: "12px 16px", display: "flex", flexDirection: "column", gap: "6px" }}>
          {form.lineItems.length === 0 ? <p style={{ fontSize: "0.875rem", color: "var(--color-gray-400)" }}>No line items added.</p> : form.lineItems.map((li) => (
            <div key={li.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem", color: "var(--color-gray-700)" }}>
              <span>{li.description || "Untitled"} <span style={{ color: "var(--color-gray-400)" }}>× {li.quantity} {li.unit}</span></span>
              <span style={{ fontWeight: 600 }}>${(li.quantity * li.unitPrice).toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
            </div>
          ))}
        </div>
        <div style={{ padding: "12px 16px", borderTop: "1px solid var(--color-gray-100)", display: "flex", justifyContent: "flex-end", gap: "24px", fontSize: "0.875rem" }}>
          <span style={{ color: "var(--color-gray-500)" }}>Subtotal: <b>${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</b></span>
          <span style={{ color: "var(--color-gray-500)" }}>Tax: <b>${tax.toLocaleString("en-US", { minimumFractionDigits: 2 })}</b></span>
          <span style={{ color: "var(--color-teal)", fontWeight: 700, fontSize: "1rem" }}>Total: ${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
        </div>
      </div>
      <div>
        <p style={{ fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-gray-700)", marginBottom: "10px" }}>Delivery Method</p>
        <div style={{ display: "flex", gap: "10px" }}>
          {(["email", "sms", "both"] as const).map((m) => (
            <button key={m} id={`delivery-${m}`} onClick={() => setForm({ ...form, deliveryMethod: m })} style={{ padding: "8px 20px", borderRadius: "var(--radius-full)", border: "1px solid", borderColor: form.deliveryMethod === m ? "var(--color-teal)" : "var(--color-gray-300)", background: form.deliveryMethod === m ? "var(--color-teal)" : "white", color: form.deliveryMethod === m ? "white" : "var(--color-gray-600)", fontSize: "0.875rem", fontWeight: form.deliveryMethod === m ? 600 : 400, cursor: "pointer", transition: "all 0.15s" }}>
              {m === "both" ? "Email & SMS" : m.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label style={labelStyle}>Note to Customer (optional)</label>
        <textarea id="customer-note" style={{ ...inputStyle, minHeight: "80px", resize: "vertical" } as React.CSSProperties} placeholder="Thank you for the opportunity!" value={form.customerNote} onChange={(e) => setForm({ ...form, customerNote: e.target.value })} />
      </div>
    </div>
  );
}

export default function NewEstimatePage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormData>({ customerName: "", customerEmail: "", customerPhone: "", jobType: "", jobAddress: "", propertyType: "", jobDescription: "", deliveryMethod: "email", customerNote: "", lineItems: [], taxRate: 8.25, photos: [] });
  const isStep1Valid = form.customerName.trim() && form.customerEmail.trim() && form.jobType && form.jobDescription.trim();

  if (submitted) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: "20px", textAlign: "center" }}>
        <div style={{ width: "72px", height: "72px", borderRadius: "50%", background: "var(--color-success-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CheckCircle size={36} color="var(--color-success)" />
        </div>
        <div>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--color-charcoal)", marginBottom: "8px" }}>Estimate Created!</h2>
          <p style={{ color: "var(--color-gray-500)", fontSize: "0.9375rem" }}>Your estimate has been saved as a draft and is ready to send.</p>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <Link href="/dashboard/estimates" style={{ padding: "10px 24px", borderRadius: "var(--radius-md)", background: "var(--color-teal)", color: "white", fontWeight: 600, fontSize: "0.875rem", textDecoration: "none" }}>View All Estimates</Link>
          <button onClick={() => { setSubmitted(false); setStep(1); setForm({ customerName: "", customerEmail: "", customerPhone: "", jobType: "", jobAddress: "", propertyType: "", jobDescription: "", deliveryMethod: "email", customerNote: "", lineItems: [], taxRate: 8.25, photos: [] }); }} style={{ padding: "10px 24px", borderRadius: "var(--radius-md)", border: "1px solid var(--color-gray-300)", background: "white", color: "var(--color-gray-700)", fontWeight: 600, fontSize: "0.875rem", cursor: "pointer" }}>Create Another</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <Link href="/dashboard/estimates" style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.875rem", color: "var(--color-gray-500)", marginBottom: "24px" }}>
        <ArrowLeft size={15} /> Back to Estimates
      </Link>
      <div style={{ marginBottom: "28px" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--color-charcoal)" }}>New Estimate</h1>
        <p style={{ fontSize: "0.875rem", color: "var(--color-gray-500)", marginTop: "4px" }}>Fill in the details below to create a professional estimate for your customer.</p>
      </div>
      <div style={{ background: "white", borderRadius: "var(--radius-xl)", border: "1px solid var(--color-gray-200)", boxShadow: "var(--shadow-md)", padding: "32px" }}>
        <StepIndicator current={step} />
        {step === 1 && <Step1 form={form} setForm={setForm} />}
        {step === 2 && <Step2 form={form} setForm={setForm} />}
        {step === 3 && <Step3 form={form} setForm={setForm} />}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "32px", paddingTop: "24px", borderTop: "1px solid var(--color-gray-100)" }}>
          {step > 1 ? (
            <button id="btn-back" onClick={() => setStep(step - 1)} style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "10px 20px", borderRadius: "var(--radius-md)", border: "1px solid var(--color-gray-300)", background: "white", color: "var(--color-gray-700)", fontWeight: 600, fontSize: "0.875rem", cursor: "pointer" }}>
              <ArrowLeft size={15} /> Back
            </button>
          ) : <div />}
          {step < 3 ? (
            <button id="btn-next" onClick={() => setStep(step + 1)} disabled={step === 1 && !isStep1Valid} style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "10px 24px", borderRadius: "var(--radius-md)", background: step === 1 && !isStep1Valid ? "var(--color-gray-200)" : "var(--color-teal)", color: step === 1 && !isStep1Valid ? "var(--color-gray-400)" : "white", fontWeight: 600, fontSize: "0.875rem", cursor: step === 1 && !isStep1Valid ? "not-allowed" : "pointer", border: "none" }}>
              Continue <ArrowRight size={15} />
            </button>
          ) : (
            <button id="btn-submit" onClick={() => setSubmitted(true)} style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "10px 24px", borderRadius: "var(--radius-md)", background: "var(--color-teal)", color: "white", fontWeight: 600, fontSize: "0.875rem", cursor: "pointer", border: "none" }}>
              <Send size={15} /> Save & Send Estimate
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
