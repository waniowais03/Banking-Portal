import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPin, updatePin } from "../services/api";

function PinManagement() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("create");

  const [pin, setPin] = useState("");
  const [oldPin, setOldPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [password, setPassword] = useState("");

  const [showPin, setShowPin] = useState(false);
  const [showOldPin, setShowOldPin] = useState(false);
  const [showNewPin, setShowNewPin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const accountNumber = localStorage.getItem("accountNumber");

  const clearMessages = () => {
    setMessage("");
    setError("");
  };

  const handleCreatePin = async (event) => {
    event.preventDefault();
    clearMessages();

    if (!/^\d{4}$/.test(pin)) {
      setError("PIN must contain exactly 4 digits.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    if (!accountNumber) {
      setError("Account number not found.");
      return;
    }

    try {
      setLoading(true);

      const response = await createPin({
        accountNumber,
        pin,
        password,
      });

      const responseMessage =
        typeof response.data === "string"
          ? response.data
          : response.data?.message || "PIN created successfully.";

      setMessage(responseMessage);
      setPin("");
      setPassword("");
    } catch (err) {
      console.error("Create PIN error:", err);

      const responseError =
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to create PIN.";

      setError(
        typeof responseError === "string"
          ? responseError
          : "Unable to create PIN."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePin = async (event) => {
    event.preventDefault();
    clearMessages();

    if (!/^\d{4}$/.test(oldPin)) {
      setError("Old PIN must contain exactly 4 digits.");
      return;
    }

    if (!/^\d{4}$/.test(newPin)) {
      setError("New PIN must contain exactly 4 digits.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    if (!accountNumber) {
      setError("Account number not found.");
      return;
    }

    try {
      setLoading(true);

      const response = await updatePin({
        accountNumber,
        oldPin,
        newPin,
        password,
      });

      const responseMessage =
        typeof response.data === "string"
          ? response.data
          : response.data?.message || "PIN updated successfully.";

      setMessage(responseMessage);

      setOldPin("");
      setNewPin("");
      setPassword("");
    } catch (err) {
      console.error("Update PIN error:", err);

      const responseError =
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to update PIN.";

      setError(
        typeof responseError === "string"
          ? responseError
          : "Unable to update PIN."
      );
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (selectedMode) => {
    setMode(selectedMode);
    clearMessages();

    setPin("");
    setOldPin("");
    setNewPin("");
    setPassword("");

    setShowPin(false);
    setShowOldPin(false);
    setShowNewPin(false);
    setShowPassword(false);
  };

  const renderPasswordField = ({
    id,
    label,
    value,
    onChange,
    visible,
    onToggle,
    placeholder,
    numeric = false,
  }) => (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>

      <div className="password-field">
        <input
          id={id}
          type={visible ? "text" : "password"}
          inputMode={numeric ? "numeric" : undefined}
          maxLength={numeric ? 4 : undefined}
          pattern={numeric ? "[0-9]{4}" : undefined}
          placeholder={placeholder}
          value={value}
          onChange={(event) =>
            onChange(
              numeric
                ? event.target.value.replace(/\D/g, "").slice(0, 4)
                : event.target.value
            )
          }
          autoComplete="off"
          required
          disabled={loading}
        />

        <button
          type="button"
          className="password-toggle"
          onClick={onToggle}
          aria-label={visible ? `Hide ${label}` : `Show ${label}`}
          aria-pressed={visible}
          disabled={loading}
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );

  return (
    <main className="banking-operation-page pin-management-page">
      <div className="operation-card pin-operation-card">
        <button
          type="button"
          className="operation-back-button"
          onClick={() => navigate("/dashboard")}
        >
          <span aria-hidden="true">←</span>
          Back to Dashboard
        </button>

        <div className="operation-heading">
          <div className="operation-icon pin-icon" aria-hidden="true">
            ◈
          </div>
          <span className="eyebrow">SECURITY CENTER</span>
          <h1>PIN Management</h1>
          <p>Create or update your transaction PIN securely.</p>
        </div>

        <div className="pin-mode-tabs" role="tablist" aria-label="PIN action">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "create"}
            className={mode === "create" ? "active" : ""}
            onClick={() => switchMode("create")}
            disabled={loading}
          >
            Create PIN
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === "update"}
            className={mode === "update" ? "active" : ""}
            onClick={() => switchMode("update")}
            disabled={loading}
          >
            Update PIN
          </button>
        </div>

        <div className="pin-form-intro">
          <h2>{mode === "create" ? "Set up your PIN" : "Change your PIN"}</h2>
          <p>
            {mode === "create"
              ? "Create a secure 4-digit PIN for banking transactions."
              : "Verify your current PIN and choose a new one."}
          </p>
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

        {mode === "create" ? (
          <form onSubmit={handleCreatePin}>
            {renderPasswordField({
              id: "pin",
              label: "New Transaction PIN",
              value: pin,
              onChange: setPin,
              visible: showPin,
              onToggle: () => setShowPin((previous) => !previous),
              placeholder: "Enter 4-digit PIN",
              numeric: true,
            })}

            {renderPasswordField({
              id: "create-password",
              label: "Account Password",
              value: password,
              onChange: setPassword,
              visible: showPassword,
              onToggle: () => setShowPassword((previous) => !previous),
              placeholder: "Enter account password",
            })}

            <button
              type="submit"
              className="primary-button operation-submit"
              disabled={loading}
            >
              <span>{loading ? "Creating PIN..." : "Create Secure PIN"}</span>
              <span aria-hidden="true">↗</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleUpdatePin}>
            {renderPasswordField({
              id: "old-pin",
              label: "Current Transaction PIN",
              value: oldPin,
              onChange: setOldPin,
              visible: showOldPin,
              onToggle: () => setShowOldPin((previous) => !previous),
              placeholder: "Enter current PIN",
              numeric: true,
            })}

            {renderPasswordField({
              id: "new-pin",
              label: "New Transaction PIN",
              value: newPin,
              onChange: setNewPin,
              visible: showNewPin,
              onToggle: () => setShowNewPin((previous) => !previous),
              placeholder: "Enter new 4-digit PIN",
              numeric: true,
            })}

            {renderPasswordField({
              id: "update-password",
              label: "Account Password",
              value: password,
              onChange: setPassword,
              visible: showPassword,
              onToggle: () => setShowPassword((previous) => !previous),
              placeholder: "Enter account password",
            })}

            <button
              type="submit"
              className="primary-button operation-submit"
              disabled={loading}
            >
              <span>{loading ? "Updating PIN..." : "Update Secure PIN"}</span>
              <span aria-hidden="true">↗</span>
            </button>
          </form>
        )}

        <div className="operation-security-note">
          <span aria-hidden="true">✓</span>
          Your PIN is protected by secure account verification.
        </div>
      </div>
    </main>
  );
}

export default PinManagement;
