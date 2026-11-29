import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAccountDetails,
  getUserDetails,
  sendBankStatement,
} from "../services/api";

function Account() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [statementLoading, setStatementLoading] = useState(false);
  const [statementMessage, setStatementMessage] = useState("");
  const [statementError, setStatementError] = useState("");

  useEffect(() => {
    const loadAccount = async () => {
      try {
        setLoading(true);
        setError("");

        const [userResponse, accountResponse] = await Promise.all([
          getUserDetails(),
          getAccountDetails(),
        ]);

        setUser(userResponse.data);
        setAccount(accountResponse.data);
      } catch (err) {
        console.error("Account details error:", err);

        if (err.response?.status !== 401) {
          setError(
            err.response?.data?.message ||
              "Unable to load account details."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    loadAccount();
  }, []);

  const handleSendStatement = async () => {
    try {
      setStatementLoading(true);
      setStatementMessage("");
      setStatementError("");

      const response = await sendBankStatement();

      const responseMessage =
        typeof response.data === "string"
          ? response.data
          : response.data?.message ||
            "Bank statement sent successfully.";

      setStatementMessage(responseMessage);
    } catch (err) {
      console.error("Bank statement error:", err);

      const responseError =
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to send bank statement.";

      setStatementError(
        typeof responseError === "string"
          ? responseError
          : "Unable to send bank statement."
      );
    } finally {
      setStatementLoading(false);
    }
  };

  const formatBalance = (balance) => {
    return Number(balance || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const initials = (user?.name || "User")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  if (loading) {
    return (
      <main className="account-page">
        <div className="account-state-card">
          <div className="transactions-spinner" />
          <h2>Loading account details</h2>
          <p>Please wait while we retrieve your banking information.</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="account-page">
        <div className="account-state-card">
          <div className="transactions-empty-icon error-icon">!</div>
          <h2>Unable to load account</h2>
          <p>{error}</p>
          <button
            type="button"
            className="primary-button"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="account-page">
      <div className="account-container">
        <header className="account-page-header">
          <div>
            <button
              type="button"
              className="operation-back-button"
              onClick={() => navigate("/dashboard")}
            >
              <span aria-hidden="true">←</span>
              Back to Dashboard
            </button>

            <span className="eyebrow account-eyebrow">
              YOUR BANKING PROFILE
            </span>
            <h1>Account Details</h1>
            <p>Manage and view your personal banking information.</p>
          </div>
        </header>

        <section className="account-profile-card">
          <div className="account-avatar">{initials || "U"}</div>

          <div className="account-profile-info">
            <span>ACCOUNT HOLDER</span>
            <h2>{user?.name || "—"}</h2>
            <p>{user?.email || "—"}</p>
          </div>

          <div className="account-status">
            <span className="account-status-dot" />
            Account Profile
          </div>
        </section>

        <section className="account-balance-card">
          <div>
            <span className="account-balance-label">
              AVAILABLE ACCOUNT BALANCE
            </span>
            <div className="account-balance-amount">
              <span>₹</span>
              {formatBalance(account?.balance)}
            </div>
            <p>Your current account balance</p>
          </div>

          <div className="account-balance-decoration" aria-hidden="true">
            ₹
          </div>
        </section>

        <div className="account-information-grid">
          <section className="account-information-card">
            <div className="account-section-heading">
              <div className="account-section-icon personal-section-icon">
                ◉
              </div>
              <div>
                <h2>Personal Information</h2>
                <p>Your registered personal details</p>
              </div>
            </div>

            <div className="account-detail-list">
              <div className="account-detail-item">
                <span>Full Name</span>
                <strong>{user?.name || "—"}</strong>
              </div>

              <div className="account-detail-item">
                <span>Email Address</span>
                <strong>{user?.email || "—"}</strong>
              </div>

              <div className="account-detail-item">
                <span>Phone Number</span>
                <strong>{user?.phoneNumber || "—"}</strong>
              </div>

              <div className="account-detail-item">
                <span>Residential Address</span>
                <strong>{user?.address || "—"}</strong>
              </div>
            </div>
          </section>

          <section className="account-information-card">
            <div className="account-section-heading">
              <div className="account-section-icon banking-section-icon">
                ₹
              </div>
              <div>
                <h2>Banking Information</h2>
                <p>Your account and branch details</p>
              </div>
            </div>

            <div className="account-detail-list">
              <div className="account-detail-item">
                <span>Account Number</span>
                <strong>{account?.accountNumber || "—"}</strong>
              </div>

              <div className="account-detail-item">
                <span>Account Type</span>
                <strong>{account?.accountType || "—"}</strong>
              </div>

              <div className="account-detail-item">
                <span>Branch</span>
                <strong>{account?.branch || "—"}</strong>
              </div>

              <div className="account-detail-item">
                <span>IFSC Code</span>
                <strong>{account?.ifscCode || "—"}</strong>
              </div>
            </div>
          </section>
        </div>

        <section className="account-statement-card">
          <div className="statement-icon">▤</div>

          <div className="statement-content">
            <h2>Bank Statement</h2>
            <p>
              Request your bank statement through your registered account.
            </p>
          </div>

          <button
            type="button"
            className="primary-button statement-button"
            onClick={handleSendStatement}
            disabled={statementLoading}
          >
            {statementLoading ? "Sending..." : "Send Statement"}
            <span aria-hidden="true">↗</span>
          </button>

          {statementMessage && (
            <div className="success-message statement-feedback" role="status">
              {statementMessage}
            </div>
          )}

          {statementError && (
            <div className="error-message statement-feedback" role="alert">
              {statementError}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Account;
