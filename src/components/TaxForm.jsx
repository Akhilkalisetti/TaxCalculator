import React, { useState } from "react";

function TaxForm({ onCalculate }) {
  const [customerId, setCustomerId] = useState("");
  const [baseTariff, setBaseTariff] = useState("");
  const [advanceAmount, setAdvanceAmount] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [lastDate, setLastDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const base = parseFloat(baseTariff);
    if (isNaN(base)) {
      alert("Please enter a valid Base Tariff");
      return;
    }

    const houseTax = base * 0.1; // 10% of base
    const drainageTax = (base + houseTax) * 0.06; // 6% of (base + house)
    const maintenanceTax = base * 0.05; // 5% of base
    const totalTax = base + houseTax + drainageTax + maintenanceTax;

    const payment = new Date(paymentDate);
    const last = new Date(lastDate);

    if (last <= payment) {
      alert("Last date of payment should be greater than Date of payment!");
      return;
    }

    onCalculate({
      customerId,
      baseTariff: base,
      houseTax,
      drainageTax,
      maintenanceTax,
      totalTax,
      advanceAmount: parseFloat(advanceAmount) || 0,
      paymentDate,
      lastDate,
    });
  };

  return (
    <form onSubmit={handleSubmit} >
      <div>
        <label>Customer ID: </label>
        <input
          type="text"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Base Tariff: </label>
        <input
          type="number"
          value={baseTariff}
          onChange={(e) => setBaseTariff(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Advance Amount: </label>
        <input
          type="number"
          value={advanceAmount}
          onChange={(e) => setAdvanceAmount(e.target.value)}
        />
      </div>

      <div>
        <label>Date of Payment: </label>
        <input
          type="date"
          value={paymentDate}
          onChange={(e) => setPaymentDate(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Last Date of Payment: </label>
        <input
          type="date"
          value={lastDate}
          onChange={(e) => setLastDate(e.target.value)}
          required
        />
      </div>

      <button type="submit">Calculate Tax</button>
    </form>
  );
}

export default TaxForm;
