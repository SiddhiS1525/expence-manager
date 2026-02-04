import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function Expenses() {
  const [data, setData] = useState([]);

  const fetchExpenses = async () => {
    const token = localStorage.getItem("token");
    const res = await axios.get("http://localhost:5000/api/v1/expenses", {
      headers: { Authorization: token },
    });
    setData(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2 className="mb-3">Expenses</h2>

        <a className="btn btn-primary mb-3" href="/expenses/add">
          + Add Expense
        </a>

        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Date</th>
              <th>Edit</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr>
                <td>{item.title}</td>
                <td>₹{item.amount}</td>
                <td>{item.category}</td>
                <td>{item.date?.slice(0, 10)}</td>

                <td>
                  <a
                    className="btn btn-sm btn-warning"
                    href={`/expenses/edit/${item._id}`}
                  >
                    Edit
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
