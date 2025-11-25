import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { clients } from '../utils/sampleData';

const Clients = () => {
  const [clientList] = useState(clients);

  return (
    <div data-testid="clients-page">
      <div className="page-header">
        <h1>Clients</h1>
        <button className="btn btn-primary" data-testid="add-client-btn">
          <Plus size={18} />
          Add Client
        </button>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Client ID</th>
                <th>Client Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Created By</th>
                <th>Created On</th>
              </tr>
            </thead>
            <tbody>
              {clientList.map(client => (
                <tr key={client.id} data-testid={`client-row-${client.client_id}`}>
                  <td>{client.client_id}</td>
                  <td style={{ fontWeight: '500', color: '#2563eb' }}>{client.client_name}</td>
                  <td>{client.email}</td>
                  <td>{client.phone}</td>
                  <td>
                    <span className={`status-badge status-${client.status.toLowerCase()}`}>
                      {client.status}
                    </span>
                  </td>
                  <td>{client.created_by}</td>
                  <td>{client.created_on}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <div className="pagination-info">
            Showing 1-{clientList.length} of {clientList.length}
          </div>
          <div className="pagination-controls">
            <button className="pagination-btn" disabled>&lt;&lt;</button>
            <button className="pagination-btn" disabled>&lt;</button>
            <span style={{ padding: '0 12px', fontSize: '14px' }}>Page 1 of 1</span>
            <button className="pagination-btn" disabled>&gt;</button>
            <button className="pagination-btn" disabled>&gt;&gt;</button>
            <select className="pagination-btn" style={{ marginLeft: '8px' }}>
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clients;