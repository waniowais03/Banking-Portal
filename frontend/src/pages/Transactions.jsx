import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTransactions } from "../services/api";

function Transactions() {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const accountNumber = localStorage.getItem("accountNumber");

  const loadTransactions = useCallback(
    async (showLoader = true) => {
      try {
        if (showLoader) {
          setLoading(true);
        } else {
          setRefreshing(true);
        }

        setError("");

        const response = await getTransactions();

        let data = response.data;

        if (typeof data === "string") {
          try {
            data = JSON.parse(data);
          } catch {
            data = [];
          }
        }

        setTransactions(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Transactions error:", err);

        const responseError =
          err.response?.data?.message ||
          err.response?.data ||
          "Unable to load transactions.";

        setError(
          typeof responseError === "string"
            ? responseError
            : "Unable to load transactions."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  useEffect(() => {
    loadTransactions(true);
  }, [loadTransactions]);

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const formatAmount = (amount) => {
    const numericAmount = Number(amount);

    if (Number.isNaN(numericAmount)) {
      return "₹0.00";
    }

    return `₹${numericAmount.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const getTransactionInfo = (type) => {
    switch (type) {
      case "CASH_DEPOSIT":
        return {
          label: "Cash Deposit",
          category: "CREDIT",
          icon: "↓",
          description: "Money added to your account",
        };

      case "CASH_WITHDRAWAL":
        return {
          label: "Cash Withdrawal",
          category: "DEBIT",
          icon: "↑",
          description: "Money withdrawn from your account",
        };

      case "CASH_TRANSFER":
        return {
          label: "Fund Transfer",
          category: "TRANSFER",
          icon: "⇄",
          description: "Account-to-account transfer",
        };

      default:
        return {
          label: type || "Transaction",
          category: "TRANSACTION",
          icon: "₹",
          description: "Banking transaction",
        };
    }
  };

  return (
    <main className="transactions-page">
      <div className="transactions-container">
        <header className="transactions-page-header">
          <div>
            <button
              type="button"
              className="operation-back-button"
              onClick={() => navigate("/dashboard")}
            >
              <span aria-hidden="true">←</span>
              Back to Dashboard
            </button>

            <span className="eyebrow transactions-eyebrow">
              ACCOUNT ACTIVITY
            </span>

            <h1>Transaction History</h1>

            <p>
              View and track all your banking activities in one place.
            </p>
          </div>

          <button
            type="button"
            className="transaction-refresh-button"
            onClick={() => loadTransactions(false)}
            disabled={loading || refreshing}
          >
            <span aria-hidden="true">↻</span>
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </header>

        <section className="transactions-account-banner">
          <div className="transactions-account-icon" aria-hidden="true">
            ◉
          </div>

          <div>
            <span>ACCOUNT NUMBER</span>
            <strong>{accountNumber || "—"}</strong>
          </div>

          <div className="transactions-count">
            <span>TRANSACTIONS</span>
            <strong>{transactions.length}</strong>
          </div>
        </section>

        {loading && (
          <section className="transactions-empty-state">
            <div className="transactions-spinner" />
            <h3>Loading transactions</h3>
            <p>Please wait while we retrieve your account activity.</p>
          </section>
        )}

        {!loading && error && (
          <section className="transactions-empty-state">
            <div className="transactions-empty-icon error-icon">!</div>
            <h3>Unable to load transactions</h3>
            <p>{error}</p>

            <button
              type="button"
              className="primary-button transactions-action-button"
              onClick={() => loadTransactions(true)}
            >
              Try Again
            </button>
          </section>
        )}

        {!loading && !error && transactions.length === 0 && (
          <section className="transactions-empty-state">
            <div className="transactions-empty-icon">☷</div>
            <h3>No Transactions Yet</h3>
            <p>
              Your transaction history will appear here once you make your
              first banking transaction.
            </p>

            <button
              type="button"
              className="primary-button transactions-action-button"
              onClick={() => navigate("/deposit")}
            >
              Make a Deposit
              <span aria-hidden="true">↗</span>
            </button>
          </section>
        )}

        {!loading && !error && transactions.length > 0 && (
          <section className="transactions-history-section">
            <div className="transactions-section-heading">
              <div>
                <h2>Recent Activity</h2>
                <p>Your latest account transactions</p>
              </div>

              <span className="transactions-total-count">
                {transactions.length} Records
              </span>
            </div>

            <div className="transaction-list premium-transaction-list">
              {transactions.map((transaction, index) => {
                const info = getTransactionInfo(
                  transaction.transactionType
                );

                return (
                  <article
                    className="transaction-card premium-transaction-card"
                    key={
                      transaction.id ||
                      `${transaction.transactionDate}-${index}`
                    }
                  >
                    <div
                      className={`transaction-icon transaction-icon-${info.category.toLowerCase()}`}
                    >
                      {info.icon}
                    </div>

                    <div className="transaction-main">
                      <h3>{info.label}</h3>
                      <p>{formatDate(transaction.transactionDate)}</p>

                      <span
                        className={`transaction-category transaction-badge-${info.category.toLowerCase()}`}
                      >
                        {info.category}
                      </span>
                    </div>

                    <div
                      className={`transaction-amount transaction-amount-${info.category.toLowerCase()}`}
                    >
                      <strong>
                        {info.category === "CREDIT"
                          ? "+"
                          : info.category === "DEBIT"
                          ? "-"
                          : ""}
                        {formatAmount(transaction.amount)}
                      </strong>
                      <span>{info.description}</span>
                    </div>

                    <div className="transaction-details">
                      <p>
                        <strong>Source:</strong>{" "}
                        {transaction.sourceAccountNumber || "—"}
                      </p>

                      {transaction.targetAccountNumber && (
                        <p>
                          <strong>Target:</strong>{" "}
                          {transaction.targetAccountNumber}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default Transactions;
