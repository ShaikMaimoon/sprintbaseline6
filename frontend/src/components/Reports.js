import React from 'react';
import { FileText, TrendingUp, Users, DollarSign, Calendar, BarChart3 } from 'lucide-react';

const Reports = () => {
  const reportCards = [
    { title: 'Project Reports', description: 'Comprehensive project status and metrics', icon: FileText, color: '#2563eb' },
    { title: 'Timesheet Reports', description: 'Employee time tracking and utilization', icon: Calendar, color: '#10b981' },
    { title: 'Employee Productivity', description: 'Individual and team productivity analysis', icon: Users, color: '#f59e0b' },
    { title: 'Budget Reports', description: 'Budget allocation and spending analysis', icon: DollarSign, color: '#8b5cf6' },
    { title: 'Sprint Performance', description: 'Sprint velocity and completion metrics', icon: TrendingUp, color: '#ec4899' },
    { title: 'Variance Analysis', description: 'Planned vs actual performance analysis', icon: BarChart3, color: '#06b6d4' },
    { title: 'Earned Value Reports', description: 'EVM metrics and project health indicators', icon: TrendingUp, color: '#84cc16' }
  ];

  return (
    <div data-testid="reports-page">
      <div className="page-header">
        <h1>Reports</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        {reportCards.map((report, idx) => {
          const Icon = report.icon;
          return (
            <div 
              key={idx} 
              className="card" 
              style={{ 
                cursor: 'pointer',
                transition: 'all 0.2s',
                border: '2px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = report.color;
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
              data-testid={`report-card-${idx}`}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div 
                  style={{ 
                    width: '48px', 
                    height: '48px', 
                    borderRadius: '12px', 
                    background: `${report.color}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Icon size={24} color={report.color} />
                </div>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: '#111827' }}>
                    {report.title}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: '1.5' }}>
                    {report.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Reports;