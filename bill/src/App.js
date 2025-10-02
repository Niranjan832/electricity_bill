import React, { useState } from "react";
import "./App.css";

function App() {
  // State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [connectionNo, setConnectionNo] = useState("");
  const [units, setUnits] = useState("");
  const [bill, setBill] = useState(null);

  // Tariff calculation
  const calculateBill = (units) => {
    let total = 0;
    if (units <= 100) {
      total = units * 5;
    } else if (units <= 200) {
      total = 100 * 5 + (units - 100) * 7;
    } else {
      total = 100 * 5 + 100 * 7 + (units - 200) * 10;
    }
    return total;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const totalBill = calculateBill(Number(units));
    setBill(totalBill);
  };

  return (
    <div className="container">
      <h1>⚡ Electricity Bill Calculator</h1>

      {/* Form 1: Customer Details */}
      <form onSubmit={handleSubmit} className="form">
        <h2>Customer Details</h2>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="input"
        />
        <input
          type="tel"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="input"
        />
        <input
          type="text"
          placeholder="Enter connection number"
          value={connectionNo}
          onChange={(e) => setConnectionNo(e.target.value)}
          required
          className="input"
        />
        <input
          type="number"
          placeholder="Enter units consumed"
          value={units}
          onChange={(e) => setUnits(e.target.value)}
          required
          className="input"
        />

        <button type="submit" className="btn">Calculate Bill</button>
      </form>

      {/* Form 2: Bill Summary */}
      {bill !== null && (
        <div className="bill">
          <h2>🧾 Bill Summary</h2>
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Phone:</strong> {phone}</p>
          <p><strong>Connection No:</strong> {connectionNo}</p>
          <p><strong>Units Consumed:</strong> {units}</p>
          <h3>Total Bill: ₹{bill}</h3>

          <form className="checkout">
            <label>
              <input type="checkbox" required /> I confirm the payment details
            </label>
            <button className="btn" type="submit">Checkout</button>
          </form>
          <p className="thankyou">🙏 Thank you {name}, please pay your bill on time!</p>
        </div>
      )}
    </div>
  );
}

export default App;
