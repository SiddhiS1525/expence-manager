import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function Profile() {
  const [data, setData] = useState({});

  const fetchUser = async () => {
    const token = localStorage.getItem("token");
    const res = await axios.get("http://localhost:5000/api/v1/user/me", {
      headers: { Authorization: token },
    });
    setData(res.data);
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-4" style={{ maxWidth: "500px" }}>
        <h2>Profile</h2>

        <div className="border p-4 mt-3 rounded">
          <p><strong>Name:</strong> {data.name}</p>
          <p><strong>Email:</strong> {data.email}</p>
        </div>
      </div>
    </>
  );
}
