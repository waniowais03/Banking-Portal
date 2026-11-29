import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { transferFunds } from "../services/api";

function Transfer() {
  const navigate = useNavigate();

  const [targetAccountNumber, setTargetAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const sourceAccountNumber =
    localStorage.getItem("accountNumber");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    const numericAmount = Number(amount);

    if (!targetAccountNumber.trim()) {
      setError("Please enter the target account number.");
      return;
    }

    if (!numericAmount || numericAmount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    if (!/^\d{4}$/.test(pin)) {
      setError("PIN must contain exactly 4 digits.");
      return;
    }

    if (!sourceAccountNumber) {
      setError("Source account number not found.");
      return;
    }

    if (sourceAccountNumber === targetAccountNumber.trim()) {
      setError("Source and target account numbers cannot be the same.");
      return;
    }

    try {
      setLoading(true);

      const response = await transferFunds(
        sourceAccountNumber,
        targetAccountNumber.trim(),
        numericAmount,
        pin
      );

      const responseMessage =
        typeof response.data === "string"
          ? response.data
          : response.data?.message || "Fund transferred successfully.";

      setMessage(responseMessage);

      setTargetAccountNumber("");
      setAmount("");
      setPin("");
    } catch (err) {
      console.error("Fund transfer error:", err);

      const responseError =
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to transfer funds.";

      setError(
        typeof responseError === "string"
          ? responseError
          : "Unable to transfer funds."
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
          <div className="operation-icon transfer-icon" aria-hidden="true">
            ⇄
          </div>
          <span className="eyebrow">ACCOUNT SERVICES</span>
          <h1>Fund Transfer</h1>
          <p>Send money securely to another bank account.</p>
        </div>

        <div className="operation-account-summary">
          <span>FROM ACCOUNT</span>
          <strong>{sourceAccountNumber || "—"}</strong>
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
          <div className="form-group">
            <label htmlFor="targetAccountNumber">
              Recipient Account Number
            </label>
            <input
              id="targetAccountNumber"
              type="text"
              placeholder="Enter recipient account number"
              value={targetAccountNumber}
              onChange={(event) =>
                setTargetAccountNumber(event.target.value)
              }
              autoComplete="off"
              disabled={loading}
              required
            />
            <span className="field-hint">
              Double-check the recipient account number before transferring.
            </span>
          </div>

          <div className="form-group deposit-amount-group">
            <label htmlFor="transfer-amount">Transfer Amount</label>

            <div className="amount-input-wrapper">
              <span className="currency-symbol">₹</span>
              <input
                id="transfer-amount"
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
          </div>

          <div className="form-group">
            <label htmlFor="transfer-pin">Transaction PIN</label>

            <div className="password-field">
              <input
                id="transfer-pin"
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
          </div>

          <button
            type="submit"
            className="primary-button operation-submit"
            disabled={loading}
          >
            <span>{loading ? "Processing Transfer..." : "Confirm Transfer"}</span>
            <span aria-hidden="true">↗</span>
          </button>
        </form>

        <div className="operation-security-note">
          <span aria-hidden="true">✓</span>
          Transfers are protected by transaction PIN verification.
        </div>
      </div>
    </main>
  );
}

export default Transfer;
