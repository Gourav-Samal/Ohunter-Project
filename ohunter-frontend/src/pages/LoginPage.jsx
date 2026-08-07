import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import { loginUser } from "../api";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await loginUser(form);

      login(data);

      if (data.role === "ADMIN") {
        navigate("/admin", { replace: true });
      } else if (data.role === "EMPLOYER") {
        navigate("/employer/dashboard", { replace: true });
      } else {
        navigate("/jobs", { replace: true });
      }

    } catch (err) {
      setError(err?.message || err?.error || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-screen auth-screen-authbg">
      <div className="auth-background-visual" aria-hidden="true">
        <div className="auth-background-orbit">
          <span className="login-orbit login-orbit-one" />
          <span className="login-orbit login-orbit-two" />
          <span className="login-orbit login-orbit-three" />
          <span className="login-node login-node-one" />
          <span className="login-node login-node-two" />
          <span className="login-node login-node-three" />
          <span className="login-node login-node-four" />
          <span className="login-node login-node-five" />
          <span className="login-node login-node-six" />
          <div className="auth-background-brand">
            <span className="login-showcase-brand-accent">O</span>hunter
          </div>
        </div>
        <p className="auth-background-tagline">Connect Your Universe.</p>
      </div>

      <section className="auth-card card auth-centered-card login-card-panel">
        <span className="auth-logo">OHunter</span>
        <h1>Sign in</h1>
        <p>Continue to your workspace.</p>

        <form className="stack login-form-stack" onSubmit={handleSubmit}>
          <input
            className="input-field"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            required
          />
          <div className="password-field-shell">
            <input
              className="input-field password-field-input"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              required
            />
            <button
              className="password-visibility-toggle"
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <button className="btn-primary auth-button" disabled={loading} type="submit">
            {loading ? <LoadingSpinner label="Signing in" /> : null}
            {loading ? "Signing in..." : "Login"}
          </button>
          {error ? <p className="form-message error">{error}</p> : null}
        </form>

        <div className="auth-footer-links login-footer-links">
          <p className="auth-footer">
            New here? <Link to="/register">Create an account</Link>
          </p>
          <p className="auth-inline-link">
            <Link to="/forgot-password">Forgot Password?</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
