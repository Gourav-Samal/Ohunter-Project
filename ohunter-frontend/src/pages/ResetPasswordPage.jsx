import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import { resetPassword } from "../api";

export default function ResetPasswordPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const token = params.get("token");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      setMessageType("error");
      setMessage("Reset link is missing or invalid.");
    }
  }, [token]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!token) {
      setMessageType("error");
      setMessage("Reset link is missing or invalid.");
      return;
    }

    if (password !== confirmPassword) {
      setMessageType("error");
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      await resetPassword(token, password);
      setMessageType("success");
      setMessage("Password changed successfully. Redirecting to login...");

      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 2000);
    } catch (err) {
      setMessageType("error");
      setMessage(err?.message || err?.error || "Unable to reset password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-screen">
      <section className="auth-card card">
        <span className="auth-logo">OHunter</span>
        <h1>Reset Password</h1>
        <p>Choose a new password for your account.</p>

        <form onSubmit={handleSubmit} className="stack" style={{ marginTop: 24 }}>
          <input
            className="input-field"
            type="password"
            placeholder="New password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <input
            className="input-field"
            type="password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            required
          />

          <button className="btn-primary auth-button" disabled={loading || !token} type="submit">
            {loading ? <LoadingSpinner label="Resetting password" /> : null}
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>

        {message ? <p className={`form-message ${messageType}`}>{message}</p> : null}

        <p className="auth-footer">
          Back to <Link to="/login">Sign in</Link>
        </p>
      </section>
    </main>
  );
}
