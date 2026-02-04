import { useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function CreateExpense() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    paymentType: "",
    date: "",
    notes: "",
  });

  const submit = async () => {
    await api.post("/expenses", form);
    navigate("/expenses");
  };

  return (
    <>
      <Navbar />
      <div className="max-w-lg mx-auto p-6">
        <h1 className="text-2xl font-bold">Add Expense</h1>

        {Object.keys(form).map((key) => (
          <input
            key={key}
            className="border p-2 w-full my-2"
            placeholder={key}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          />
        ))}

        <button
          onClick={submit}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        >
          Save
        </button>
      </div>
    </>
  );
}
