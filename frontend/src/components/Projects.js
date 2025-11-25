import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Download, Upload, FileText } from 'lucide-react';
import { projects as sampleProjects } from '../utils/sampleData';

const Projects = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState(sampleProjects);
  const [filters, setFilters] = useState({
    projectId: '',
    projectName: '',
    client: '',
    status: ''
  });

  const filteredProjects = projects.filter(project => {
    return (
      (!filters.projectId || project.project_id.toLowerCase().includes(filters.projectId.toLowerCase())) &&
      (!filters.projectName || project.project_name.toLowerCase().includes(filters.projectName.toLowerCase())) &&
      (!filters.client || project.client.toLowerCase().includes(filters.client.toLowerCase())) &&
      (!filters.status || project.status === filters.status)
    );
  });

  return (
    <div data-testid="projects-page">
      <div className="page-header">
        <h1>Project Management</h1>
        <button className="btn btn-primary" data-testid="add-project-btn">
          <Plus size={18} />
          Add Project
        </button>
      </div>

      <div className="filters">
        <div className="filter-group">
          <label>Project ID</label>
          <input 
            type="text" 
            placeholder="Filter by ID"
            value={filters.projectId}
            onChange={(e) => setFilters({...filters, projectId: e.target.value})}
          />
        </div>
        <div className="filter-group">
          <label>Project Name</label>
          <input 
            type="text" 
            placeholder="Filter by name"
            value={filters.projectName}
            onChange={(e) => setFilters({...filters, projectName: e.target.value})}
          />
        </div>
        <div className="filter-group">
          <label>Client</label>
          <input 
            type="text" 
            placeholder="Filter by client"
            value={filters.client}
            onChange={(e) => setFilters({...filters, client: e.target.value})}
          />
        </div>
        <div className="filter-group">
          <label>Status</label>
          <select 
            value={filters.status}
            onChange={(e) => setFilters({...filters, status: e.target.value})}
          >
            <option value="">All</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="On Hold">On Hold</option>
          </select>
        </div>
        <div className="filter-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
          <button className="btn btn-secondary" onClick={() => setFilters({ projectId: '', projectName: '', client: '', status: '' })}>
            Clear Filters
          </button>
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div style={{ padding: '16px', display: 'flex', justifyContent: 'flex-end', gap: '8px', borderBottom: '1px solid #e5e7eb' }}>
          <button className="btn btn-secondary" style={{ padding: '8px 12px' }}>
            <Download size={16} />
          </button>
          <button className="btn btn-secondary" style={{ padding: '8px 12px' }}>
            <FileText size={16} />
          </button>
          <button className="btn btn-secondary" style={{ padding: '8px 12px' }}>
            <Upload size={16} />
          </button>
        </div>
        
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Project ID</th>
                <th>Project Name</th>
                <th>Client</th>
                <th>Status</th>
                <th>Contact</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Created By</th>
                <th>Created On</th>
                <th>Updated By</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map(project => (
                <tr 
                  key={project.id} 
                  className="clickable-row"
                  onClick={() => navigate(`/projects/${project.project_id}`)}
                  data-testid={`project-row-${project.project_id}`}
                >
                  <td>{project.project_id}</td>
                  <td style={{ fontWeight: '500', color: '#2563eb' }}>{project.project_name}</td>
                  <td>{project.client}</td>
                  <td>
                    <span className={`status-badge status-${project.status.toLowerCase().replace(' ', '-')}`}>
                      {project.status}
                    </span>
                  </td>
                  <td>{project.contact}</td>
                  <td>{project.start_date}</td>
                  <td>{project.end_date}</td>
                  <td>{project.created_by}</td>
                  <td>{project.created_on}</td>
                  <td>{project.updated_by}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <div className="pagination-info">
            Showing 1-{filteredProjects.length} of {filteredProjects.length}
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

export default Projects;
