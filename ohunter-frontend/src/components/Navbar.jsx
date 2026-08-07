import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import NotificationBell from "../notifications/components/NotificationBell";

function navLinkClass({ isActive }) {
  return `nav-link${isActive ? " active" : ""}`;
}

export default function Navbar() {
  const location = useLocation();
  const { isAuthenticated, role, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [glowTarget, setGlowTarget] = useState("");
  const isAdmin = role === "ADMIN";
  const isEmployer = role === "EMPLOYER";

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 16);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const centerLinks = useMemo(() => {
  const links = [
    { label: "Home", to: "/", icon: "⌂" },
    { label: "Jobs", to: "/jobs", icon: "💼" },
  ];

  if (isEmployer) {
    links.push({
      label: "Post Job",
      to: "/employer/post-job",
      icon: "✚",
    });
  }

  return links;
}, [isEmployer]);

  const rightActions = useMemo(() => {
  if (!isAuthenticated) {
    return [
      { label: "Login", to: "/login", variant: "ghost" },
      { label: "Register", to: "/register", variant: "primary" },
    ];
  }

  const actions = [];

  if (isAdmin) {
    actions.push({
      label: "Admin Panel",
      to: "/admin",
      variant: "primary",
    });
  }

  // Show Profile for all logged-in users except admins
  if (!isAdmin) {
    actions.push({
      label: "My Profile",
      to: "/profile",
      variant: "ghost",
    });
  }

  actions.push({
    label: "Logout",
    action: logout,
    variant: "outline",
  });

  return actions;

}, [isAuthenticated, isAdmin, logout]);

  function renderAction(item, mobile = false) {
    if (item.action) {
      return (
        <button
          key={item.label}
          className={`${mobile ? "mobile-menu-button-link" : `navbar-button navbar-button-${item.variant}`} ${
            glowTarget === item.label ? " navbar-glow-active" : ""
          }`}
          type="button"
          onClick={() => {
            setGlowTarget(item.label);
            item.action();
          }}
        >
          {item.label}
        </button>
      );
    }

    if (mobile) {
      return (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `${navLinkClass({ isActive })}${glowTarget === item.label ? " navbar-glow-active" : ""}`
          }
          onClick={() => setGlowTarget(item.label)}
        >
          {item.label}
        </NavLink>
      );
    }

    return (
      <Link
        key={item.to}
        to={item.to}
        className={`navbar-button navbar-button-${item.variant}${glowTarget === item.label ? " navbar-glow-active" : ""}`}
        onClick={() => setGlowTarget(item.label)}
      >
        {item.label}
      </Link>
    );
  }

  useEffect(() => {
    if (!glowTarget) return undefined;

    const timer = window.setTimeout(() => {
      setGlowTarget("");
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [glowTarget]);

  return (
    <header className={`navbar${scrolled ? " navbar-scrolled" : ""}`}>
      <div className="page-container navbar-shell">
        <Link to="/hunter" className="navbar-logo" aria-label="OHunter intro">
          <span className="navbar-logo-accent">O</span>
          <span className="navbar-logo-rest"> H U N T E R</span>
        </Link>

        <nav className="navbar-center" aria-label="Primary navigation">
          {centerLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `${navLinkClass({ isActive })}${glowTarget === link.label ? " navbar-glow-active" : ""}`
              }
              onClick={() => setGlowTarget(link.label)}
            >
              <span aria-hidden="true">{link.icon}</span>
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="navbar-right">
          {isAuthenticated && !isAdmin && (
              <NotificationBell />
          )}

          {rightActions.map((item) => renderAction(item))}
        </div>

        <button
          className={`navbar-menu-button${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        <div className="page-container mobile-menu-inner">
          {centerLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `${navLinkClass({ isActive })}${glowTarget === link.label ? " navbar-glow-active" : ""}`
              }
              onClick={() => setGlowTarget(link.label)}
            >
              <span aria-hidden="true">{link.icon}</span>
              <span>{link.label}</span>
            </NavLink>
          ))}

          {rightActions.map((item) => renderAction(item, true))}
        </div>
      </div>
    </header>
  );
}