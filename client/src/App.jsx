import React, { useState, useEffect } from 'react';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/v1/transactions');
      const data = await res.json();
      if (data.success) {
        setTransactions(data.data);
      } else {
        throw new Error(data.error || 'Server Error');
      }
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch. Is backend running?", err);
      // Fallback for demo if backend is not running yet
      setTransactions([
        { _id: '1', text: 'Groceries', amount: -60, createdAt: new Date().toISOString() },
        { _id: '2', text: 'Salary', amount: 3000, createdAt: new Date().toISOString() },
        { _id: '3', text: 'Coffee', amount: -5.50, createdAt: new Date().toISOString() }
      ]);
      setLoading(false);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!text || !amount) return;

    const newTransaction = {
      text,
      amount: +amount
    };

    try {
      const res = await fetch('http://localhost:5000/api/v1/transactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newTransaction)
      });
      const data = await res.json();
      if(data.success) {
        setTransactions([...transactions, data.data]);
      } else {
        throw new Error(data.error || 'Error saving transaction');
      }
    } catch(err) {
      // Local fallback
      setTransactions([...transactions, { ...newTransaction, _id: Math.random().toString(), createdAt: new Date().toISOString() }]);
    }

    setText('');
    setAmount('');
  };

  const deleteTransaction = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/v1/transactions/${id}`, {
        method: 'DELETE'
      });
      setTransactions(transactions.filter(t => t._id !== id));
    } catch(err) {
      setTransactions(transactions.filter(t => t._id !== id));
    }
  };

  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
  const income = amounts.filter(item => item > 0).reduce((acc, item) => (acc += item), 0).toFixed(2);
  const expense = (amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1).toFixed(2);

  return (
    <div className="app-container">
      <header>
        <h1>Expense Tracker</h1>
        <p style={{color: 'var(--text-muted)'}}>Manage your daily spending</p>
      </header>
      
      <div className="dashboard">
        <div className="left-column" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div className="glass-panel balance-card">
            <h3>YOUR BALANCE</h3>
            <h2>${total}</h2>
            
            <div className="stats">
              <div className="stat-item income">
                <h4>INCOME</h4>
                <p>+${income}</p>
              </div>
              <div className="stat-item expense">
                <h4>EXPENSE</h4>
                <p>-${expense}</p>
              </div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
              New Transaction
            </h3>
            <form onSubmit={onSubmit}>
              <div className="form-group">
                <label htmlFor="text">Description</label>
                <input 
                  type="text" 
                  value={text} 
                  onChange={(e) => setText(e.target.value)} 
                  placeholder="Enter description..." 
                />
              </div>
              <div className="form-group">
                <label htmlFor="amount">
                  Amount <br/>
                  <small style={{fontWeight: 'normal', color: 'rgba(255,255,255,0.4)'}}>(negative - expense, positive - income)</small>
                </label>
                <input 
                  type="number" 
                  value={amount} 
                  onChange={(e) => setAmount(e.target.value)} 
                  placeholder="Enter amount..." 
                />
              </div>
              <button type="submit">Add Transaction</button>
            </form>
          </div>

        </div>

        <div className="glass-panel history-section">
          <h3>Recent Transactions</h3>
          {loading ? (
             <p style={{textAlign: 'center', color: 'var(--text-muted)'}}>Loading...</p>
          ) : (
            <ul className="transaction-list">
              {transactions.map(transaction => (
                <li key={transaction._id} className={`transaction-item ${transaction.amount < 0 ? 'minus' : 'plus'}`}>
                  <div className="transaction-info">
                    <span>{transaction.text}</span>
                    <span className="transaction-date">
                      {new Date(transaction.createdAt).toLocaleDateString(undefined, {
                        month: 'short', day: 'numeric', year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span className="transaction-amount">
                      {transaction.amount < 0 ? '-' : '+'}${Math.abs(transaction.amount)}
                    </span>
                    <button onClick={() => deleteTransaction(transaction._id)} className="delete-btn" aria-label="Delete">
                      ✕
                    </button>
                  </div>
                </li>
              ))}
              {transactions.length === 0 && (
                <p style={{textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem'}}>No transactions yet.</p>
              )}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
