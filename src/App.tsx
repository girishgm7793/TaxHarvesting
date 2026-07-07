import { useState } from "react";
import { Header } from "./components/Header";
import { TaxCalculator } from "./components/TaxCalculator";
import { TaxGuide } from "./components/TaxGuide";
import { DashboardView } from "./components/DashboardView";
import { TaxReportsView } from "./components/TaxReportsView";
import { SettingsView } from "./components/SettingsView";

function App() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [taxRate, setTaxRateState] = useState<number>(() => {
    const stored = localStorage.getItem("koinx_tax_rate");
    return stored ? parseInt(stored) : 30;
  });
  const [currency, setCurrencyState] = useState<string>(() => {
    const stored = localStorage.getItem("koinx_currency");
    return stored || "INR";
  });
  const [costBasis, setCostBasisState] = useState<string>(() => {
    const stored = localStorage.getItem("koinx_cost_basis");
    return stored || "FIFO";
  });
  const [apiSpeed, setApiSpeedState] = useState<number>(() => {
    const stored = localStorage.getItem("koinx_api_speed");
    return stored ? parseInt(stored) : 800;
  });

  const setTaxRate = (rate: number) => {
    setTaxRateState(rate);
    localStorage.setItem("koinx_tax_rate", rate.toString());
  };

  const setCurrency = (curr: string) => {
    setCurrencyState(curr);
    localStorage.setItem("koinx_currency", curr);
  };

  const setCostBasis = (basis: string) => {
    setCostBasisState(basis);
    localStorage.setItem("koinx_cost_basis", basis);
  };

  const setApiSpeed = (speed: number) => {
    setApiSpeedState(speed);
    localStorage.setItem("koinx_api_speed", speed.toString());
  };

  return (
    <>
      <Header activeTab={activeTab} onTabChange={setActiveTab} currency={currency} />
      <div className="app-container">
        {activeTab === "dashboard" && (
          <DashboardView onTabChange={setActiveTab} currency={currency} />
        )}
        
        {activeTab === "harvesting" && (
          <>
            <TaxCalculator taxRate={taxRate} currency={currency} />
            <TaxGuide />
          </>
        )}
        
        {activeTab === "tax-reports" && (
          <TaxReportsView currency={currency} />
        )}
        
        {activeTab === "settings" && (
          <SettingsView
            taxRate={taxRate}
            setTaxRate={setTaxRate}
            currency={currency}
            setCurrency={setCurrency}
            costBasis={costBasis}
            setCostBasis={setCostBasis}
            apiSpeed={apiSpeed}
            setApiSpeed={setApiSpeed}
          />
        )}
        
        <footer className="app-footer">
          <p>© 2026 KoinX. Developed as a Frontend Internship Technical Assignment. All rights reserved.</p>
          <p style={{ marginTop: "0.5rem", fontSize: "0.75rem", color: "var(--text-muted)" }}>
            *Disclaimer: The tax calculations in this simulator are for informational and educational purposes only and do not constitute professional tax advice.
          </p>
        </footer>
      </div>
    </>
  );
}

export default App;
