import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { withdrawCash } from "../services/api";

function Withdraw() {
  const navigate = useNavigate();

  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const accountNumber = localStorage.getItem("accountNumber");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    const numericAmount = Number(amount);

    if (!numericAmount || numericAmount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    if (!/^\d{4}$/.test(pin)) {
      setError("PIN must contain exactly 4 digits.");
      return;
    }

    if (!accountNumber) {
      setError("Account number not found.");
      return;
    }

    try {
      setLoading(true);

      const response = await withdrawCash(numericAmount, pin);

      const responseMessage =
        typeof response.data === "string"
          ? response.data
          : response.data?.message || "Cash withdrawn successfully.";

      setMessage(responseMessage);
      setAmount("");
      setPin("");
    } catch (err) {
      console.error("Withdraw error:", err);

      const responseError =
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to withdraw cash.";

      setError(
        typeof responseError === "string"
          ? responseError
          : "Unable to withdraw cash."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="banking-operation-page">
      <div className="operation-card">
        <button
          type="button"
          className="operation-back-button"
          onClick={() => navigate("/dashboard")}
        >
          <span aria-hidden="true">←</span>
          Back to Dashboard
        </button>

        <div className="operation-heading">
          <div className="operation-icon withdraw-icon" aria-hidden="true">
            ↑
          </div>
          <span className="eyebrow">ACCOUNT SERVICES</span>
          <h1>Withdraw Cash</h1>
          <p>Withdraw funds from your bank account securely.</p>
        </div>

        <div className="operation-account-summary">
          <span>ACCOUNT NUMBER</span>
          <strong>{accountNumber || "—"}</strong>
        </div>

        {message && (
          <div className="success-message" role="status">
            {message}
          </div>
        )}

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group deposit-amount-group">
            <label htmlFor="withdraw-amount">Withdrawal Amount</label>

            <div className="amount-input-wrapper">
              <span className="currency-symbol">₹</span>
              <input
                id="withdraw-amount"
                type="number"
                min="1"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                disabled={loading}
                required
              />
              <span className="amount-currency">INR</span>
            </div>
            <span className="field-hint">
              Enter the amount you want to withdraw.
            </span>
          </div>

          <div className="form-group">
            <label htmlFor="withdraw-pin">Transaction PIN</label>

            <div className="password-field">
              <input
                id="withdraw-pin"
                type={showPin ? "text" : "password"}
                inputMode="numeric"
                maxLength="4"
                pattern="[0-9]{4}"
                placeholder="Enter your 4-digit PIN"
                value={pin}
                onChange={(event) =>
                  setPin(event.target.value.replace(/\D/g, "").slice(0, 4))
                }
                autoComplete="off"
                disabled={loading}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPin((previous) => !previous)}
                aria-label={showPin ? "Hide PIN" : "Show PIN"}
                aria-pressed={showPin}
                disabled={loading}
              >
                {showPin ? "Hide" : "Show"}
              </button>
            </div>
            <span className="field-hint">
              Your PIN is required to authorize this withdrawal.
            </span>
          </div>

          <button
            type="submit"
            className="primary-button operation-submit"
            disabled={loading}
          >
            <span>{loading ? "Processing Withdrawal..." : "Confirm Withdrawal"}</span>
            <span aria-hidden="true">↗</span>
          </button>
        </form>

        <div className="operation-security-note">
          <span aria-hidden="true">✓</span>
          Secure withdrawal protected by PIN verification.
        </div>
      </div>
    </main>
  );
}

export default Withdraw;
