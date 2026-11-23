import React from "react";

import Menu from "./Menu";

const TopBar = () => {
  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className="nifty">
          <p className="index">NIFTY 50</p>
          <p className="index-points" title="Live data coming soon">— </p>
          <p className="percent" style={{ color: '#aaa', fontSize: '0.7rem' }}>🚧 Working on it</p>
        </div>
        <div className="sensex">
          <p className="index">SENSEX</p>
          <p className="index-points" title="Live data coming soon">—</p>
          <p className="percent" style={{ color: '#aaa', fontSize: '0.7rem' }}>🚧 Working on it</p>
        </div>
      </div>

      <Menu />
    </div>
  );
};

export default TopBar;