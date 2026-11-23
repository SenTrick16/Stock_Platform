import React from "react";
import { Link } from "react-router-dom";

const WithdrawFunds = () => {
  return (
    <div className="funds">
      <h3 className="title">Withdraw Funds</h3>
      <p>Withdraw funds directly to your registered bank account.</p>

      <div style={styles.banner}>
        <span style={{ fontSize: '1.8rem' }}>🚧</span>
        <div>
          <p style={styles.heading}>Working on it</p>
          <p style={styles.sub}>Bank withdrawal integration is coming soon.</p>
        </div>
      </div>

      <Link to="/funds" className="btn btn-blue" style={{ marginTop: "1.5rem", display: "inline-block" }}>
        ← Back to Funds
      </Link>
    </div>
  );
};

const styles = {
  banner: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    background: '#fffbea',
    border: '1px solid #f0d060',
    borderRadius: '8px',
    padding: '18px 24px',
    marginTop: '1.5rem',
    maxWidth: '460px',
  },
  heading: {
    margin: 0,
    fontWeight: 600,
    color: '#444',
    fontSize: '1rem',
  },
  sub: {
    margin: '4px 0 0',
    color: '#888',
    fontSize: '0.88rem',
  },
};

export default WithdrawFunds;
