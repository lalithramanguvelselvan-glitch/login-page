import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function validate(values) {
  const errors = {};
  const email = values.email.trim();

  if (!email) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) errors.password = "Password is required.";
  else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  return errors;
}

export default function Login() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      setLoading(true);
      const response = await axios.post("/api/login", {
        email: values.email.trim(),
        password: values.password
      });

      sessionStorage.setItem("loginUser", JSON.stringify(response.data.user));
      navigate("/dashboard");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-shell">
      <section className="visual-panel">
        <div className="brand brand-light"><span className="brand-mark">N</span> northstar</div>
        <div className="visual-copy">
          <span className="eyebrow">YOUR SPACE. YOUR PACE.</span>
          <h1>Make room for<br /><em>what matters.</em></h1>
          <p>A calmer place to manage your work, ideas, and everyday progress.</p>
        </div>
        <div className="visual-footer"><span className="small-dot" /> A little more focus, every day.</div>
        <div className="decor decor-one" /><div className="decor decor-two" />
      </section>

      <section className="form-panel">
        <div className="brand brand-mobile"><span className="brand-mark">N</span> northstar</div>
        <div className="login-card">
          <div className="welcome-tag">WELCOME BACK</div>
          <h2>Sign in to your account</h2>
          <p className="subheading">Enter your details to continue where you left off.</p>

          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={updateField}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}

            <div className="password-label">
              <label htmlFor="password">Password</label>
              <button className="text-button" type="button" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="At least 8 characters"
              value={values.password}
              onChange={updateField}
              aria-invalid={Boolean(errors.password)}
            />
            {errors.password && <span className="field-error">{errors.password}</span>}

            {message && <div className="form-message" role="alert">{message}</div>}

            <button className="submit-button" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"} <span aria-hidden="true">→</span>
            </button>
          </form>

          
          <div className="demo-box">
            <strong>Demo access</strong>
            <span>Email:lalith@gmail.com</span>
            <span>Password:nothing123</span>
          </div>
          <p className="signup-copy">New to Northstar? <Link to="/" onClick={(e) => e.preventDefault()}>Create an account</Link></p>
        </div>
        <footer className="form-footer">© 2026 Northstar Studio <span>Privacy&nbsp;&nbsp; · &nbsp;&nbsp;Help</span></footer>
      </section>
    </main>
  );
}
