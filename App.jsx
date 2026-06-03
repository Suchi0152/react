import { useState } from "react";

/* =========================
   Header Component
   (Stateless/Presentational)
========================= */
function Header() {
  return (
    <header
      style={{
        backgroundColor: "#282c34",
        color: "white",
        padding: "15px",
        textAlign: "center",
      }}
    >
      <h1>Bug Tracker Dashboard</h1>
    </header>
  );
}

/* =========================
   BugRow Component
   (Child Component)
   Displays bug data
   Emits actions to parent
========================= */
function BugRow({ bug, onToggleStatus, onDelete }) {
  return (
    <tr>
      <td>{bug.id}</td>
      <td>{bug.title}</td>
      <td>{bug.priority}</td>
      <td>{bug.status}</td>
      <td>
        <button onClick={() => onToggleStatus(bug.id)}>
          {bug.status === "Open" ? "Close" : "Reopen"}
        </button>

        <button
          onClick={() => onDelete(bug.id)}
          style={{ marginLeft: "10px" }}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

/* =========================
   App Component
   (Container Component)
   Holds state and business logic
========================= */
function App() {
  const [bugs, setBugs] = useState([
    {
      id: 1,
      title: "Login page error",
      priority: "High",
      status: "Open",
    },
    {
      id: 2,
      title: "Navbar alignment issue",
      priority: "Medium",
      status: "Open",
    },
    {
      id: 3,
      title: "Dashboard loading bug",
      priority: "Low",
      status: "Closed",
    },
  ]);

  // Business Logic
  const toggleStatus = (id) => {
    setBugs(
      bugs.map((bug) =>
        bug.id === id
          ? {
              ...bug,
              status: bug.status === "Open" ? "Closed" : "Open",
            }
          : bug
      )
    );
  };

  const deleteBug = (id) => {
    setBugs(bugs.filter((bug) => bug.id !== id));
  };

  return (
    <div>
      <Header />

      <div style={{ padding: "20px" }}>
        <h2>Bug List</h2>

        <table
          border="1"
          cellPadding="10"
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Bug Title</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {bugs.map((bug) => (
              <BugRow
                key={bug.id}
                bug={bug}
                onToggleStatus={toggleStatus}
                onDelete={deleteBug}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;