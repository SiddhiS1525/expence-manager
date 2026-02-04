import Navbar from "../components/Navbar";

export default function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>Dashboard</h2>

        <div className="row mt-4">
          <div className="col-md-4">
            <div className="card p-3">
              <h5>Total Expenses</h5>
              <p>₹4500</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3">
              <h5>This Month</h5>
              <p>₹1200</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
