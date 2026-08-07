import { useNavigate } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import LandingPage from "./LandingPage";
import "../landing/styles/HunterIntro.css";

const SESSION_KEY = "ohunter.hunterIntroPlayed";
const INTRO_TOTAL_MS = 9007;
const INTRO_FADE_MS = 7777;
const LETTERS = ["O", "H", "U", "N", "T", "E", "R"];

function buildParticles() {
    return Array.from({ length: 14 }, (_, index) => ({
        id: index,
        style: {
            "--particle-left": `${8 + (index * 6.4) % 84}%`,
            "--particle-top": `${14 + (index * 7.2) % 70}%`,
            "--particle-delay": `${(index * 0.16).toFixed(2)}s`,
            "--particle-duration": `${(4.8 + (index % 4) * 0.8).toFixed(1)}s`,
            "--particle-size": `${6 + (index % 5) * 3}px`,
        },
    }));
}

export default function HunterIntroPage() {
    const { isEmployer } = useAuth();
    const navigate = useNavigate();

    const [introFinished, setIntroFinished] = useState(() => {
        if (typeof window === "undefined") return true;
        return window.sessionStorage.getItem(SESSION_KEY) === true ;
    });
    const [introExiting, setIntroExiting] = useState(false);
    const timersRef = useRef([]);
    const particles = useMemo(buildParticles, []);

    useEffect(() => {
        if (introFinished) return undefined;

        function completeIntro() {
            window.sessionStorage.setItem(SESSION_KEY, "1");
            setIntroFinished(true);
            setIntroExiting(false);
            navigate("/", { replace: true });
        }

        function handleKeyDown(event) {
            if (event.key === "Escape") {
                timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
                completeIntro();
            }
        }

        const fadeTimer = window.setTimeout(() => setIntroExiting(true), INTRO_FADE_MS);
        const finishTimer = window.setTimeout(() => completeIntro(), INTRO_TOTAL_MS);
        timersRef.current = [fadeTimer, finishTimer];

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [introFinished]);

    function handleSkip() {
        if (typeof window !== "undefined") {
            timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
            window.sessionStorage.setItem(SESSION_KEY, "1");
        }
        setIntroFinished(true);
        setIntroExiting(false);

        navigate("/", { replace: true });
    }

    return (
        <div className="hunter-intro-route">

            <LandingPage />

            {!introFinished && (
                <section
                    className={`hunter-intro-overlay${introExiting ? " is-exiting" : ""}`}
                >
                    <div className="hunter-intro-grid" aria-hidden="true" />
                    <div className="hunter-intro-beam hunter-intro-beam-left" aria-hidden="true" />
                    <div className="hunter-intro-beam hunter-intro-beam-right" aria-hidden="true" />
                    <div className="hunter-intro-orb hunter-intro-orb-one" aria-hidden="true" />
                    <div className="hunter-intro-orb hunter-intro-orb-two" aria-hidden="true" />
                    <div className="hunter-intro-line hunter-intro-line-one" aria-hidden="true" />
                    <div className="hunter-intro-line hunter-intro-line-two" aria-hidden="true" />

                    <div className="hunter-intro-particles">
                        {particles.map((particle) => (
                            <span
                                key={particle.id}
                                className="hunter-intro-particle"
                                style={particle.style}
                            />
                        ))}
                    </div>

                    <button
                        className="hunter-intro-skip"
                        onClick={handleSkip}
                    >
                        Skip
                    </button>

                    <div className="hunter-intro-content">

                    <span className="hunter-intro-kicker">
                        OHunter Launch
                    </span>

                        <div className="hunter-logo-script">
                            {LETTERS.map((letter, index) => (
                                <span
                                    key={index}
                                    className="hunter-logo-letter"
                                    style={{
                                        "--letter-delay": `${index * 0.16}s`,
                                    }}
                                >
                                {letter}
                            </span>
                            ))}

                            <span className="hunter-logo-trail" />
                        </div>

                        <p className="hunter-intro-tagline hunter-intro-tagline-primary">
                            Ready for the Hunt?
                        </p>

                        <p className="hunter-intro-tagline hunter-intro-tagline-secondary">
                            {isEmployer
                                ? "Post Jobs. Hire Talent. Build Teams."
                                : "Apply. Connect. Get Hired."}
                        </p>

                    </div>
                </section>
            )}

        </div>
    );
    }