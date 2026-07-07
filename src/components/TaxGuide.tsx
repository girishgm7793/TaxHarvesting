import React from "react";

export const TaxGuide: React.FC = () => {
  return (
    <section className="guide-container">
      <h3 className="guide-title">Tax Loss Harvesting Guide</h3>
      <div className="guide-grid">
        <div className="guide-item">
          <h4 className="guide-item-title">What is Tax Loss Harvesting?</h4>
          <p className="guide-item-desc">
            Tax loss harvesting is a strategy where you sell cryptocurrencies or stocks that are currently trading at a loss to offset the capital gains taxes you owe on other profitable investments. By "realizing" these losses, you lower your net taxable capital gains, saving you money on your tax bill.
          </p>
        </div>

        <div className="guide-item">
          <h4 className="guide-item-title">STCG vs. LTCG Rules</h4>
          <p className="guide-item-desc">
            Capital gains are divided based on holding duration. Short-Term Capital Gains (STCG) apply to assets held for shorter periods (typically under 12 months for stocks or cryptos in some countries), and are often taxed at ordinary rates. Long-Term Capital Gains (LTCG) apply to assets held longer and usually qualify for reduced tax rates. 
          </p>
        </div>

        <div className="guide-item">
          <h4 className="guide-item-title">How the Simulator Works</h4>
          <p className="guide-item-desc">
            Select checkboxes in the holdings table below to simulate selling that asset. Checking a row realizes its profits or losses. The "After Harvesting" card shows your updated position in real-time, calculating estimated tax savings assuming a 30% flat tax rate on net gains.
          </p>
        </div>

        <div className="guide-item">
          <h4 className="guide-item-title">Proportional Sales Feature</h4>
          <p className="guide-item-desc">
            You don't have to sell your entire holding to harvest losses. When you select a row, you can edit the "Amount to Sell" input. The calculator automatically scales the realized capital gains or losses proportionally to the selected amount, giving you precise control.
          </p>
        </div>
      </div>
    </section>
  );
};
