import React from "react";
import { Link, Outlet } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import '../src/App.css'
export default function App() {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: 20, fontFamily: "system-ui, sans-serif", maxWidth: 900, margin: "0 auto" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <nav>
          <Link to="/">Home</Link>
          {!user ? (
            <>
              <Link to="/login" style={{ marginLeft: 12 }}>Login</Link>
              <Link to="/register" style={{ marginLeft: 12 }}>Register</Link>
            </>
          ) : (
            <Link to="/" style={{ marginLeft: 12 }}>Dashboard</Link>
          )}
        </nav>

        <div>
          {user ? (
            <>
              <span style={{ marginRight: 12 }}>{user.email} ({user.deviceVerified ? "Verified" : "Unverified"})</span>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <span>Not signed in</span>
          )}
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}