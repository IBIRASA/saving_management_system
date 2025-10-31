import React, { useEffect, useState } from "react";
import api from "../api/apiClient";
import { useAuth } from "../contexts/AuthContext";

type Tx = { id: string; type: "deposit" | "withdraw"; amount: number; createdAt: string };

export default function Dashboard() {
  const { user } = useAuth();
  const [balance, setBalance] = useState<number | null>(null);
  const [txs, setTxs] = useState<Tx[]>([]);
  const [amount, setAmount] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function load() {
    try {
      const b = await api.get("/savings/balance");
      setBalance(b.data.balance);
      const t = await api.get("/savings/transactions");
      setTxs(t.data.transactions || []);
    } catch (e: any) {
      setErr(e?.response?.data?.message || "Failed to load account");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function doAction(type: "deposit" | "withdraw") {
    setErr(null);
    const v = Number(amount);
    if (!v || v <= 0) return setErr("Enter a positive amount");
    setLoading(true);
    try {
      await api.post(`/savings/${type}`, { amount: v });
      await load();
      setAmount("");
    } catch (e: any) {
      setErr(e?.response?.data?.message || `${type} failed`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-container">
      <div style={{ display: "grid", gap: 20, gridTemplateColumns: "1fr", alignItems: "start" }}>
        <div className="card sidebar-card">
          <div className="card-title">Account Summary</div>
          <div className="balance" style={{ marginBottom: 12 }}>
            <div>
              <div className="small">Available balance</div>
              <div className="amount">{balance === null ? "Loading..." : `USD ${balance.toFixed(2)}`}</div>
            </div>
            <div className="small">User ID: <span className="hint">{user?.id}</span></div>
          </div>

          <div className="form-grid">
            <div className="col full">
              <label>Amount</label>
              <input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                step="0.01"
              />
            </div>

            <div className="form-actions full">
              <button className="btn full" onClick={() => doAction("deposit")} disabled={loading}>
                {loading ? "Processing..." : "Deposit"}
              </button>
              <button className="btn secondary full" onClick={() => doAction("withdraw")} disabled={loading}>
                Withdraw
              </button>
            </div>
          </div>

          <div style={{ marginTop: 12 }} className="small">
            Device verified:{" "}
            <span className="badge" style={{ marginLeft: 8 }}>
              {String(user?.deviceVerified)}
            </span>
          </div>
          {err && <p style={{ color: "var(--danger)", marginTop: 12 }}>{err}</p>}
        </div>

        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div className="card-title">Transactions</div>
            <div>
              <button className="btn secondary" onClick={load} disabled={loading}>
                Refresh
              </button>
            </div>
          </div>

          <div className="transactions transactions-list">
            {txs.length === 0 && <div className="small">No transactions yet</div>}
            {txs.map((t) => (
              <div key={t.id} className={`tx clickable ${t.type === "deposit" ? "deposit" : "withdraw"}`}>
                <div>
                  <div style={{ fontWeight: 700 }}>{t.type === "deposit" ? "Deposit" : "Withdraw"}</div>
                  <div className="meta">{new Date(t.createdAt).toLocaleString()}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 800 }}>{t.amount.toFixed(2)}</div>
                  <div className="meta">{t.type === "deposit" ? <span style={{ color: "var(--success)" }}>+ </span> : <span style={{ color: "var(--danger)" }}>- </span>}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}