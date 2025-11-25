import React, { useState } from 'react';
import { Shield, Users, Database } from 'lucide-react';

const AdminManagement = () => {
  const [activeSection, setActiveSection] = useState('overview');

  return (
    <div data-testid="admin-page">
      <div className="page-header">
        <h1>Admin Management</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        <div 
          className="card" 
          style={{ cursor: 'pointer', borderLeft: '4px solid #2563eb' }}
          onClick={() => setActiveSection('roles')}
          data-testid="admin-roles-card"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Shield size={24} color="#2563eb" />
            </div>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>Roles</h3>
              <p style={{ fontSize: '13px', color: '#6b7280' }}>Manage user roles and permissions</p>
            </div>
          </div>
        </div>

        <div 
          className="card" 
          style={{ cursor: 'pointer', borderLeft: '4px solid #10b981' }}
          onClick={() => setActiveSection('users')}
          data-testid="admin-users-card"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#d1fae5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Users size={24} color="#10b981" />
            </div>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>Users</h3>
              <p style={{ fontSize: '13px', color: '#6b7280' }}>Manage system users and access</p>
            </div>
          </div>
        </div>

        <div 
          className="card" 
          style={{ cursor: 'pointer', borderLeft: '4px solid #f59e0b' }}
          onClick={() => setActiveSection('lookups')}
          data-testid="admin-lookups-card"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Database size={24} color="#f59e0b" />
            </div>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>Lookups</h3>
              <p style={{ fontSize: '13px', color: '#6b7280' }}>Manage system lookup values</p>
            </div>
          </div>
        </div>
      </div>

      {activeSection === 'overview' && (
        <div className="card">
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>Admin Overview</h2>
          <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: '1.6' }}>
            Select a section above to manage roles, users, or system lookups.
          </p>
        </div>
      )}

      {activeSection === 'roles' && (
        <div className="card">
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>Role Management</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Role Name</th>
                  <th>Description</th>
                  <th>Users</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ fontWeight: '500' }}>Admin</td>
                  <td>Full system access</td>
                  <td>5 users</td>
                  <td><span className="status-badge status-active">Active</span></td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '500' }}>Project Manager</td>
                  <td>Project and team management</td>
                  <td>8 users</td>
                  <td><span className="status-badge status-active">Active</span></td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '500' }}>Employee</td>
                  <td>Basic timesheet access</td>
                  <td>45 users</td>
                  <td><span className="status-badge status-active">Active</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSection === 'users' && (
        <div className="card">
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>User Management</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Last Login</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ fontWeight: '500' }}>Shatru Naik</td>
                  <td>shatru@company.com</td>
                  <td>Admin</td>
                  <td>2024-11-25 10:30</td>
                  <td><span className="status-badge status-active">Active</span></td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '500' }}>Ramesh Kumar</td>
                  <td>ramesh@company.com</td>
                  <td>Project Manager</td>
                  <td>2024-11-25 09:15</td>
                  <td><span className="status-badge status-active">Active</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSection === 'lookups' && (
        <div className="card">
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>System Lookups</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Lookup Type</th>
                  <th>Values</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ fontWeight: '500' }}>Project Status</td>
                  <td>Active, Completed, On Hold, Cancelled</td>
                  <td>Available project statuses</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '500' }}>Task Priority</td>
                  <td>High, Medium, Low</td>
                  <td>Task priority levels</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '500' }}>Sprint Status</td>
                  <td>Active, Locked, Completed</td>
                  <td>Sprint lifecycle statuses</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminManagement;