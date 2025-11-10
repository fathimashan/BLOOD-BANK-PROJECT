import React, { useEffect, useState } from 'react';
import axios from 'axios';

function RequestList() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await axios.get('http://localhost:5000/requests');
      setRequests(res.data);
    } catch (err) {
      console.error('Failed to fetch requests:', err);
    }
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'approved': return 'status-approved';
      case 'rejected': return 'status-rejected';
      default: return 'status-pending';
    }
  };

  return (
    <div className="request-list">
      <h3>Blood Requests</h3>
      {requests.length === 0 ? (
        <p>No blood requests found.</p>
      ) : (
        <div className="request-grid">
          {requests.map(request => (
            <div key={request.id} className="request-card">
              <div className="request-header">
                <span className="blood-type">{request.blood_type}</span>
                <span className={`status ${getStatusClass(request.status)}`}>
                  {request.status}
                </span>
              </div>
              <div className="request-body">
                <p><strong>Hospital:</strong> {request.hospital}</p>
                <p><strong>Units:</strong> {request.amount}</p>
                <p><strong>Requested:</strong> {request.created_at}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RequestList;