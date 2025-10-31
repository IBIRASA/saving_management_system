import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await register(email.trim(), password);
      nav("/");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-container" style={{ display: "flex", justifyContent: "center" }}>
      <div className="card wide">
        <div className="card-title">Create an account</div>
        <form onSubmit={submit} className="form-grid">
          <div className="col full">
            <label>Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@example.com" required />
          </div>

          <div className="col">
            <label>Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Min 8 characters" required />
          </div>

          <div className="col">
            <label>Confirm</label>
            <input value={confirm} onChange={(e) => setConfirm(e.target.value)} type="password" placeholder="Repeat password" required />
          </div>

          <div className="form-actions full">
            <button className="btn full" type="submit" disabled={loading}>{loading ? "Registering..." : "Create account"}</button>
          </div>
          {error && <p style={{ color: "var(--danger)" }}>{error}</p>}
        </form>

        <div className="help-note small" style={{ marginTop: 8 }}>
          After registering an admin must verify your device before you can use the account.
        </div>
      </div>
    </div>
  );
}