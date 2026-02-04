import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/api/v1/auth/login", form);
    localStorage.setItem("token", res.data.token);
    window.location.href = "/dashboard";
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">

      <div className="shadow p-4 rounded" style={{ width: "380px", background: "white" }}>
        <h3 className="text-center mb-4 fw-bold">Welcome Back 👋</h3>

        <form onSubmit={submit}>
          <label className="form-label">Email</label>
          <input
            className="form-control mb-3"
            type="email"
            placeholder="Enter your email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <label className="form-label">Password</label>
          <input
            className="form-control mb-3"
            type="password"
            placeholder="Enter your password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button className="btn btn-primary w-100 py-2">Login</button>

          <p className="text-center mt-3">
            New user? <a href="/signup">Create an account</a>
          </p>
        </form>
      </div>

    </div>
  );
}
