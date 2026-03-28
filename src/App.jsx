import { useState } from "react";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const addExpense = () => {
    if (name.trim() === "" || amount === "") return;
    setExpenses([...expenses, { name, amount: parseFloat(amount) }]);
    setName("");
    setAmount("");
  };

  const deleteExpense = (index) => {
    setExpenses(expenses.filter((_, i) => i !== index));
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div>
      <h1>Expense Tracker</h1>
      <h2>Total: ${total.toFixed(2)}</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Expense name..."
      />
      <input
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Amount..."
        type="number"
      />
      <button onClick={addExpense}>Add</button>

      <ul>
        {expenses.map((expense, index) => (
          <li key={index}>
            <span>{expense.name}</span>
            <span>${expense.amount.toFixed(2)}</span>
            <button onClick={() => deleteExpense(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;