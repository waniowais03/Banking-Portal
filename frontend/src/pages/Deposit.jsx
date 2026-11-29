import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { depositCash } from "../services/api";

function Deposit() {
  const navigate = useNavigate();

  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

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

    try {
      setLoading(true);

      const response = await depositCash(numericAmount, pin);

      const responseMessage =
        typeof response.data === "string"
          ? response.data
          : response.data?.message || "Cash deposited successfully.";

      setMessage(responseMessage);
      setAmount("");
      setPin("");
    } catch (err) {
      console.error("Deposit error:", err);

      const responseError =
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to deposit cash.";

      setError(
        typeof responseError === "string"
          ? responseError
          : "Unable to deposit cash."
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
          <div className="operation-icon deposit-icon" aria-hidden="true">
            ↓
          </div>
          <span className="eyebrow">ACCOUNT SERVICES</span>
          <h1>Deposit Cash</h1>
          <p>Add funds to your bank account securely.</p>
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
            <label htmlFor="deposit-amount">Deposit Amount</label>

            <div className="amount-input-wrapper">
              <span className="currency-symbol">₹</span>
              <input
                id="deposit-amount"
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
              Enter the amount you want to deposit.
            </span>
          </div>

          <div className="form-group">
            <label htmlFor="deposit-pin">Transaction PIN</label>

            <div className="password-field">
              <input
                id="deposit-pin"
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
              Your PIN is required to authorize this transaction.
            </span>
          </div>

          <button
            type="submit"
            className="primary-button operation-submit"
            disabled={loading}
          >
            <span>{loading ? "Processing Deposit..." : "Confirm Deposit"}</span>
            <span aria-hidden="true">↗</span>
          </button>
        </form>

        <div className="operation-security-note">
          <span aria-hidden="true">✓</span>
          Secure transaction protected by PIN verification.
        </div>
      </div>
    </main>
  );
}

export default Deposit;
