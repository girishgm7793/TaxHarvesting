import React, { useState } from "react";

interface TaxReportsViewProps {
  currency: string;
}

export const TaxReportsView: React.FC<TaxReportsViewProps> = ({ currency }) => {
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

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

  const handleGenerate = () => {
    setGenerating(true);
    setGenerated(false);
    setMessage(null);

    // Simulate audit generation
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 1500);
  };

  const handleDownload = () => {
    setMessage("📥 PDF Report downloaded successfully!");
    setTimeout(() => {
      setMessage(null);
    }, 3000);
  };

  // Mock generated tax values
  const stcgRealised = 1200 - 500; // 700
  const ltcgRealised = 0;
  const totalTaxable = stcgRealised + ltcgRealised;
  const flatTax = totalTaxable * 0.3; // 30% tax
  const cess = flatTax * 0.04;        // 4% cess
  const tdsDeducted = 4500;           // Mock 1% TDS already paid
  const finalTaxPayable = Math.max(0, flatTax + cess - tdsDeducted);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <div>
        <h2 style={{ fontSize: "1.8rem", marginBottom: "0.25rem" }}>Tax Reports & Audits</h2>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
          Generate, view, and download audit-ready cryptocurrency tax reports compliant with tax filings.
        </p>
      </div>

      {message && (
        <div className="savings-banner" style={{ background: "rgba(16, 185, 129, 0.1)", borderColor: "rgba(16, 185, 129, 0.3)" }}>
          <span style={{ fontWeight: 600 }}>{message}</span>
        </div>
      )}

      {/* Main Box */}
      <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "1rem" }}>
          <div>
            <h3 style={{ fontSize: "1.1rem" }}>FY 2025 - 2026 Crypto Tax Report</h3>
            <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Assessment Year: 2026-2027</span>
          </div>

          {!generating && !generated && (
            <button className="pill-button active" onClick={handleGenerate}>
              Generate Report
            </button>
          )}

          {generating && (
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <div className="spinner" style={{ width: "20px", height: "20px", borderWidth: "2px" }}></div>
              <span style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>Auditing transactions...</span>
            </div>
          )}

          {generated && (
            <div style={{ display: "flex", gap: "1rem" }}>
              <button className="pill-button" onClick={handleGenerate}>
                Regenerate
              </button>
              <button
                className="pill-button active"
                style={{ background: "linear-gradient(135deg, var(--color-profit) 0%, var(--color-accent) 100%)", color: "#fff", border: "none" }}
                onClick={handleDownload}
              >
                Download PDF
              </button>
            </div>
          )}
        </div>

        {/* Not Generated Placeholder */}
        {!generating && !generated && (
          <div style={{ textAlign: "center", padding: "3rem 1rem", color: "var(--text-secondary)", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontSize: "3rem" }}>📄</span>
            <p style={{ maxWidth: "450px", lineHeight: 1.5 }}>
              Your tax report for the financial year 2025-26 has not been generated yet. Click "Generate Report" above to compile your transactions.
            </p>
          </div>
        )}

        {/* Generating Indicator */}
        {generating && (
          <div style={{ textAlign: "center", padding: "4rem 1rem", color: "var(--text-secondary)" }}>
            <p>Our tax engine is calculating capital gains based on FIFO cost basis method...</p>
          </div>
        )}

        {/* Generated Report View */}
        {generated && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <h4 style={{ fontSize: "1rem", color: "var(--color-accent)" }}>Report Summary</h4>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
              {/* Capital Gains Section */}
              <div className="breakdown-section" style={{ background: "rgba(255,255,255,0.01)" }}>
                <h5 style={{ fontWeight: 600, marginBottom: "1rem" }}>Capital Gains Summary</h5>
                <div className="breakdown-row" style={{ marginBottom: "0.75rem" }}>
                  <span className="val-label">Short-Term Gains (STCG)</span>
                  <span className="val-amount positive">{formatVal(stcgRealised)}</span>
                </div>
                <div className="breakdown-row" style={{ marginBottom: "0.75rem" }}>
                  <span className="val-label">Long-Term Gains (LTCG)</span>
                  <span className="val-amount">{formatVal(ltcgRealised)}</span>
                </div>
                <div className="net-gain-row" style={{ borderTopStyle: "dashed" }}>
                  <span className="val-label">Total Taxable Income</span>
                  <span className="val-amount positive">{formatVal(totalTaxable)}</span>
                </div>
              </div>

              {/* Tax Calculations */}
              <div className="breakdown-section" style={{ background: "rgba(255,255,255,0.01)" }}>
                <h5 style={{ fontWeight: 600, marginBottom: "1rem" }}>Tax Liability Breakdown</h5>
                <div className="breakdown-row" style={{ marginBottom: "0.5rem" }}>
                  <span className="val-label">Flat Tax (30% on VDAs)</span>
                  <span className="val-amount">{formatVal(flatTax)}</span>
                </div>
                <div className="breakdown-row" style={{ marginBottom: "0.5rem" }}>
                  <span className="val-label">Health & Education Cess (4%)</span>
                  <span className="val-amount">{formatVal(cess)}</span>
                </div>
                <div className="breakdown-row" style={{ marginBottom: "0.5rem" }}>
                  <span className="val-label">TDS Paid (1% at source)</span>
                  <span className="val-amount negative">-{formatVal(tdsDeducted)}</span>
                </div>
                <div className="net-gain-row" style={{ borderTopStyle: "dashed" }}>
                  <span className="val-label">Final Tax Payable</span>
                  <span className={`val-amount ${finalTaxPayable > 0 ? "negative" : "positive"}`}>
                    {formatVal(finalTaxPayable)}
                  </span>
                </div>
              </div>
            </div>
            
            <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.5, background: "rgba(255,255,255,0.02)", padding: "1rem", borderRadius: "8px" }}>
              📝 <strong>Audit Notes:</strong> Calculations were completed using the FIFO cost matching protocol. In accordance with Section 115BBH of the Income Tax Act, losses generated on crypto assets cannot be offset against other gains for calculating tax liability.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
