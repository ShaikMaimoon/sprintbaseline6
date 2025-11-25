import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Clock, 
  CheckSquare, 
  FolderKanban,
  Users, 
  UserCircle, 
  Briefcase,
  FileText,
  Settings,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedMenus, setExpandedMenus] = useState({ reports: false, admin: false });

  const toggleMenu = (menu) => {
    setExpandedMenus(prev => ({ ...prev, [menu]: !prev[menu] }));
  };

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div className="layout-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <Clock size={24} />
            TimeTracker
          </div>
        </div>
        
        <nav className="sidebar-nav">
          <Link to="/dashboard" className={`nav-item ${isActive('/dashboard') ? 'active' : ''}`}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>
          
          <Link to="/track" className={`nav-item ${isActive('/track') ? 'active' : ''}`}>
            <Clock size={20} />
            <span>Track</span>
          </Link>
          
          <Link to="/approvals" className={`nav-item ${isActive('/approvals') ? 'active' : ''}`}>
            <CheckSquare size={20} />
            <span>Approvals</span>
          </Link>
          
          <Link to="/projects" className={`nav-item ${isActive('/projects') ? 'active' : ''}`}>
            <FolderKanban size={20} />
            <span>Projects</span>
          </Link>
          
          <Link to="/clients" className={`nav-item ${isActive('/clients') ? 'active' : ''}`}>
            <Briefcase size={20} />
            <span>Clients</span>
          </Link>
          
          <Link to="/contacts" className={`nav-item ${isActive('/contacts') ? 'active' : ''}`}>
            <UserCircle size={20} />
            <span>Contacts</span>
          </Link>
          
          <Link to="/employees" className={`nav-item ${isActive('/employees') ? 'active' : ''}`}>
            <Users size={20} />
            <span>Employees</span>
          </Link>
          
          <div className="nav-item nav-item-expandable" onClick={() => toggleMenu('reports')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <FileText size={20} />
              <span>Reports</span>
            </div>
            {expandedMenus.reports ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </div>
          {expandedMenus.reports && (
            <div className="nav-subitems">
              <div className="nav-subitem" onClick={() => navigate('/reports')}>Project Reports</div>
              <div className="nav-subitem" onClick={() => navigate('/reports')}>Timesheet Reports</div>
              <div className="nav-subitem" onClick={() => navigate('/reports')}>Employee Productivity</div>
              <div className="nav-subitem" onClick={() => navigate('/reports')}>Budget Reports</div>
              <div className="nav-subitem" onClick={() => navigate('/reports')}>Sprint Performance</div>
              <div className="nav-subitem" onClick={() => navigate('/reports')}>Variance Analysis</div>
              <div className="nav-subitem" onClick={() => navigate('/reports')}>Earned Value Reports</div>
            </div>
          )}
          
          <div className="nav-item nav-item-expandable" onClick={() => toggleMenu('admin')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Settings size={20} />
              <span>Admin Manage...</span>
            </div>
            {expandedMenus.admin ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </div>
          {expandedMenus.admin && (
            <div className="nav-subitems">
              <div className="nav-subitem" onClick={() => navigate('/admin/roles')}>Roles</div>
              <div className="nav-subitem" onClick={() => navigate('/admin/users')}>Users</div>
              <div className="nav-subitem" onClick={() => navigate('/admin/lookups')}>Lookups</div>
            </div>
          )}
        </nav>
      </aside>
      
      <main className="main-content">
        <div className="top-bar">
          <div className="page-title">
            {location.pathname === '/' || location.pathname === '/dashboard' ? 'Dashboard' :
             location.pathname === '/track' ? 'Track Time' :
             location.pathname === '/approvals' ? 'Approvals' :
             location.pathname === '/projects' ? 'Project Management' :
             location.pathname.startsWith('/projects/') ? 'Project Details' :
             location.pathname === '/clients' ? 'Clients' :
             location.pathname === '/contacts' ? 'Contacts' :
             location.pathname === '/employees' ? 'Employees' :
             location.pathname === '/reports' ? 'Reports' :
             location.pathname.startsWith('/admin') ? 'Admin Management' : ''}
          </div>
          <div className="top-bar-right">
            <div className="user-info">
              <div className="user-avatar">SN</div>
              <span className="user-name">Shatru Naik</span>
            </div>
            <button className="btn-logout" data-testid="logout-btn">Log Out</button>
          </div>
        </div>
        
        <div className="content-area">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;