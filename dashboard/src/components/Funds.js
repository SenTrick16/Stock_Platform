import React from "react";
import { Link } from "react-router-dom";

const wip = { color: '#aaa', fontStyle: 'italic', fontSize: '0.85rem' };
const wipVal = <span style={wip}>🚧 working on it</span>;

const Funds = () => {
  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI </p>
        <Link to="/funds/add" className="btn btn-green">Add funds</Link>
        <Link to="/funds/withdraw" className="btn btn-blue">Withdraw</Link>
      </div>

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">{wipVal}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">{wipVal}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">{wipVal}</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening Balance</p>
              <p>{wipVal}</p>
            </div>
            <div className="data">
              <p>Closing Balance</p>
              <p>{wipVal}</p>
            </div>
            <div className="data">
              <p>Payin</p>
              <p>{wipVal}</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>{wipVal}</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>{wipVal}</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>{wipVal}</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>{wipVal}</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>{wipVal}</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>{wipVal}</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>{wipVal}</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>
            <Link to="/funds/open-account" className="btn btn-blue">Open Account</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;