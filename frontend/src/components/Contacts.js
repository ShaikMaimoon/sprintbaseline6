import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { contacts } from '../utils/sampleData';

const Contacts = () => {
  const [contactList] = useState(contacts);

  return (
    <div data-testid="contacts-page">
      <div className="page-header">
        <h1>Contacts</h1>
        <button className="btn btn-primary" data-testid="add-contact-btn">
          <Plus size={18} />
          Add Contact
        </button>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Contact ID</th>
                <th>Contact Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Client</th>
                <th>Designation</th>
                <th>Created On</th>
              </tr>
            </thead>
            <tbody>
              {contactList.map(contact => (
                <tr key={contact.id} data-testid={`contact-row-${contact.contact_id}`}>
                  <td>{contact.contact_id}</td>
                  <td style={{ fontWeight: '500' }}>{contact.contact_name}</td>
                  <td>{contact.email}</td>
                  <td>{contact.phone}</td>
                  <td>{contact.client}</td>
                  <td>{contact.designation}</td>
                  <td>{contact.created_on}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <div className="pagination-info">
            Showing 1-{contactList.length} of {contactList.length}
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

export default Contacts;