import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { TrendingUp, Users, FolderKanban, Clock, DollarSign, Activity } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProjects: 15,
    activeProjects: 8,
    totalEmployees: 45,
    totalClients: 12,
    hoursTracked: 1248,
    pendingApprovals: 23,
    budgetUtilization: 68,
    onTrackProjects: 6
  });

  return (
    <div data-testid="dashboard-page">
      <div className="page-header">
        <h1>Dashboard Overview</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card" style={{ borderLeftColor: '#2563eb' }}>
          <div className="stat-label">Total Projects</div>
          <div className="stat-value">{stats.totalProjects}</div>
          <div className="stat-change">↑ 12% from last month</div>
        </div>

        <div className="stat-card" style={{ borderLeftColor: '#10b981' }}>
          <div className="stat-label">Active Projects</div>
          <div className="stat-value">{stats.activeProjects}</div>
          <div className="stat-change">Currently running</div>
        </div>

        <div className="stat-card" style={{ borderLeftColor: '#f59e0b' }}>
          <div className="stat-label">Total Employees</div>
          <div className="stat-value">{stats.totalEmployees}</div>
          <div className="stat-change">Across all projects</div>
        </div>

        <div className="stat-card" style={{ borderLeftColor: '#8b5cf6' }}>
          <div className="stat-label">Total Clients</div>
          <div className="stat-value">{stats.totalClients}</div>
          <div className="stat-change">Active partnerships</div>
        </div>

        <div className="stat-card" style={{ borderLeftColor: '#ec4899' }}>
          <div className="stat-label">Hours Tracked (This Month)</div>
          <div className="stat-value">{stats.hoursTracked}h</div>
          <div className="stat-change">↑ 8% from last month</div>
        </div>

        <div className="stat-card" style={{ borderLeftColor: '#ef4444' }}>
          <div className="stat-label">Pending Approvals</div>
          <div className="stat-value">{stats.pendingApprovals}</div>
          <div className="stat-change">Requires attention</div>
        </div>

        <div className="stat-card" style={{ borderLeftColor: '#06b6d4' }}>
          <div className="stat-label">Budget Utilization</div>
          <div className="stat-value">{stats.budgetUtilization}%</div>
          <div className="stat-change">On track</div>
        </div>

        <div className="stat-card" style={{ borderLeftColor: '#84cc16' }}>
          <div className="stat-label">On-Track Projects</div>
          <div className="stat-value">{stats.onTrackProjects} / {stats.activeProjects}</div>
          <div className="stat-change">Meeting deadlines</div>
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>Recent Activity</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ padding: '12px', background: '#f9fafb', borderRadius: '8px', borderLeft: '3px solid #2563eb' }}>
            <div style={{ fontWeight: '500', marginBottom: '4px' }}>New project "HRMS Implementation" created</div>
            <div style={{ fontSize: '13px', color: '#6b7280' }}>2 hours ago • by Shatru Naik</div>
          </div>
          <div style={{ padding: '12px', background: '#f9fafb', borderRadius: '8px', borderLeft: '3px solid #10b981' }}>
            <div style={{ fontWeight: '500', marginBottom: '4px' }}>Sprint 2 completed for "E-commerce Platform"</div>
            <div style={{ fontSize: '13px', color: '#6b7280' }}>5 hours ago • by Ramesh Kumar</div>
          </div>
          <div style={{ padding: '12px', background: '#f9fafb', borderRadius: '8px', borderLeft: '3px solid #f59e0b' }}>
            <div style={{ fontWeight: '500', marginBottom: '4px' }}>15 timesheets pending approval</div>
            <div style={{ fontSize: '13px', color: '#6b7280' }}>1 day ago</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
