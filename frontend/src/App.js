import React from 'react';
import DonorList from './components/DonorList';
import RegisterForm from './components/RegisterForm';
import RequestForm from './components/RequestForm';
import RequestList from './components/RequestList';
import InventoryView from './components/InventoryView';
import './styles.css';

export default function App() {
  return (
    <div>
      <header className="header">
        <h1>Blood Bank Management System</h1>
      </header>
      <div className="container">
        <div className="grid">
          <div>
            <div className="card">
              <h2>Donor Registry</h2>
              <DonorList />
            </div>
            <div className="card">
              <h2>Register as Donor</h2>
              <RegisterForm />
            </div>
          </div>
          <div>
            <div className="card">
              <h2>Blood Requests</h2>
              <RequestForm />
              <RequestList />
            </div>
            <div className="card">
              <h2>Current Inventory</h2>
              <InventoryView />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
