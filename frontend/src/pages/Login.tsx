import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }
    setLoading(true);
    try {
      await login(email.trim(), password);
      nav("/");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-container" style={{ display: "flex", justifyContent: "center" }}>
      <div className="card wide">
        <div className="card-title">Sign in to your account</div>
        <form onSubmit={submit} className="form-grid">
          <div className="col full">
            <label>Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@example.com" required />
          </div>
          <div className="col full">
            <label>Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="••••••••" required />
          </div>

          <div className="form-actions full">
            <button className="btn full" type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button>
          </div>
          {error && <p style={{ color: "var(--danger)" }}>{error}</p>}
        </form>
        <div className="help-note small" style={{ marginTop: 8 }}>
          Don't have an account? Register to create one. Your device will require admin verification.
        </div>
      </div>
    </div>
  );
}