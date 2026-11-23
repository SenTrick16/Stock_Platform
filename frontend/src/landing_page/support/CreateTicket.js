import React from 'react';

const wip = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  background: '#fffbea',
  border: '1px solid #f0d060',
  borderRadius: '6px',
  padding: '8px 16px',
  marginBottom: '24px',
  fontSize: '0.9rem',
  color: '#7a6000',
};

function CreateTicket() {
    return ( 
        <div className='container a-5 mt-5'>
            <h2 className='mb-3'>To create a ticket, select a relevant topic</h2>
            <div style={wip}>
              <span>🚧</span>
              <span><strong>Working on it</strong> — Ticket submission is under development. Links below are placeholders.</span>
            </div>
            <br />
            <div className='row a-5 mt-5'>
                <div className='col-4 a-5'>
                    <h5><i class="fa-solid fa-circle-plus"></i>  Account Opening</h5>
                    <br />
                    <div className='p-3'>
                        <a href="" style={{ textDecoration: 'none' }}>Online Account Opening</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Offline Account Opening</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Company, Partnership and HUF Account Opening</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>NRI Account Opening</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Charges at Zerodha</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Zerodha IDFC FIRST Bank 3-in-1 Account</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Getting Started</a><br /><br />

                    </div>

                </div>
                <div className='col-4 a-5'>
                    <h5><i class="fa-solid fa-user"></i>  Your Zerodha Account</h5>
                    <br />
                    <div className='p-3'>
                        <a href="" style={{ textDecoration: 'none' }}>Login Credentials</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Account Modification and Segment Addition</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>DP ID and Bank Details</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Your Profile</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Transfer and Conversion of Shares</a><br /><br />
                    </div>

                </div>
                <div className='col-4 a-5'>
                    <h5><i class="fa-solid fa-chart-column"></i>  Your Zerodha Account</h5>
                    <br />
                    <div className='p-3'>
                        <a href="" style={{ textDecoration: 'none' }}>Margin/Leverage, Product and Order Types</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Kite Web and Mobile</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Trading FAQs</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Corporate Actions</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Sentinel</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Kite API</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Pi and Other Platforms</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>StockReports+</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>GTT</a><br /><br />
                    </div>

                </div>
            </div>
            <div className='row a-5 mt-5'>
                <div className='col-4 a-5'>
                    <h5><i class="fa-regular fa-credit-card"></i>  Funds</h5>
                    <br />
                    <div className='p-3'>
                        
                        <a href="" style={{ textDecoration: 'none' }}>Adding Funds</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Funds Withdrawal</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>eMandates</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Adding Bank Accounts</a><br /><br />
                    </div>

                </div>
                <div className='col-4 a-5'>
                    <h5><i class="fa-solid fa-circle-notch"></i>  Console</h5>
                    <br />
                    <div className='p-3'>
                        <a href="" style={{ textDecoration: 'none' }}>Reports</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Ledger</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Portfolio</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>60 Day Challenge</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>IPO</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}> Referral Program</a><br /><br />
                    </div>

                </div>
                <div className='col-4 a-5'>
                    <h5><i class="fa-regular fa-circle"></i>  Coin</h5>
                    <br />
                    <div className='p-3'>
                        <a href="" style={{ textDecoration: 'none' }}>Understanding Mutual Funds</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>About Coin</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Buying and Selling through Coin</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Starting an SIP</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Managing your Portfolio</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Coin App</a><br /><br />
                        <a href="" style={{ textDecoration: 'none' }}>Moving to Coin</a><br /><br />
                    </div>

                </div>
            </div>
        </div>
     );
}

export default CreateTicket;