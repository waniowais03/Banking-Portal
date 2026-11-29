import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!formData.identifier.trim() || !formData.password) {
      setError("Please enter your identifier and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await loginUser(
        formData.identifier.trim(),
        formData.password
      );

      const token = response.data?.token;

      if (!token) {
        throw new Error("Login token was not received from the server.");
      }

      localStorage.setItem("token", token);

      try {
        const payload = JSON.parse(atob(token.split(".")[1]));

        if (payload.sub) {
          localStorage.setItem("accountNumber", payload.sub);
        }
      } catch {
        // Account number can be obtained from dashboard API.
      }

      navigate("/dashboard", { replace: true });
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data ||
        err.message ||
        "Login failed. Please check your credentials.";

      setError(
        typeof message === "string" ? message : "Unable to login."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-icon">₹</div>
          <h1>Banking Portal</h1>
          <p>Secure Digital Banking</p>
        </div>

        <div className="auth-content">
          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to your account</h2>
          <p className="auth-subtitle">
            Access your money securely, anytime.
          </p>

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="identifier">
                Email / Account Number
              </label>

              <input
                id="identifier"
                name="identifier"
                type="text"
                placeholder="Enter email or account number"
                value={formData.identifier}
                onChange={handleChange}
                autoComplete="username"
                autoCapitalize="none"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <div className="password-field">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                  disabled={loading}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  disabled={loading}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="primary-button"
              disabled={loading}
            >
              <span>{loading ? "Signing in..." : "Sign In Securely"}</span>
              <span aria-hidden="true">↗</span>
            </button>
          </form>

          <div className="auth-footer">
            <span>New to Banking Portal?</span>

            <button
              type="button"
              className="link-button"
              onClick={() => navigate("/register")}
            >
              Create Account
            </button>
          </div>

          <div className="auth-security-note">
            <span aria-hidden="true">✓</span>
            Your connection is protected with secure authentication.
          </div>
        </div>
      </div>
    </main>
  );
}

export default Login;
