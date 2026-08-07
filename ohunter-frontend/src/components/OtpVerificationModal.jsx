import { useEffect, useMemo, useRef, useState } from "react";
import { sendOtpVerification, verifyOtpVerification } from "../api";

const OTP_LENGTH = 6;
const DEFAULT_RESEND_SECONDS = 60;
// Demo OTP Configuration
const DEMO_MODE = true;
const DEMO_OTP = "123456";

function makeOtpArray() {
  return Array.from({ length: OTP_LENGTH }, () => "");
}

function channelLabel(channel) {
  return channel === "EMAIL" ? "Email" : "Phone Number";
}

function maskEmail(value) {
  const trimmed = value.trim();
  const atIndex = trimmed.indexOf("@");

  if (atIndex <= 1) {
    return `***${atIndex >= 0 ? trimmed.slice(atIndex) : ""}`;
  }

  return `${trimmed[0]}***${trimmed.slice(atIndex)}`;
}

function maskPhone(value) {
  const digits = value.replace(/\D/g, "");
  if (digits.length <= 4) return "****";

  return `****${digits.slice(-4)}`;
}

function getMaskedValue(channel, value) {
  if (channel === "EMAIL") return maskEmail(value);
  return maskPhone(value);
}

export default function OtpVerificationModal({ channel, value, onClose, onVerified }) {
  const [otpDigits, setOtpDigits] = useState(makeOtpArray());
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [shake, setShake] = useState(false);
  const inputRefs = useRef([]);

  const maskedValue = useMemo(() => getMaskedValue(channel, value), [channel, value]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (countdown <= 0) return undefined;

    const timer = window.setInterval(() => {
      setCountdown((current) => (current <= 1 ? 0 : current - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [countdown]);

  useEffect(() => {
    setOtpDigits(makeOtpArray());
    setError("");
    setNotice("");
    setCountdown(0);
  }, [channel, value]);

  function focusIndex(index) {
    inputRefs.current[index]?.focus();
  }

  function triggerShake() {
    setShake(true);
    window.setTimeout(() => setShake(false), 420);
  }

  async function handleSendOtp() {
    setSending(true);
    setError("");
    setNotice("");

    try {
      const response = await sendOtpVerification({ channel, value });
      setCountdown(response?.resendAfterSeconds || DEFAULT_RESEND_SECONDS);
      // This file to change the notice to show the demo OTP for testing purposes. In production, you would not show the OTP.
      setNotice(`Demo OTP: ${DEMO_OTP}`);
    //  setNotice(response?.message || `OTP sent to ${maskedValue}.`);
      setOtpDigits(makeOtpArray());
      window.setTimeout(() => focusIndex(0), 0);
    } catch (requestError) {
      setError(requestError?.message || requestError?.error || "Unable to send OTP.");
      triggerShake();
    } finally {
      setSending(false);
    }
  }

  function updateOtp(nextDigits) {
    setOtpDigits(nextDigits);
    setError("");
  }

  function handleDigitChange(index, rawValue) {
    const digit = rawValue.replace(/\D/g, "").slice(-1);
    const nextDigits = [...otpDigits];
    nextDigits[index] = digit;
    updateOtp(nextDigits);

    if (digit && index < OTP_LENGTH - 1) {
      focusIndex(index + 1);
    }
  }

  function handleKeyDown(index, event) {
    if (event.key === "Backspace" && !otpDigits[index] && index > 0) {
      const nextDigits = [...otpDigits];
      nextDigits[index - 1] = "";
      updateOtp(nextDigits);
      focusIndex(index - 1);
    }
  }

  function handlePaste(event) {
    event.preventDefault();
    const pastedDigits = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!pastedDigits) return;

    const nextDigits = makeOtpArray();
    pastedDigits.split("").forEach((digit, index) => {
      nextDigits[index] = digit;
    });
    updateOtp(nextDigits);
    focusIndex(Math.min(pastedDigits.length, OTP_LENGTH - 1));
  }

  async function handleVerifyOtp() {
    const otp = otpDigits.join("");
    if (otp.length !== OTP_LENGTH) {
      setError("Please enter the full 6-digit OTP.");
      triggerShake();
      return;
    }

    setVerifying(true);
    setError("");
  // after this line, we will check if we are in demo mode or production mode and handle the OTP verification accordingly.
    try {
        if (DEMO_MODE) {

        if (otp !== DEMO_OTP) {
          throw new Error("Invalid Demo OTP");
        }

        setNotice("OTP Verified Successfully ✅");

        onVerified(channel, maskedValue);

        onClose();

        return;
      }
       // Production Mode
      const response = await verifyOtpVerification({ channel, value, otp });
      onVerified(channel, response?.maskedValue || maskedValue);
      onClose();
    } catch (requestError) {
      setError(requestError?.message || requestError?.error || "Invalid OTP. Please try again.");
      triggerShake();
    } finally {
      setVerifying(false);
    }
  }

  return (
    <div className="otp-backdrop" role="presentation" onClick={onClose}>
      <section
        className="otp-modal card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="otp-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="otp-modal-header">
          <div>
            <span className="badge chip chip-soft">Secure verification</span>
            <h2 id="otp-title">Verify your {channelLabel(channel)}</h2>
            <p>We will send a one-time password to {maskedValue}.</p>
          </div>
          <button className="otp-close" type="button" onClick={onClose} aria-label="Close verification modal">
            ×
          </button>
        </div>

        <div className="otp-summary">
          <span>{channelLabel(channel)}</span>
          <strong>{maskedValue}</strong>
        </div>

        <div className="otp-actions-row">
          <button className="btn-primary" type="button" onClick={handleSendOtp} disabled={sending}>
            {sending ? "Sending..." : "Send OTP"}
          </button>
          <span className="otp-countdown">
            {countdown > 0 ? `Resend in ${countdown}s` : "You can resend the OTP now."}
          </span>
        </div>

        {notice ? <p className="form-message success otp-notice">{notice}</p> : null}

        <div className={`otp-grid${shake ? " shake" : ""}`} onPaste={handlePaste}>
          {otpDigits.map((digit, index) => (
            <input
              key={index}
              ref={(element) => {
                inputRefs.current[index] = element;
              }}
              className="otp-box"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={1}
              aria-label={`OTP digit ${index + 1}`}
              value={digit}
              onChange={(event) => handleDigitChange(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
            />
          ))}
        </div>

        {error ? <p className="form-message error otp-error">{error}</p> : null}

        <div className="otp-footer-actions">
          <button className="btn-outline" type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary" type="button" onClick={handleVerifyOtp} disabled={verifying}>
            {verifying ? "Verifying..." : "Verify OTP"}
          </button>
        </div>

        <div className="otp-resend-row">
          {countdown === 0 ? (
            <button className="link-button" type="button" onClick={handleSendOtp} disabled={sending}>
              Resend OTP
            </button>
          ) : (
            <span className="otp-resend-lock">Resend available after the timer ends.</span>
          )}
        </div>
      </section>
    </div>
  );
}
