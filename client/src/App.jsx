
import "./App.css";
import StatCard from "./components/StatCard";

import API from "./services/api";
import { useState, useEffect } from "react";

function App() {

  // State variables
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [editIndex, setEditIndex] = useState(null);

  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
const [filterStatus, setFilterStatus] = useState("All");
const fetchApplications = async () => {
    try {
        const response = await API.get("/api/applications");

        console.log("Applications received:", response.data);

        setApplications(response.data);

    } catch (error) {
        console.log("Error fetching applications:", error);
    }
};
useEffect(() => {
    fetchApplications();
}, []);

  // Add application function
 async function addApplication() {

    if (company === "" || role === "") {
        alert("Please enter company name and job role");
        return;
    }

    const newApplication = {
        company: company,
        role: role,
        status: status
    };

    try {
        const response = await API.post(
            "/api/applications",
            newApplication
        );

        setApplications([...applications, response.data]);

        setCompany("");
        setRole("");
        setStatus("Applied");

        alert("Application added successfully!");

    } catch (error) {
        console.log("Error adding application:", error);
        alert("Failed to add application");
    }
}
  
function editApplication(index) {
  setCompany(applications[index].company);
  setRole(applications[index].role);
  setStatus(applications[index].status);

  setEditIndex(index);
}
async function updateApplication() {
    const updatedApplication = {
        company: company,
        role: role,
        status: status
    };

    try {
        const id = applications[editIndex].id;

        const response = await API.put(
            `/api/applications/${id}`,
            updatedApplication
        );

        const updatedApplications = [...applications];

        updatedApplications[editIndex] = response.data;

        setApplications(updatedApplications);

        setCompany("");
        setRole("");
        setStatus("Applied");
        setEditIndex(null);

        alert("Application updated successfully!");

    } catch (error) {
        console.log("Error updating application:", error);
        alert("Failed to update application");
    }
}
// Delete application function
async function deleteApplication(index) {
    const id = applications[index].id;

    if (!window.confirm("Are you sure you want to delete this application?")) {
        return;
    }

    try {
        await API.delete(`/api/applications/${id}`);

        const updatedApplications = applications.filter(
            app => app.id !== id
        );

        setApplications(updatedApplications);

        alert("Application deleted successfully!");

    } catch (error) {
        console.log("Error deleting application:", error);
        alert("Failed to delete application");
    }
}
const filteredApplications = applications.filter((app) => {
    const matchesSearch = app.company
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
        filterStatus === "All" || app.status === filterStatus;

    return matchesSearch && matchesStatus;
});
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
<div className="search-filter">
    <input
        type="text"
        placeholder="Search by company name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
    />

    <select
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
    >
        <option value="All">All Status</option>
        <option value="Applied">Applied</option>
        <option value="Shortlisted">Shortlisted</option>
        <option value="Interview">Interview</option>
        <option value="Rejected">Rejected</option>
        <option value="Offered">Offered</option>
    </select>
</div>

<StatCard
  title="Interviews"
  value={applications.filter(
    (app) => app.status === "Interview"
  ).length}
/>

<StatCard
  title="Offers"
  value={applications.filter(
    (app) => app.status === "Offered"
  ).length}
/>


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

      

{filteredApplications.map((app, index) => (
  <div className="application-card" key={index}>

    <div>
      <h3>{app.company}</h3>
      <p>{app.role}</p>

      <span className={`status ${app.status.toLowerCase()}`}>
        {app.status}
      </span>
    </div>

    <div className="card-buttons">
      <button onClick={() => editApplication(index)}>
        Edit
      </button>

      <button onClick={() => {
        const updatedApplications = applications.filter(
          (item, i) => i !== index
        );
        setApplications(updatedApplications);
      }}>
        Delete
      </button>
      
    </div>

  </div>
))}


</main>
    </div>
  );
}

export default App;
