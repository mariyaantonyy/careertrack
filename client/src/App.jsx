
import "./App.css";
import StatCard from "./components/StatCard";
import { useState } from "react";

function App() {

  // State variables
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [editIndex, setEditIndex] = useState(null);

  const [applications, setApplications] = useState([]);

  // Add application function
  function addApplication() {

    if (company === "" || role === "") {
      alert("Please enter company name and job role");
      return;
    }

    const newApplication = {
      company: company,
      role: role,
      status: status
    };

    setApplications([...applications, newApplication]);

    setCompany("");
    setRole("");
    setStatus("Applied");
  }
function editApplication(index) {
  setCompany(applications[index].company);
  setRole(applications[index].role);
  setStatus(applications[index].status);

  setEditIndex(index);
}
function updateApplication() {
  const updatedApplications = [...applications];

  updatedApplications[editIndex] = {
    company: company,
    role: role,
    status: status
  };

  setApplications(updatedApplications);

  setCompany("");
  setRole("");
  setStatus("Applied");
  setEditIndex(null);
}
  // Dashboard
  return (
    <div>
      <header>
        <h1>CareerTrack</h1>
        <p>Your personal internship and job tracker</p>
      </header>

      <main>
        <h2>Dashboard</h2>

        <StatCard
          title="Total Applications"
          value={applications.length}
        />

        <StatCard title="Interviews" value="0" />
        <StatCard title="Offers" value="0" />

        <h2>Add New Application</h2>

        <div>
          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <input
            type="text"
            placeholder="Job Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Applied">Applied</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Interview">Interview</option>
            <option value="Rejected">Rejected</option>
            <option value="Offered">Offered</option>
          </select>

          <button onClick={editIndex === null ? addApplication : updateApplication}>
  {editIndex === null ? "Add Application" : "Update Application"}
</button>
        </div>

        <h2>My Applications</h2>

      
{applications.map((app, index) => (
  <div key={index}>
    <h3>{app.company}</h3>
    <p>{app.role}</p>
    <p>{app.status}</p>

    <button
      onClick={() => {
        const updatedApplications = applications.filter(
          (item, i) => i !== index
        );

        setApplications(updatedApplications);
      }}
    >
      Delete
    </button>
    <button onClick={() => editApplication(index)}>
  Edit
</button>

  </div>
))}


</main>
    </div>
  );
}

export default App;
