import React, { useState, useMemo } from "react";
import { Holding } from "../data/mockData";

interface HoldingsTableProps {
  holdings: Holding[];
  selectedIds: string[];
  amountsToSell: { [id: string]: number };
  onSelectionChange: (id: string, isSelected: boolean) => void;
  onSelectAllChange: (ids: string[], isSelected: boolean) => void;
  onAmountToSellChange: (id: string, amount: number) => void;
  loading: boolean;
  error: string | null;
  currency: string;
}

type SortKey = "coin" | "totalHoldings" | "averageBuyPrice" | "currentPrice" | "stcg" | "ltcg";
type SortOrder = "asc" | "desc";

export const HoldingsTable: React.FC<HoldingsTableProps> = ({
  holdings,
  selectedIds,
  amountsToSell,
  onSelectionChange,
  onSelectAllChange,
  onAmountToSellChange,
  loading,
  error,
  currency,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"all" | "gains" | "losses">("all");
  const [sortKey, setSortKey] = useState<SortKey>("coin");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [isViewAll, setIsViewAll] = useState(false);

  // Currency format helper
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

  // Handle header sort clicks
  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("desc"); // Default to desc for amount categories
    }
  };

  // Filter and sort holdings
  const processedHoldings = useMemo(() => {
    // 1. Search filter
    let result = holdings.filter(
      (h) =>
        h.coin.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.coinName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // 2. Tab filter (Gains vs Losses)
    if (filterType === "gains") {
      result = result.filter((h) => (h.stcg.gain + h.ltcg.gain) > 0);
    } else if (filterType === "losses") {
      result = result.filter((h) => (h.stcg.gain + h.ltcg.gain) < 0);
    }

    // 3. Sorting
    result.sort((a, b) => {
      let valA: any = a[sortKey as keyof Holding];
      let valB: any = b[sortKey as keyof Holding];

      // Handle nested values
      if (sortKey === "stcg") {
        valA = a.stcg.gain;
        valB = b.stcg.gain;
      } else if (sortKey === "ltcg") {
        valA = a.ltcg.gain;
        valB = b.ltcg.gain;
      }

      if (typeof valA === "string") {
        return sortOrder === "asc"
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      } else {
        return sortOrder === "asc" ? valA - valB : valB - valA;
      }
    });

    return result;
  }, [holdings, searchTerm, filterType, sortKey, sortOrder]);

  // Determine pagination / row limits
  const displayedHoldings = isViewAll ? processedHoldings : processedHoldings.slice(0, 4);

  // Checkbox: is all filtered rows selected?
  const isAllSelected = useMemo(() => {
    if (processedHoldings.length === 0) return false;
    return processedHoldings.every((h) => selectedIds.includes(h.id));
  }, [processedHoldings, selectedIds]);

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = e.target.checked;
    const filteredIds = processedHoldings.map((h) => h.id);
    onSelectAllChange(filteredIds, isChecked);
  };

  const getSortIndicator = (key: SortKey) => {
    if (sortKey !== key) return null;
    return sortOrder === "asc" ? " ▲" : " ▼";
  };

  if (loading) {
    return (
      <div className="glass-card holdings-container">
        <div className="loader-wrapper">
          <div className="spinner"></div>
          <p>Retrieving your crypto portfolio...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-card holdings-container">
        <div className="error-wrapper">
          <span style={{ fontSize: "2rem", color: "var(--color-loss)" }}>⚠️</span>
          <p>Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card holdings-container">
      <div className="table-header-group">
        <h3 className="table-title">
          Holdings Portfolio
          <span className="table-count-badge">
            {processedHoldings.length} {processedHoldings.length === 1 ? "asset" : "assets"}
          </span>
        </h3>

        <div className="table-actions">
          <button
            className={`pill-button ${filterType === "all" ? "active" : ""}`}
            onClick={() => setFilterType("all")}
          >
            All
          </button>
          <button
            className={`pill-button ${filterType === "gains" ? "active" : ""}`}
            onClick={() => setFilterType("gains")}
          >
            Gains
          </button>
          <button
            className={`pill-button ${filterType === "losses" ? "active" : ""}`}
            onClick={() => setFilterType("losses")}
          >
            Losses
          </button>
        </div>
      </div>

      <div className="control-bar">
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search coin by name or ticker..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="table-wrapper">
        <table className="holdings-table">
          <thead>
            <tr>
              <th className="checkbox-cell">
                <label className="custom-checkbox">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    onChange={handleSelectAll}
                  />
                  <span className="checkmark"></span>
                </label>
              </th>
              <th className="sortable" onClick={() => handleSort("coin")}>
                Asset{getSortIndicator("coin")}
              </th>
              <th className="sortable" onClick={() => handleSort("totalHoldings")}>
                Holdings{getSortIndicator("totalHoldings")}
              </th>
              <th className="sortable" onClick={() => handleSort("currentPrice")}>
                Current Price{getSortIndicator("currentPrice")}
              </th>
              <th className="sortable" onClick={() => handleSort("stcg")}>
                Short-Term Gain{getSortIndicator("stcg")}
              </th>
              <th className="sortable" onClick={() => handleSort("ltcg")}>
                Long-Term Gain{getSortIndicator("ltcg")}
              </th>
              <th>Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {displayedHoldings.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", padding: "3rem", color: "var(--text-secondary)" }}>
                  No assets found matching your criteria.
                </td>
              </tr>
            ) : (
              displayedHoldings.map((holding) => {
                const isSelected = selectedIds.includes(holding.id);
                const stcgNet = holding.stcg.gain;
                const ltcgNet = holding.ltcg.gain;
                const sellValue = amountsToSell[holding.id] !== undefined ? amountsToSell[holding.id] : 0;

                return (
                  <tr key={holding.id} className={isSelected ? "row-selected" : ""}>
                    <td className="checkbox-cell">
                      <label className="custom-checkbox">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => onSelectionChange(holding.id, e.target.checked)}
                        />
                        <span className="checkmark"></span>
                      </label>
                    </td>
                    <td>
                      <div className="asset-cell">
                        <img src={holding.logo} alt={holding.coinName} className="coin-logo" />
                        <div className="asset-names">
                          <span className="coin-ticker">{holding.coin}</span>
                          <span className="coin-name">{holding.coinName}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="holdings-cell">
                        <span className="holdings-qty">{holding.totalHoldings}</span>
                        <span className="holdings-avg">Avg: {formatCurrency(holding.averageBuyPrice)}</span>
                      </div>
                    </td>
                    <td style={{ fontWeight: 600 }}>{formatCurrency(holding.currentPrice)}</td>
                    <td>
                      <div className="gain-cell">
                        <span className={`gain-value ${stcgNet >= 0 ? "positive" : "negative"}`}>
                          {formatCurrency(stcgNet)}
                        </span>
                        <span className="gain-balance">Bal: {holding.stcg.balance}</span>
                      </div>
                    </td>
                    <td>
                      <div className="gain-cell">
                        <span className={`gain-value ${ltcgNet >= 0 ? "positive" : "negative"}`}>
                          {formatCurrency(ltcgNet)}
                        </span>
                        <span className="gain-balance">Bal: {holding.ltcg.balance}</span>
                      </div>
                    </td>
                    <td>
                      <div className="sell-input-wrapper">
                        <input
                          type="number"
                          className="sell-input"
                          value={isSelected ? sellValue : ""}
                          placeholder="0.00"
                          disabled={!isSelected}
                          min={0}
                          max={holding.totalHoldings}
                          step="any"
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            onAmountToSellChange(holding.id, isNaN(val) ? 0 : val);
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {processedHoldings.length > 4 && (
        <div className="table-footer">
          <button className="view-more-button" onClick={() => setIsViewAll(!isViewAll)}>
            {isViewAll ? "View Less ▲" : "View All Holdings ▼"}
          </button>
        </div>
      )}
    </div>
  );
};
