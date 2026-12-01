import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = sessionStorage.getItem("loginUser");
    if (!savedUser) {
      navigate("/", { replace: true });
      return;
    }
    setUser(JSON.parse(savedUser));
  }, [navigate]);

  function logout() {
    sessionStorage.removeItem("loginUser");
    navigate("/", { replace: true });
  }

  if (!user) return null;

  return (
    <main className="dashboard-shell">
      <header className="dashboard-nav">
        <div className="brand"><span className="brand-mark">N</span> northstar</div>
        <button className="logout-button" onClick={logout}>Sign out</button>
      </header>
      <section className="dashboard-content">
        <span className="welcome-tag">YOUR WORKSPACE</span>
        <h1>You're signed in, {user.name}.</h1>
        <p className="subheading">Welcome to your Northstar dashboard. Your login flow is working.</p>
        <div className="dashboard-card">
          <div className="dashboard-icon">✓</div>
          <div><strong>Login successful</strong><p>You have been authenticated using the demo API.</p></div>
        </div>
        <Link className="back-link" to="/" onClick={logout}>← Back to sign in</Link>
      </section>
    </main>
  );
}
