import React, { useState } from "react";

interface SettingsViewProps {
  taxRate: number;
  setTaxRate: (rate: number) => void;
  currency: string;
  setCurrency: (curr: string) => void;
  costBasis: string;
  setCostBasis: (basis: string) => void;
  apiSpeed: number;
  setApiSpeed: (speed: number) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  taxRate,
  setTaxRate,
  currency,
  setCurrency,
  costBasis,
  setCostBasis,
  apiSpeed,
  setApiSpeed,
}) => {
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg("⚙️ Settings updated and saved successfully!");
    setTimeout(() => {
      setSuccessMsg(null);
    }, 3000);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <div>
        <h2 style={{ fontSize: "1.8rem", marginBottom: "0.25rem" }}>System Settings</h2>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
          Configure calculations, currency representations, cost tracking methods, and API simulator options.
        </p>
      </div>

      {successMsg && (
        <div className="savings-banner" style={{ background: "rgba(2, 132, 199, 0.1)", borderColor: "rgba(2, 132, 199, 0.3)" }}>
          <span style={{ fontWeight: 600 }}>{successMsg}</span>
        </div>
      )}

      <form className="glass-card" onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        {/* Financial Settings Section */}
        <div>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "1rem", color: "var(--color-accent)" }}>Financial Configurations</h3>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
            {/* Currency Choice */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <label style={{ fontSize: "0.9rem", color: "var(--text-secondary)", fontWeight: 600 }}>
                Default Currency
              </label>
              <select
                className="sell-input"
                style={{ width: "100%", height: "42px", background: "rgba(255,255,255,0.03)" }}
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                <option value="INR" style={{ backgroundColor: "var(--bg-secondary)", color: "#fff" }}>INR (₹)</option>
                <option value="USD" style={{ backgroundColor: "var(--bg-secondary)", color: "#fff" }}>USD ($)</option>
              </select>
            </div>

            {/* Cost Basis Choice */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <label style={{ fontSize: "0.9rem", color: "var(--text-secondary)", fontWeight: 600 }}>
                Cost Basis Method
              </label>
              <select
                className="sell-input"
                style={{ width: "100%", height: "42px", background: "rgba(255,255,255,0.03)" }}
                value={costBasis}
                onChange={(e) => setCostBasis(e.target.value)}
              >
                <option value="FIFO" style={{ backgroundColor: "var(--bg-secondary)", color: "#fff" }}>FIFO (First-In, First-Out)</option>
                <option value="LIFO" style={{ backgroundColor: "var(--bg-secondary)", color: "#fff" }}>LIFO (Last-In, First-Out)</option>
                <option value="HIFO" style={{ backgroundColor: "var(--bg-secondary)", color: "#fff" }}>HIFO (Highest-In, First-Out)</option>
              </select>
            </div>
          </div>

          {/* Tax Rate Slider */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <label style={{ fontSize: "0.9rem", color: "var(--text-secondary)", fontWeight: 600 }}>
                Capital Gains Tax Rate
              </label>
              <span style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--color-profit)" }}>{taxRate}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="1"
              value={taxRate}
              style={{ width: "100%", cursor: "pointer", accentColor: "var(--color-brand)" }}
              onChange={(e) => setTaxRate(parseInt(e.target.value))}
            />
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
              Adjusting this slider updates the "You're going to save" calculations in real-time. (Default: 30%)
            </span>
          </div>
        </div>

        <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.05)" }} />

        {/* API / Simulator Settings */}
        <div>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "1.25rem", color: "var(--color-accent)" }}>Simulator Preferences</h3>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label style={{ fontSize: "0.9rem", color: "var(--text-secondary)", fontWeight: 600 }}>
              Mock API Network Speed Simulation
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
              <button
                type="button"
                className={`pill-button ${apiSpeed === 200 ? "active" : ""}`}
                style={{ justifyContent: "center", padding: "0.75rem 0" }}
                onClick={() => setApiSpeed(200)}
              >
                ⚡ Fast (200ms)
              </button>
              <button
                type="button"
                className={`pill-button ${apiSpeed === 800 ? "active" : ""}`}
                style={{ justifyContent: "center", padding: "0.75rem 0" }}
                onClick={() => setApiSpeed(800)}
              >
                ⏱️ Normal (800ms)
              </button>
              <button
                type="button"
                className={`pill-button ${apiSpeed === 2000 ? "active" : ""}`}
                style={{ justifyContent: "center", padding: "0.75rem 0" }}
                onClick={() => setApiSpeed(2000)}
              >
                💤 Slow (2.0s)
              </button>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1rem" }}>
          <button
            type="submit"
            className="pill-button active"
            style={{
              background: "linear-gradient(135deg, var(--color-brand) 0%, var(--color-accent) 100%)",
              color: "#fff",
              border: "none",
              padding: "0.75rem 2rem",
              borderRadius: "var(--border-radius-md)",
            }}
          >
            Apply Configurations
          </button>
        </div>
      </form>
    </div>
  );
};
