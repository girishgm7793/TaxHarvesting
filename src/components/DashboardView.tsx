import React from "react";

interface DashboardViewProps {
  onTabChange: (tab: string) => void;
  currency: string;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onTabChange, currency }) => {
  const formatVal = (val: number) => {
    const rate = currency === "USD" ? 1 / 85 : 1;
    const convertedVal = Math.round(val * rate);
    const isNegative = convertedVal < 0;
    const formatted = new Intl.NumberFormat(currency === "USD" ? "en-US" : "en-IN", {
      style: "currency",
      currency: currency,
      maximumFractionDigits: 0,
    }).format(Math.abs(convertedVal));
    return isNegative ? `-${formatted}` : formatted;
  };

  // Mock statistics for summary
  const totalPortfolioValue = 450000;
  const totalInvestedValue = 398000;
  const unrealisedReturns = totalPortfolioValue - totalInvestedValue;
  const realisedGains = 21000; // Mock STCG + LTCG

  const assets = [
    { name: "Bitcoin (BTC)", allocation: 55, color: "#f7931a", value: 247500 },
    { name: "Ethereum (ETH)", allocation: 28, color: "#627eea", value: 126000 },
    { name: "Solana (SOL)", allocation: 10, color: "#14f195", value: 45000 },
    { name: "Polygon (MATIC)", allocation: 5, color: "#8247e5", value: 22500 },
    { name: "Others", allocation: 2, color: "#64748b", value: 9000 },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <div>
        <h2 style={{ fontSize: "1.8rem", marginBottom: "0.25rem" }}>Portfolio Overview</h2>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
          Welcome back, Girish. Here is your portfolio performance and tax summary.
        </p>
      </div>

      {/* KPI Cards Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <span style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: 600 }}>
            Total Portfolio Value
          </span>
          <span style={{ fontSize: "1.8rem", fontWeight: 800, fontFamily: "var(--font-heading)" }}>
            {formatVal(totalPortfolioValue)}
          </span>
          <span style={{ fontSize: "0.85rem", color: "var(--color-profit)", fontWeight: 600 }}>
            ↑ +13.1% overall return
          </span>
        </div>

        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <span style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: 600 }}>
            Unrealised Profits
          </span>
          <span style={{ fontSize: "1.8rem", fontWeight: 800, fontFamily: "var(--font-heading)", color: "var(--color-profit)" }}>
            {formatVal(unrealisedReturns)}
          </span>
          <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
            Across 5 holdings
          </span>
        </div>

        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <span style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: 600 }}>
            Realised Capital Gains (FY)
          </span>
          <span style={{ fontSize: "1.8rem", fontWeight: 800, fontFamily: "var(--font-heading)" }}>
            {formatVal(realisedGains)}
          </span>
          <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
            Subject to tax calculations
          </span>
        </div>

        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "0.5rem", borderLeft: "4px solid var(--color-accent)" }}>
          <span style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: 600 }}>
            Harvesting Opportunities
          </span>
          <span style={{ fontSize: "1.8rem", fontWeight: 800, fontFamily: "var(--font-heading)", color: "var(--color-accent)" }}>
            2 Assets
          </span>
          <span style={{ fontSize: "0.85rem", color: "var(--color-profit)", fontWeight: 600, cursor: "pointer" }} onClick={() => onTabChange("harvesting")}>
            Harvest now to save taxes →
          </span>
        </div>
      </div>

      {/* Main Charts & Actions Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2rem" }}>
        {/* Asset Allocation */}
        <div className="glass-card">
          <h3 style={{ fontSize: "1.2rem", marginBottom: "1.5rem" }}>Asset Allocation</h3>
          
          <div style={{ display: "flex", height: "24px", borderRadius: "12px", overflow: "hidden", marginBottom: "2rem" }}>
            {assets.map((asset) => (
              <div
                key={asset.name}
                style={{
                  width: `${asset.allocation}%`,
                  backgroundColor: asset.color,
                  height: "100%",
                }}
                title={`${asset.name}: ${asset.allocation}%`}
              />
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.25rem" }}>
            {assets.map((asset) => (
              <div key={asset.name} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ width: "12px", height: "12px", borderRadius: "3px", backgroundColor: asset.color }} />
                <div style={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{asset.name}</span>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    {formatVal(asset.value)} ({asset.allocation}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions & Reminders */}
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <h3 style={{ fontSize: "1.2rem" }}>Quick Actions</h3>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <button
              className="pill-button"
              style={{
                width: "100%",
                justifyContent: "center",
                background: "linear-gradient(135deg, var(--color-brand) 0%, var(--color-accent) 100%)",
                color: "#fff",
                border: "none",
                padding: "0.8rem",
                borderRadius: "var(--border-radius-md)",
              }}
              onClick={() => onTabChange("harvesting")}
            >
              Start Tax Loss Harvesting
            </button>

            <button
              className="pill-button"
              style={{ width: "100%", justifyContent: "center", padding: "0.8rem", borderRadius: "var(--border-radius-md)" }}
              onClick={() => onTabChange("tax-reports")}
            >
              Generate Tax Report
            </button>

            <button
              className="pill-button"
              style={{ width: "100%", justifyContent: "center", padding: "0.8rem", borderRadius: "var(--border-radius-md)" }}
              onClick={() => onTabChange("settings")}
            >
              Configure Settings
            </button>
          </div>

          <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1rem", fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
            💡 <strong>Tax Tip:</strong> The financial year is coming to an end. Harvest your losses today to claim tax offsets on next year's filing.
          </div>
        </div>
      </div>
    </div>
  );
};
