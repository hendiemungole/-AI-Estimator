"use client";

import { useState } from "react";
import { Save, User, Bell, CreditCard, Shield, Palette } from "lucide-react";
import { currentUser } from "@/app/lib/mock-data";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "security", label: "Security", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    fullName: currentUser.fullName,
    email: currentUser.email,
    companyName: currentUser.companyName,
    companyEmail: currentUser.companyEmail,
    phone: currentUser.phone,
    serviceType: currentUser.serviceType,
    timezone: currentUser.timezone,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--color-charcoal)" }}>
          Settings
        </h1>
        <p style={{ color: "var(--color-gray-500)", marginTop: "4px", fontSize: "0.875rem" }}>
          Manage your account preferences and business profile.
        </p>
      </div>

      <div style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>
        {/* Tab Sidebar */}
        <nav
          style={{
            width: "200px",
            flexShrink: 0,
            background: "white",
            borderRadius: "var(--radius-xl)",
            border: "1px solid var(--color-gray-200)",
            padding: "8px",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`settings-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "var(--radius-md)",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "0.875rem",
                  fontWeight: active ? 600 : 400,
                  background: active ? "var(--color-teal-50)" : "transparent",
                  color: active ? "var(--color-teal)" : "var(--color-gray-600)",
                  textAlign: "left",
                  transition: "all 0.15s",
                }}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Tab Content */}
        <div style={{ flex: 1 }}>
          {activeTab === "profile" && (
            <div
              style={{
                background: "white",
                borderRadius: "var(--radius-xl)",
                border: "1px solid var(--color-gray-200)",
                boxShadow: "var(--shadow-sm)",
                overflow: "hidden",
              }}
            >
              <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--color-gray-100)" }}>
                <h2 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--color-charcoal)" }}>
                  Business Profile
                </h2>
                <p style={{ fontSize: "0.8125rem", color: "var(--color-gray-500)", marginTop: "2px" }}>
                  This info appears on your estimates.
                </p>
              </div>
              <div style={{ padding: "24px", display: "grid", gap: "20px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <FieldGroup label="Full Name" id="fullName">
                    <input
                      id="fullName"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      style={inputStyle}
                    />
                  </FieldGroup>
                  <FieldGroup label="Email" id="email">
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      style={inputStyle}
                    />
                  </FieldGroup>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <FieldGroup label="Company Name" id="companyName">
                    <input
                      id="companyName"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      style={inputStyle}
                    />
                  </FieldGroup>
                  <FieldGroup label="Company Email" id="companyEmail">
                    <input
                      id="companyEmail"
                      type="email"
                      value={form.companyEmail}
                      onChange={(e) => setForm({ ...form, companyEmail: e.target.value })}
                      style={inputStyle}
                    />
                  </FieldGroup>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <FieldGroup label="Phone" id="phone">
                    <input
                      id="phone"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      style={inputStyle}
                    />
                  </FieldGroup>
                  <FieldGroup label="Service Type" id="serviceType">
                    <select
                      id="serviceType"
                      value={form.serviceType}
                      onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                      style={inputStyle}
                    >
                      {["Landscaping", "Roofing", "Painting", "HVAC", "Plumbing", "General Contracting", "Electrical", "Other"].map(
                        (s) => <option key={s}>{s}</option>
                      )}
                    </select>
                  </FieldGroup>
                </div>
                <FieldGroup label="Timezone" id="timezone">
                  <select
                    id="timezone"
                    value={form.timezone}
                    onChange={(e) => setForm({ ...form, timezone: e.target.value })}
                    style={inputStyle}
                  >
                    {[
                      "(GMT-08:00) Pacific Time (US & Canada)",
                      "(GMT-07:00) Mountain Time (US & Canada)",
                      "(GMT-06:00) Central Time (US & Canada)",
                      "(GMT-05:00) Eastern Time (US & Canada)",
                    ].map((tz) => <option key={tz}>{tz}</option>)}
                  </select>
                </FieldGroup>
              </div>
              <div
                style={{
                  padding: "16px 24px",
                  borderTop: "1px solid var(--color-gray-100)",
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "12px",
                }}
              >
                {saved && (
                  <span style={{ color: "var(--color-success)", fontSize: "0.875rem", alignSelf: "center" }}>
                    ✓ Changes saved
                  </span>
                )}
                <button id="save-settings-btn" onClick={handleSave} style={saveBtnStyle}>
                  <Save size={16} />
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <NotificationSettings />
          )}

          {activeTab === "billing" && (
            <BillingSettings user={currentUser} />
          )}

          {activeTab === "security" && (
            <SecuritySettings />
          )}

          {activeTab === "appearance" && (
            <AppearanceSettings />
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Sub-components ────────────────────────────────────────────────────────────

function FieldGroup({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label htmlFor={id} style={{ fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-gray-700)" }}>
        {label}
      </label>
      {children}
    </div>
  );
}

function SectionCard({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: "var(--radius-xl)",
        border: "1px solid var(--color-gray-200)",
        boxShadow: "var(--shadow-sm)",
        overflow: "hidden",
      }}
    >
      <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--color-gray-100)" }}>
        <h2 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--color-charcoal)" }}>{title}</h2>
        {description && (
          <p style={{ fontSize: "0.8125rem", color: "var(--color-gray-500)", marginTop: "2px" }}>{description}</p>
        )}
      </div>
      <div style={{ padding: "24px" }}>{children}</div>
    </div>
  );
}

function Toggle({ id, defaultChecked = true }: { id: string; defaultChecked?: boolean }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <button
      id={id}
      role="switch"
      aria-checked={on}
      onClick={() => setOn(!on)}
      style={{
        width: "44px",
        height: "24px",
        borderRadius: "12px",
        border: "none",
        cursor: "pointer",
        background: on ? "var(--color-teal)" : "var(--color-gray-300)",
        position: "relative",
        transition: "background 0.2s",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: "absolute",
          top: "3px",
          left: on ? "23px" : "3px",
          width: "18px",
          height: "18px",
          borderRadius: "50%",
          background: "white",
          transition: "left 0.2s",
          boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
        }}
      />
    </button>
  );
}

function NotificationRow({ id, label, description, defaultChecked }: { id: string; label: string; description: string; defaultChecked?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid var(--color-gray-100)" }}>
      <div>
        <p style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--color-charcoal)" }}>{label}</p>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-gray-500)", marginTop: "2px" }}>{description}</p>
      </div>
      <Toggle id={id} defaultChecked={defaultChecked} />
    </div>
  );
}

function NotificationSettings() {
  return (
    <SectionCard title="Notification Preferences" description="Choose how and when you want to be notified.">
      <div>
        <NotificationRow id="notif-estimate-sent" label="Estimate Sent" description="When an estimate is delivered to a customer" defaultChecked />
        <NotificationRow id="notif-estimate-viewed" label="Estimate Viewed" description="When a customer opens your estimate" defaultChecked />
        <NotificationRow id="notif-estimate-accepted" label="Estimate Accepted" description="When a customer accepts or rejects an estimate" defaultChecked />
        <NotificationRow id="notif-weekly-report" label="Weekly Report" description="Summary of your estimates and revenue every Monday" />
        <NotificationRow id="notif-product-updates" label="Product Updates" description="New features and improvements to AI Estimator" />
        <NotificationRow id="notif-billing-alerts" label="Billing Alerts" description="Upcoming renewals and payment receipts" defaultChecked />
      </div>
    </SectionCard>
  );
}

function BillingSettings({ user }: { user: typeof currentUser }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <SectionCard title="Current Plan" description="Your subscription details.">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px",
            borderRadius: "var(--radius-lg)",
            background: "var(--color-teal-50)",
            border: "1px solid var(--color-teal-100)",
          }}
        >
          <div>
            <p style={{ fontWeight: 700, fontSize: "1rem", color: "var(--color-teal)" }}>{user.plan} Plan</p>
            <p style={{ fontSize: "0.8125rem", color: "var(--color-gray-600)", marginTop: "2px" }}>
              ${user.planPrice}/month · Next billing: {user.nextBillingDate}
            </p>
          </div>
          <button id="upgrade-plan-btn" style={{ ...saveBtnStyle, fontSize: "0.8125rem", padding: "8px 16px" }}>
            Upgrade Plan
          </button>
        </div>
        <div style={{ marginTop: "20px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
          {[
            { label: "Estimates This Month", value: "24" },
            { label: "Total Sent", value: "142" },
            { label: "Avg. Response Time", value: "2m 15s" },
          ].map((stat) => (
            <div key={stat.label} style={{ padding: "14px", borderRadius: "var(--radius-lg)", background: "var(--color-gray-50)", border: "1px solid var(--color-gray-200)" }}>
              <p style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-charcoal)" }}>{stat.value}</p>
              <p style={{ fontSize: "0.75rem", color: "var(--color-gray-500)", marginTop: "2px" }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Payment Method">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ padding: "8px 12px", borderRadius: "var(--radius-md)", background: "var(--color-gray-100)", fontWeight: 700, fontSize: "0.875rem" }}>
              VISA
            </div>
            <div>
              <p style={{ fontSize: "0.875rem", fontWeight: 500 }}>•••• •••• •••• 4242</p>
              <p style={{ fontSize: "0.8125rem", color: "var(--color-gray-500)" }}>Expires 12/26</p>
            </div>
          </div>
          <button id="update-payment-btn" style={ghostBtnStyle}>Update</button>
        </div>
      </SectionCard>
    </div>
  );
}

function SecuritySettings() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <SectionCard title="Change Password" description="Use a strong password to keep your account secure.">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <FieldGroup label="Current Password" id="current-password">
            <input id="current-password" type="password" placeholder="••••••••" style={inputStyle} />
          </FieldGroup>
          <FieldGroup label="New Password" id="new-password">
            <input id="new-password" type="password" placeholder="••••••••" style={inputStyle} />
          </FieldGroup>
          <FieldGroup label="Confirm New Password" id="confirm-password">
            <input id="confirm-password" type="password" placeholder="••••••••" style={inputStyle} />
          </FieldGroup>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button id="change-password-btn" style={saveBtnStyle}>Update Password</button>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Two-Factor Authentication" description="Add an extra layer of security to your account.">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ fontSize: "0.875rem", fontWeight: 500 }}>Authenticator App</p>
            <p style={{ fontSize: "0.8125rem", color: "var(--color-gray-500)", marginTop: "2px" }}>
              Use an app like Google Authenticator or Authy
            </p>
          </div>
          <Toggle id="2fa-toggle" defaultChecked={false} />
        </div>
      </SectionCard>
    </div>
  );
}

function AppearanceSettings() {
  const [theme, setTheme] = useState("light");
  const [density, setDensity] = useState("comfortable");

  return (
    <SectionCard title="Appearance" description="Customize how AI Estimator looks for you.">
      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <div>
          <p style={{ fontSize: "0.875rem", fontWeight: 500, marginBottom: "12px" }}>Theme</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
            {[
              { id: "theme-light", value: "light", label: "Light", bg: "#ffffff", border: "#e5e7eb" },
              { id: "theme-dark", value: "dark", label: "Dark", bg: "#1f2937", border: "#374151" },
              { id: "theme-system", value: "system", label: "System", bg: "linear-gradient(135deg, #ffffff 50%, #1f2937 50%)", border: "#e5e7eb" },
            ].map((t) => (
              <button
                key={t.value}
                id={t.id}
                onClick={() => setTheme(t.value)}
                style={{
                  padding: "16px",
                  borderRadius: "var(--radius-lg)",
                  border: `2px solid ${theme === t.value ? "var(--color-teal)" : "var(--color-gray-200)"}`,
                  cursor: "pointer",
                  background: "white",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                  transition: "border-color 0.15s",
                }}
              >
                <div style={{ width: "48px", height: "32px", borderRadius: "6px", background: t.bg, border: `1px solid ${t.border}` }} />
                <span style={{ fontSize: "0.8125rem", fontWeight: theme === t.value ? 600 : 400, color: theme === t.value ? "var(--color-teal)" : "var(--color-gray-600)" }}>
                  {t.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p style={{ fontSize: "0.875rem", fontWeight: 500, marginBottom: "12px" }}>Density</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            {[
              { id: "density-comfortable", value: "comfortable", label: "Comfortable", desc: "More spacing, easier to scan" },
              { id: "density-compact", value: "compact", label: "Compact", desc: "Tighter layout, more on screen" },
            ].map((d) => (
              <button
                key={d.value}
                id={d.id}
                onClick={() => setDensity(d.value)}
                style={{
                  padding: "14px 16px",
                  borderRadius: "var(--radius-lg)",
                  border: `2px solid ${density === d.value ? "var(--color-teal)" : "var(--color-gray-200)"}`,
                  cursor: "pointer",
                  background: "white",
                  textAlign: "left",
                  transition: "border-color 0.15s",
                }}
              >
                <p style={{ fontSize: "0.875rem", fontWeight: density === d.value ? 600 : 500, color: density === d.value ? "var(--color-teal)" : "var(--color-charcoal)" }}>
                  {d.label}
                </p>
                <p style={{ fontSize: "0.8125rem", color: "var(--color-gray-500)", marginTop: "2px" }}>{d.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

// ─── Styles ────────────────────────────────────────────────────────────────────

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "9px 12px",
  borderRadius: "var(--radius-md)",
  border: "1px solid var(--color-gray-300)",
  fontSize: "0.875rem",
  color: "var(--color-charcoal)",
  background: "white",
  outline: "none",
  boxSizing: "border-box",
};

const saveBtnStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "9px 20px",
  borderRadius: "var(--radius-md)",
  border: "none",
  background: "var(--color-teal)",
  color: "white",
  fontSize: "0.875rem",
  fontWeight: 600,
  cursor: "pointer",
};

const ghostBtnStyle: React.CSSProperties = {
  padding: "8px 16px",
  borderRadius: "var(--radius-md)",
  border: "1px solid var(--color-gray-300)",
  background: "white",
  color: "var(--color-gray-700)",
  fontSize: "0.875rem",
  fontWeight: 500,
  cursor: "pointer",
};
