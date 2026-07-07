import React, { useState, useEffect } from "react";
import { fetchCapitalGains, fetchHoldings } from "../services/api";
import { CapitalGains, Holding } from "../data/mockData";
import { CapitalGainsCard } from "./CapitalGainsCard";
import { HoldingsTable } from "./HoldingsTable";

interface TaxCalculatorProps {
  taxRate: number;
  currency: string;
}

export const TaxCalculator: React.FC<TaxCalculatorProps> = ({ taxRate, currency }) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  const [preGains, setPreGains] = useState<CapitalGains>({
    stcg: { profits: 0, losses: 0 },
    ltcg: { profits: 0, losses: 0 },
  });
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [amountsToSell, setAmountsToSell] = useState<{ [id: string]: number }>({});

  // Fetch initial mock data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [gainsData, holdingsData] = await Promise.all([
          fetchCapitalGains(),
          fetchHoldings(),
        ]);
        setPreGains(gainsData);
        setHoldings(holdingsData);
        setError(null);
      } catch (err) {
        setError("Failed to load tax and holdings data. Please refresh.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Selection toggle logic
  const handleSelectionChange = (id: string, isSelected: boolean) => {
    const holding = holdings.find((h) => h.id === id);
    if (!holding) return;

    if (isSelected) {
      setSelectedIds((prev) => [...prev, id]);
      // Populate sell amount with full holding qty
      setAmountsToSell((prev) => ({
        ...prev,
        [id]: holding.totalHoldings,
      }));
    } else {
      setSelectedIds((prev) => prev.filter((item) => item !== id));
      // Remove sell amount entry
      setAmountsToSell((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }
  };

  // Select all or Deselect all currently filtered rows
  const handleSelectAllChange = (idsToSet: string[], shouldSelect: boolean) => {
    if (shouldSelect) {
      setSelectedIds((prev) => {
        const next = [...prev];
        idsToSet.forEach((id) => {
          if (!next.includes(id)) next.push(id);
        });
        return next;
      });

      setAmountsToSell((prev) => {
        const next = { ...prev };
        idsToSet.forEach((id) => {
          const holding = holdings.find((h) => h.id === id);
          if (holding) next[id] = holding.totalHoldings;
        });
        return next;
      });
    } else {
      setSelectedIds((prev) => prev.filter((id) => !idsToSet.includes(id)));
      setAmountsToSell((prev) => {
        const next = { ...prev };
        idsToSet.forEach((id) => {
          delete next[id];
        });
        return next;
      });
    }
  };

  // Change amount to sell on checking/editing
  const handleAmountToSellChange = (id: string, amount: number) => {
    const holding = holdings.find((h) => h.id === id);
    if (!holding) return;

    // Clamp between 0 and totalHoldings
    const clampedAmount = Math.max(0, Math.min(amount, holding.totalHoldings));
    
    setAmountsToSell((prev) => ({
      ...prev,
      [id]: clampedAmount,
    }));
  };

  // Reset helper
  const handleReset = () => {
    setSelectedIds([]);
    setAmountsToSell({});
  };

  // Compute Post Harvesting Gains based on selections
  const postGains = React.useMemo<CapitalGains>(() => {
    // Start with the initial pre-harvesting values
    let stcgProfits = preGains.stcg.profits;
    let stcgLosses = preGains.stcg.losses;
    let ltcgProfits = preGains.ltcg.profits;
    let ltcgLosses = preGains.ltcg.losses;

    selectedIds.forEach((id) => {
      const holding = holdings.find((h) => h.id === id);
      if (!holding) return;

      const sellQty = amountsToSell[id] !== undefined ? amountsToSell[id] : holding.totalHoldings;
      
      // Calculate fraction of asset being sold
      const sellProportion = holding.totalHoldings > 0 ? sellQty / holding.totalHoldings : 0;

      // STCG adjustment
      const realisedStcg = holding.stcg.gain * sellProportion;
      if (realisedStcg > 0) {
        stcgProfits += realisedStcg;
      } else if (realisedStcg < 0) {
        stcgLosses += Math.abs(realisedStcg);
      }

      // LTCG adjustment
      const realisedLtcg = holding.ltcg.gain * sellProportion;
      if (realisedLtcg > 0) {
        ltcgProfits += realisedLtcg;
      } else if (realisedLtcg < 0) {
        ltcgLosses += Math.abs(realisedLtcg);
      }
    });

    return {
      stcg: {
        profits: Math.round(stcgProfits),
        losses: Math.round(stcgLosses),
      },
      ltcg: {
        profits: Math.round(ltcgProfits),
        losses: Math.round(ltcgLosses),
      },
    };
  }, [preGains, holdings, selectedIds, amountsToSell]);

  return (
    <main>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h2 style={{ fontSize: "1.8rem", marginBottom: "0.25rem" }}>Tax Loss Harvesting Dashboard</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
            Offset capital gains taxes by strategically realizing losses in your crypto assets.
          </p>
        </div>
        {selectedIds.length > 0 && (
          <button className="pill-button" onClick={handleReset} style={{ borderColor: "var(--color-loss)", color: "#fff" }}>
            Reset Selections ({selectedIds.length})
          </button>
        )}
      </div>

      <CapitalGainsCard preGains={preGains} postGains={postGains} taxRate={taxRate} currency={currency} />

      <HoldingsTable
        holdings={holdings}
        selectedIds={selectedIds}
        amountsToSell={amountsToSell}
        onSelectionChange={handleSelectionChange}
        onSelectAllChange={handleSelectAllChange}
        onAmountToSellChange={handleAmountToSellChange}
        loading={loading}
        error={error}
        currency={currency}
      />
    </main>
  );
};
