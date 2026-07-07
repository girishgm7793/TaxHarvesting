import React from "react";
import { CapitalGains } from "../data/mockData";

interface CapitalGainsCardProps {
  preGains: CapitalGains;
  postGains: CapitalGains;
  taxRate: number;
  currency: string;
}

export const CapitalGainsCard: React.FC<CapitalGainsCardProps> = ({ preGains, postGains, taxRate, currency }) => {
  // Format currency dynamically based on settings
  const formatCurrency = (val: number) => {
    const rate = currency === "USD" ? 1 / 85 : 1;
    const converted = Math.round(val * rate);
    const isNegative = converted < 0;
    const formatted = new Intl.NumberFormat(currency === "USD" ? "en-US" : "en-IN", {
      style: "currency",
      currency: currency,
      maximumFractionDigits: 0,
    }).format(Math.abs(converted));
    return isNegative ? `-${formatted}` : formatted;
  };

  // Calculations for Pre-Harvesting
  const preStcgNet = preGains.stcg.profits - preGains.stcg.losses;
  const preLtcgNet = preGains.ltcg.profits - preGains.ltcg.losses;
  const preRealisedGains = preStcgNet + preLtcgNet;

  // Calculations for Post-Harvesting
  const postStcgNet = postGains.stcg.profits - postGains.stcg.losses;
  const postLtcgNet = postGains.ltcg.profits - postGains.ltcg.losses;
  const postRealisedGains = postStcgNet + postLtcgNet;

  // Savings calculation based on dynamic tax rate
  const gainsDifference = preRealisedGains - postRealisedGains;
  const taxSavings = gainsDifference > 0 ? gainsDifference * (taxRate / 100) : 0;

  return (
    <div className="cards-grid">
      {/* Pre-Harvesting Card */}
      <div className="glass-card gains-card pre-harvest">
        <div className="card-header">
          <div className="card-title-group">
            <span className="card-label">Current Status</span>
            <h3 className="card-title">Pre-Harvesting</h3>
          </div>
          <span className="card-badge pre">Original</span>
        </div>

        <div className="gains-breakdown">
          {/* Short Term */}
          <div className="breakdown-section">
            <h4 className="breakdown-title">Short-Term Gains (STCG)</h4>
            <div className="breakdown-row">
              <span className="val-label">STCG Profits</span>
              <span className="val-amount positive">{formatCurrency(preGains.stcg.profits)}</span>
            </div>
            <div className="breakdown-row">
              <span className="val-label">STCG Losses</span>
              <span className="val-amount negative">-{formatCurrency(preGains.stcg.losses)}</span>
            </div>
            <div className="net-gain-row">
              <span className="val-label">Net STCG</span>
              <span className={`val-amount ${preStcgNet >= 0 ? "positive" : "negative"}`}>
                {formatCurrency(preStcgNet)}
              </span>
            </div>
          </div>

          {/* Long Term */}
          <div className="breakdown-section">
            <h4 className="breakdown-title">Long-Term Gains (LTCG)</h4>
            <div className="breakdown-row">
              <span className="val-label">LTCG Profits</span>
              <span className="val-amount positive">{formatCurrency(preGains.ltcg.profits)}</span>
            </div>
            <div className="breakdown-row">
              <span className="val-label">LTCG Losses</span>
              <span className="val-amount negative">-{formatCurrency(preGains.ltcg.losses)}</span>
            </div>
            <div className="net-gain-row">
              <span className="val-label">Net LTCG</span>
              <span className={`val-amount ${preLtcgNet >= 0 ? "positive" : "negative"}`}>
                {formatCurrency(preLtcgNet)}
              </span>
            </div>
          </div>
        </div>

        <div className="realised-gains-box">
          <div className="realised-label">
            <span className="realised-title">Realised Capital Gains</span>
            <span className="realised-subtitle">Sum of net short and long-term gains</span>
          </div>
          <span className={`realised-value ${preRealisedGains >= 0 ? "positive" : "negative"}`}>
            {formatCurrency(preRealisedGains)}
          </span>
        </div>
      </div>

      {/* After Harvesting Card */}
      <div className="glass-card gains-card post-harvest">
        <div className="card-header">
          <div className="card-title-group">
            <span className="card-label">Optimized Status</span>
            <h3 className="card-title">After Harvesting</h3>
          </div>
          <span className="card-badge post">Harvested</span>
        </div>

        <div className="gains-breakdown">
          {/* Short Term */}
          <div className="breakdown-section">
            <h4 className="breakdown-title">Short-Term Gains (STCG)</h4>
            <div className="breakdown-row">
              <span className="val-label">STCG Profits</span>
              <span className="val-amount positive">{formatCurrency(postGains.stcg.profits)}</span>
            </div>
            <div className="breakdown-row">
              <span className="val-label">STCG Losses</span>
              <span className="val-amount negative">-{formatCurrency(postGains.stcg.losses)}</span>
            </div>
            <div className="net-gain-row">
              <span className="val-label">Net STCG</span>
              <span className={`val-amount ${postStcgNet >= 0 ? "positive" : "negative"}`}>
                {formatCurrency(postStcgNet)}
              </span>
            </div>
          </div>

          {/* Long Term */}
          <div className="breakdown-section">
            <h4 className="breakdown-title">Long-Term Gains (LTCG)</h4>
            <div className="breakdown-row">
              <span className="val-label">LTCG Profits</span>
              <span className="val-amount positive">{formatCurrency(postGains.ltcg.profits)}</span>
            </div>
            <div className="breakdown-row">
              <span className="val-label">LTCG Losses</span>
              <span className="val-amount negative">-{formatCurrency(postGains.ltcg.losses)}</span>
            </div>
            <div className="net-gain-row">
              <span className="val-label">Net LTCG</span>
              <span className={`val-amount ${postLtcgNet >= 0 ? "positive" : "negative"}`}>
                {formatCurrency(postLtcgNet)}
              </span>
            </div>
          </div>
        </div>

        <div className="realised-gains-box">
          <div className="realised-label">
            <span className="realised-title">Realised Capital Gains</span>
            <span className="realised-subtitle">Sum of net short and long-term gains</span>
          </div>
          <span className={`realised-value ${postRealisedGains >= 0 ? "positive" : "negative"}`}>
            {formatCurrency(postRealisedGains)}
          </span>
        </div>

        {/* Celebratory Savings Banner */}
        {taxSavings > 0 && (
          <div className="savings-banner">
            <div className="savings-icon">✓</div>
            <div className="savings-text">
              You're going to save <span className="savings-amount">{formatCurrency(taxSavings)}</span> in taxes!
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
