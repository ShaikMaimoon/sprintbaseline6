import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { employees } from '../utils/sampleData';

const Employees = () => {
  const [employeeList] = useState(employees);

  return (
    <div data-testid="employees-page">
      <div className="page-header">
        <h1>Employees</h1>
        <button className="btn btn-primary" data-testid="add-employee-btn">
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Username</th>
                <th>Email</th>
                <th>Designation</th>
                <th>Hourly Labour Cost</th>
                <th>Client Billing Rate</th>
                <th>Status</th>
                <th>Joined Date</th>
              </tr>
            </thead>
            <tbody>
              {employeeList.map(emp => (
                <tr key={emp.id} data-testid={`employee-row-${emp.employee_id}`}>
                  <td>{emp.employee_id}</td>
                  <td style={{ fontWeight: '500' }}>{emp.username}</td>
                  <td>{emp.email}</td>
                  <td>{emp.designation}</td>
                  <td>${emp.hourly_cost}/h</td>
                  <td>${emp.billing_rate}/h</td>
                  <td>
                    <span className={`status-badge status-${emp.status.toLowerCase()}`}>
                      {emp.status}
                    </span>
                  </td>
                  <td>{emp.joined_date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <div className="pagination-info">
            Showing 1-{employeeList.length} of {employeeList.length}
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

export default Employees;