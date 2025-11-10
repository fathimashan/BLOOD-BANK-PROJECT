import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function DonorList() {
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    fetchDonors();
  }, []);

  async function fetchDonors() {
    try {
      const res = await axios.get('http://localhost:5000/donors');
      setDonors(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch donors');
    }
  }

  return (
    <div>
      {donors.length === 0 ? (
        <p className="error-message">No donors registered yet.</p>
      ) : (
        <ul className="donor-list">
          {donors.map(d => (
            <li key={d.id}>
              <span className="donor-name">{d.name}</span>
              <span className="blood-type">{d.blood_type}</span>
              <span className="donor-city">{d.city || 'N/A'}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
