import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function AddExpense() {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/v1/expenses",
      form,
      { headers: { Authorization: token } }
    );

    window.location.href = "/expenses";
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4" style={{ maxWidth: "500px" }}>
        <h2>Add Expense</h2>

        <form onSubmit={submit} className="border p-4 rounded mt-3">

          <input
            className="form-control mb-3"
            placeholder="Title"
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <input
            className="form-control mb-3"
            type="number"
            placeholder="Amount"
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <select
            className="form-control mb-3"
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option>Select Category</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Bills</option>
            <option>Shopping</option>
          </select>

          <input
            className="form-control mb-3"
            type="date"
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />

          <button className="btn btn-success w-100">Add</button>
        </form>
      </div>
    </>
  );
}
