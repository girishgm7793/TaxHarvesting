import React from "react";

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  currency: string;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange, currency }) => {
  const formatWalletAmount = () => {
    if (currency === "USD") {
      return "$5,294.12"; // ₹4,50,000 / 85
    }
    return "₹4,50,000.00";
  };

  const handleLinkClick = (e: React.MouseEvent, tab: string) => {
    e.preventDefault();
    onTabChange(tab);
  };

  return (
    <header className="navbar">
      <div className="brand" style={{ cursor: "pointer" }} onClick={(e) => handleLinkClick(e, "dashboard")}>
        <div className="logo-icon">K</div>
        <span className="brand-name">KoinX</span>
      </div>

      <nav className="nav-links">
        <a
          href="#dashboard"
          className={`nav-link ${activeTab === "dashboard" ? "active" : ""}`}
          onClick={(e) => handleLinkClick(e, "dashboard")}
        >
          Dashboard
        </a>
        <a
          href="#harvesting"
          className={`nav-link ${activeTab === "harvesting" ? "active" : ""}`}
          onClick={(e) => handleLinkClick(e, "harvesting")}
        >
          Tax Harvesting
        </a>
        <a
          href="#tax-reports"
          className={`nav-link ${activeTab === "tax-reports" ? "active" : ""}`}
          onClick={(e) => handleLinkClick(e, "tax-reports")}
        >
          Tax Reports
        </a>
        <a
          href="#settings"
          className={`nav-link ${activeTab === "settings" ? "active" : ""}`}
          onClick={(e) => handleLinkClick(e, "settings")}
        >
          Settings
        </a>
      </nav>

      <div className="navbar-right">
        <div className="wallet-badge">
          <span className="wallet-label">Wallet Balance</span>
          <span className="wallet-amount">{formatWalletAmount()}</span>
        </div>
        <div className="profile-avatar" title="Girish K." onClick={(e) => handleLinkClick(e, "settings")}>
          GK
        </div>
      </div>
    </header>
  );
};

