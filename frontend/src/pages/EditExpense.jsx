import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function EditExpense() {
  const { id } = useParams();
  const [form, setForm] = useState({});

  const fetch = async () => {
    const token = localStorage.getItem("token");
    const res = await axios.get(`http://localhost:5000/api/v1/expenses/${id}`, {
      headers: { Authorization: token },
    });
    setForm(res.data);
  };

  useEffect(() => {
    fetch();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:5000/api/v1/expenses/${id}`,
      form,
      { headers: { Authorization: token } }
    );

    window.location.href = "/expenses";
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4" style={{ maxWidth: "500px" }}>
        <h2>Edit Expense</h2>

        <form onSubmit={submit} className="border p-4 rounded mt-3">

          <input
            className="form-control mb-3"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <input
            className="form-control mb-3"
            type="number"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <select
            className="form-control mb-3"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Bills</option>
            <option>Shopping</option>
          </select>

          <input
            className="form-control mb-3"
            type="date"
            value={form.date?.slice(0, 10)}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />

          <button className="btn btn-warning w-100">Update</button>
        </form>
      </div>
    </>
  );
}
