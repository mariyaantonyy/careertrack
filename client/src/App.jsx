
import "./App.css";
import StatCard from "./components/StatCard";

function App() {
  return (
    <div>
      <header>
        <h1>CareerTrack</h1>
        <p>Your personal internship and job tracker</p>
      </header>

      <main>
        <h2>Dashboard</h2>

        <StatCard title="Total Applications" value="0" />
        <StatCard title="Interviews" value="0" />
        <StatCard title="Offers" value="0" />

        <h2>Recent Applications</h2>
        <p>No applications yet. Start tracking your applications!</p>
      </main>
    </div>
  );
}

export default App;
