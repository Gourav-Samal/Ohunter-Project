import { useState } from "react";
import { Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import { forgotPassword } from "../api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await forgotPassword(email);
      setMessageType("success");
      setMessage(response?.message || "Password reset email sent.");
    } catch (err) {
      setMessageType("error");
      setMessage(err?.message || err?.error || "Unable to send reset link.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-screen">
      <section className="auth-card card">
        <span className="auth-logo">OHunter</span>
        <h1>Forgot Password</h1>
        <p>Enter your email address and we will send you a reset link.</p>

        <form onSubmit={handleSubmit} className="stack" style={{ marginTop: 24 }}>
          <input
            className="input-field"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <button className="btn-primary auth-button" disabled={loading} type="submit">
            {loading ? <LoadingSpinner label="Sending reset link" /> : null}
            {loading ? "Sending..." : "Send Reset Link"}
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
