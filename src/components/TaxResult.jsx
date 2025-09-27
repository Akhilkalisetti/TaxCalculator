import React, { useState } from "react";

function TaxResult({ data }) {
  const [discount, setDiscount] = useState(null);
  const [payment, setPayment] = useState(null);

  // --- Discount calculation ---
  const handleDiscount = () => {
    let discountPercent = 0;

    if (data.totalTax >= 100 && data.totalTax <= 4000) {
      discountPercent = 5;
    } else if (data.totalTax >= 4001 && data.totalTax <= 5000) {
      discountPercent = 10;
    } else if (data.totalTax >= 5001 && data.totalTax <= 6000) {
      discountPercent = 12;
    } else if (data.totalTax >= 6001 && data.totalTax <= 7000) {
      discountPercent = 14;
    }

    const discountAmount = (data.totalTax * discountPercent) / 100;
    const finalBill = data.totalTax - discountAmount;

    setDiscount({ discountPercent, discountAmount, finalBill });
    setPayment(null); // reset payment result if rechecking
  };

  // --- Payment fine calculation ---
  const handlePayment = () => {
    let baseBill = discount ? discount.finalBill : data.totalTax; // use discount if applied
    let finePercent = 0;

    const paymentDate = new Date(data.paymentDate);
    const lastDate = new Date(data.lastDate);
    const diffDays = Math.floor(
      (paymentDate - lastDate) / (1000 * 60 * 60 * 24)
    ); // days difference

    if (diffDays < 30) {
      finePercent = 10;
    } else if (diffDays >= 31 && diffDays <= 60) {
      finePercent = 15;
    } else if (diffDays > 60) {
      finePercent = 25;
    }

    const fineAmount = (baseBill * finePercent) / 100;
    const finalPayment = baseBill + fineAmount - data.advanceAmount;

    setPayment({ finePercent, fineAmount, finalPayment });
  };

  return (
    <div>
      <h2>Tax Details</h2>
      <p><b>Customer ID:</b> {data.customerId}</p>
      <p><b>Base Tariff:</b> {data.baseTariff}</p>
      <p><b>House Tax (10%):</b> {data.houseTax.toFixed(2)}</p>
      <p><b>Drainage Tax (6% of Base+House):</b> {data.drainageTax.toFixed(2)}</p>
      <p><b>Maintenance Tax (5% of Base):</b> {data.maintenanceTax.toFixed(2)}</p>
      <p><b>Total Tax:</b> {data.totalTax.toFixed(2)}</p>
      <p><b>Advance Amount:</b> {data.advanceAmount}</p>
      <p><b>Date of Payment:</b> {data.paymentDate}</p>
      <p><b>Last Date of Payment:</b> {data.lastDate}</p>

      {/* Discount button */}
      <button onClick={handleDiscount}>Check Discount</button>

      {discount && (
        <div>
          <h3>Discount Details</h3>
          <p><b>Discount %:</b> {discount.discountPercent}%</p>
          <p><b>Discount Amount:</b> {discount.discountAmount.toFixed(2)}</p>
          <p><b>Bill after Discount:</b> {discount.finalBill.toFixed(2)}</p>
        </div>
      )}

      {/* Payment button */}
      <button onClick={handlePayment}>Check Payment</button>

      {payment && (
        <div>
          <h3>Payment Details</h3>
          <p><b>Fine %:</b> {payment.finePercent}%</p>
          <p><b>Fine Amount:</b> {payment.fineAmount.toFixed(2)}</p>
          <p><b>Total Bill (after fine & advance):</b> {payment.finalPayment.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
}

export default TaxResult;
