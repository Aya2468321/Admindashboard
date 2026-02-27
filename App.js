import { Bar } from "react-chartjs-2";
import "./App.css";
import React, { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

function App() {
  const [students] = useState(3);
  const [jobs] = useState(35);
  const [applications] = useState(142);
  const [employers] = useState(12);

  const Users = [
    { id: 1, name: "John Doe" },
    { id: 2, name: " Jane Smith " },
    { id: 3, name: "Bob Wilson" },
  ];
  const jobList = [
    { id: 1, title: "Teaching Assistant-Data Structures" },
    { id: 2, title: "Research Assistant-Machine Learning " },
    { id: 3, title: "Tutor-Calculus" },
    { id: 4, title: "Lab Assistant-Linear Algebra" },
  ];

  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Applications",
        data: [0, 25, 50, 75, 100],
        backgroundColor: "Navy",
      },
    ],
  };
  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Admin Panel</h2>
        <ul>
          <li className="active">Dashboard</li>
          <li>Manage Users</li>
          <li>Manage Jobs</li>
          <li>Reports</li>
        </ul>
      </div>
      {/* Main Content */}
      <div className="main">
        <h1>Admin Dashboard</h1>

        {/* Cards */}
        <div className="cards">
          <div className="card">
            <h3>Total Students</h3>
            <h2>{students}</h2>
          </div>
          <div className="card">
            <h3>Total Jobs</h3>
            <h2>{jobs}</h2>
          </div>

          <div className="card">
            <h3>Total Applications</h3>
            <h2>{applications}</h2>
          </div>

          <div className="card">
            <h3>Active Employers</h3>
            <h2>{employers}</h2>
          </div>
        </div>
        {/*Graph*/}
        <div className="chart-container">
          <h2>Applications Overview</h2>
        </div>

        {/* Jobs List */}
        <div className="jobs-section">
          <h2>Available Jobs</h2>
          <ul>
            {jobList.map((job) => (
              <li key={job.id}>{job.title}</li>
            ))}
          </ul>
        </div>

        {/* Button */}
        <div className="button-section">
          <button onClick={() => alert("Welcome Admin!")}>Click Me</button>
        </div>
      </div>
    </div>
  );
}
export default App;
