import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import OtpVerificationModal from "../components/OtpVerificationModal";
import { registerUser } from "../api";

const STORAGE_KEY = "ohunter.registration-verification";

function readStoredVerification() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        email: "",
        phone: "",
        emailVerified: false,
      };
    }

    const parsed = JSON.parse(raw);
    return {
      email: parsed.email || "",
      phone: parsed.phone || "",
      emailVerified: Boolean(parsed.emailVerified),
    };
  } catch {
    return {
      email: "",
      phone: "",
      emailVerified: false,
    };
  }
}

export default function RegisterPage() {
  const navigate = useNavigate();
  const stored = readStoredVerification();
  const [verification, setVerification] = useState(() => ({
    email: stored.email,
    phone: stored.phone,
    emailVerified: stored.emailVerified,
  }));
  const [activeChannel, setActiveChannel] = useState(null);
  const [formError, setFormError] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    email: stored.email,
    password: "",
    phone: stored.phone,
    city: "",
    skills: "",
    experienceYears: "0",
    role: "STUDENT_FRESHER",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        email: form.email,
        phone: form.phone,
        emailVerified: verification.emailVerified,
      }),
    );
  }, [form.email, form.phone, verification.emailVerified]);

  const canRegister = verification.emailVerified && form.phone.trim().length > 0;

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setFormError("");

    if (field === "email") {
      setVerification((current) => ({ ...current, emailVerified: false }));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!canRegister) {
      setMessageType("error");
      setFormError("Please verify your email and enter a valid phone number to proceed");
      return;
    }

    setLoading(true);
    setMessage("");
    setFormError("");

    try {
      const payload = {
        ...form,
        experienceYears: form.experienceYears === "" ? null : Number(form.experienceYears),
        emailVerified: verification.emailVerified,
      };

      await registerUser(payload);
      setMessageType("success");
      setMessage("Account created successfully. Redirecting to login...");
      window.setTimeout(() => navigate("/login", { replace: true }), 900);
    } catch (err) {
      setMessageType("error");
      setMessage(err?.message || err?.error || "Unable to register.");
    } finally {
      setLoading(false);
    }
  }

  function handleRoleChange(event) {
    const nextRole = event.target.value;
    setForm((current) => ({
      ...current,
      role: nextRole,
      experienceYears: nextRole === "STUDENT_FRESHER" ? "0" : current.experienceYears,
    }));
  }

  function handleVerified(channel) {
    setVerification((current) => ({
      ...current,
      emailVerified: channel === "EMAIL" ? true : current.emailVerified,
    }));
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

      <section className="auth-card card auth-centered-card register-card-panel">
        <span className="auth-logo">OHunter</span>
        <h1>Create account</h1>
        <p>Join as a student jobseeker or employer. Verify your email before registering and keep a valid phone number on file.</p>

        <form className="stack" onSubmit={handleSubmit} style={{ marginTop: 24 }}>
          <input
            className="input-field"
            type="text"
            placeholder="Full name"
            value={form.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            required
          />
          <input
            className="input-field"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(event) => updateField("password", event.target.value)}
            required
          />
          <p className="helper" style={{ marginTop: 6 }}>
            Use a mix of uppercase, lowercase, numbers and symbols; minimum 6 characters.
          </p>
          <div className="verify-field">
            <div className="verify-field-head">
              <label htmlFor="register-email">Email address</label>
              <span className={`verify-badge ${verification.emailVerified ? "verified" : "pending"}`}>
                <span aria-hidden="true">{verification.emailVerified ? "✅" : "⚠"}</span>
                <strong>{verification.emailVerified ? "Verified" : "Not verified"}</strong>
              </span>
            </div>
            <div className="verify-input-row">
              <input
                id="register-email"
                className="input-field"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                required
              />
              <button
                className="btn-outline verify-button"
                type="button"
                onClick={() => setActiveChannel("EMAIL")}
                disabled={!form.email}
              >
                Verify
              </button>
            </div>
          </div>

          <div className="verify-field">
            <div className="verify-field-head">
              <label htmlFor="register-phone">Phone number</label>
            </div>
            <div className="verify-input-row">
              <input
                id="register-phone"
                className="input-field"
                type="tel"
                placeholder="Phone number"
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                required
                pattern="[0-9]{10}"
                title="Phone number must be exactly 10 digits"
              />
            </div>
            <p className="helper" style={{ marginTop: 6 }}>
              Phone number must be exactly 10 digits.
            </p>
          </div>

          <input
            className="input-field"
            type="text"
            placeholder="City"
            value={form.city}
            onChange={(event) => updateField("city", event.target.value)}
          />
          <input
            className="input-field"
            type="text"
            placeholder="Skills, comma separated"
            value={form.skills}
            onChange={(event) => updateField("skills", event.target.value)}
          />
          <input
            className="input-field"
            type="number"
            min={form.role === "STUDENT_FRESHER" ? 0 : 1}
            placeholder={
              form.role === "STUDENT_FRESHER"
              ? "Freshers must have 0 years"
              : "Experience years"
            }
            value={form.experienceYears}
            disabled={form.role === "STUDENT_FRESHER"}
            onChange={(event) =>
            updateField("experienceYears", Number(event.target.value))
            }
          />
          <select className="input-field" value={form.role} onChange={handleRoleChange}>
            <option value="STUDENT_FRESHER">Student Fresher(Job seeker)</option>
            <option value="STUDENT_EXPERIENCED">Experienced(Job seeker)</option>
            <option value="EMPLOYER">Job Poster(Employer)</option>
          </select>
          {formError ? <p className="form-message error">{formError}</p> : null}
          <button className="btn-primary auth-button" disabled={loading || !canRegister} type="submit">
            {loading ? <LoadingSpinner label="Creating account" /> : null}
            {loading ? "Creating..." : "Continue / Proceed"}
          </button>
          <p className="verify-hint auth-bottom-copy">
            {canRegister
              ? "Email is verified and your phone number is ready. You can continue now."
              : "Complete email verification and enter a valid phone number before proceeding."}
          </p>
          {message ? <p className={`form-message ${messageType}`}>{message}</p> : null}
        </form>

        <div className="auth-footer-links">
          <p className="auth-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>

      {activeChannel ? (
        <OtpVerificationModal
          channel={activeChannel}
          value={form.email}
          onClose={() => setActiveChannel(null)}
          onVerified={(channel) => {
            handleVerified(channel);
            setActiveChannel(null);
          }}
        />
      ) : null}
    </main>
  );
}
