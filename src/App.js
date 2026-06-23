import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedData = localStorage.getItem("transactions");
    return savedData ? JSON.parse(savedData) : [];
  });

  const [formData, setFormData] = useState({
    amount: "",
    category: "Food",
    type: "Expense",
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addTransaction = (e) => {
    e.preventDefault();

    if (!formData.amount) return;

    const newTransaction = {
      id: Date.now(),
      amount: Number(formData.amount),
      category: formData.category,
      type: formData.type,
      date: new Date().toLocaleDateString(),
    };

    setTransactions([newTransaction, ...transactions]);

    setFormData({
      amount: "",
      category: "Food",
      type: "Expense",
    });
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const totalIncome = transactions
    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const categorySummary = {};

  transactions
    .filter((t) => t.type === "Expense")
    .forEach((t) => {
      categorySummary[t.category] =
        (categorySummary[t.category] || 0) + t.amount;
    });

  return (
    <div className="container">
      <h1>💰 Daily Expense Analytics Dashboard</h1>

      <div className="summary">
        <div className="card income">
          <h3>Total Income</h3>
          <p>₹{totalIncome}</p>
        </div>

        <div className="card expense">
          <h3>Total Expense</h3>
          <p>₹{totalExpense}</p>
        </div>

        <div className="card balance">
          <h3>Balance</h3>
          <p>₹{balance}</p>
        </div>
      </div>

      <form className="form" onSubmit={addTransaction}>
        <input
          type="number"
          name="amount"
          placeholder="Enter Amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />

        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
        >
          <option>Income</option>
          <option>Expense</option>
        </select>

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option>Food</option>
          <option>Transport</option>
          <option>Shopping</option>
          <option>Bills</option>
          <option>Health</option>
          <option>Education</option>
          <option>Entertainment</option>
          <option>Others</option>
        </select>

        <button type="submit">Add Transaction</button>
      </form>

      <div className="analytics">
        <h2>Category Summary</h2>

        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Total Expense</th>
            </tr>
          </thead>

          <tbody>
            {Object.keys(categorySummary).length > 0 ? (
              Object.entries(categorySummary).map(([category, amount]) => (
                <tr key={category}>
                  <td>{category}</td>
                  <td>₹{amount}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="2">No Expense Data</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="transactions">
        <h2>Recent Transactions</h2>

        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {transactions.length > 0 ? (
              transactions.map((t) => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td>{t.type}</td>
                  <td>{t.category}</td>
                  <td>₹{t.amount}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteTransaction(t.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No Transactions Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;