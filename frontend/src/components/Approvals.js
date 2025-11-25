import React, { useState } from 'react';
import { CheckCircle, XCircle, Eye } from 'lucide-react';
import { timeEntries, sprintRequests, projects } from '../utils/sampleData';

const Approvals = () => {
  const [activeTab, setActiveTab] = useState('timesheet');
  const [timesheetEntries] = useState(timeEntries);
  const [sprintReqs] = useState(sprintRequests);

  const pendingTimesheets = timesheetEntries.filter(e => e.status === 'Pending');

  return (
    <div data-testid="approvals-page">
      <div className="page-header">
        <h1>Approvals</h1>
      </div>

      <div className="tabs">
        <div
          className={`tab ${activeTab === 'timesheet' ? 'active' : ''}`}
          onClick={() => setActiveTab('timesheet')}
          data-testid="tab-timesheet"
        >
          Timesheet Approvals ({pendingTimesheets.length})
        </div>
        <div
          className={`tab ${activeTab === 'sprint' ? 'active' : ''}`}
          onClick={() => setActiveTab('sprint')}
          data-testid="tab-sprint"
        >
          Sprint Request Approvals ({sprintReqs.filter(r => r.status === 'Pending').length})
        </div>
      </div>

      {activeTab === 'timesheet' && (
        <div className="card" style={{ padding: 0 }}>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Project</th>
                  <th>Task</th>
                  <th>Date</th>
                  <th>Hours</th>
                  <th>Billing Amount</th>
                  <th>Cost to Company</th>
                  <th>Status</th>
                  <th>Submitted On</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingTimesheets.map(entry => {
                  const project = projects.find(p => p.project_id === entry.project_id);
                  const billingRate = 180; // Would come from member data
                  const costRate = 120;
                  const billingAmount = entry.hours * billingRate;
                  const costAmount = entry.hours * costRate;
                  
                  return (
                    <tr key={entry.id} data-testid={`timesheet-approval-${entry.id}`}>
                      <td style={{ fontWeight: '500' }}>{entry.employee}</td>
                      <td>{project?.project_name || entry.project_id}</td>
                      <td>{entry.task_id}</td>
                      <td>{entry.date}</td>
                      <td style={{ fontWeight: '600' }}>{entry.hours}h</td>
                      <td style={{ color: '#10b981', fontWeight: '500' }}>${billingAmount}</td>
                      <td style={{ color: '#f59e0b', fontWeight: '500' }}>${costAmount}</td>
                      <td>
                        <span className="status-badge status-pending">
                          {entry.status}
                        </span>
                      </td>
                      <td>{entry.submitted_on}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button className="btn btn-success" style={{ padding: '6px 12px', fontSize: '13px' }} data-testid={`approve-timesheet-${entry.id}`}>
                            <CheckCircle size={14} />
                            Approve
                          </button>
                          <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '13px' }}>
                            <XCircle size={14} />
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'sprint' && (
        <div className="card" style={{ padding: 0 }}>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Request ID</th>
                  <th>Sprint Name</th>
                  <th>Project</th>
                  <th>Requested By</th>
                  <th>Pending Tasks</th>
                  <th>Reason</th>
                  <th>Submitted On</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sprintReqs.map(req => {
                  const project = projects.find(p => p.project_id === req.project_id);
                  
                  return (
                    <tr key={req.id} data-testid={`sprint-request-${req.id}`}>
                      <td style={{ fontWeight: '500' }}>{req.id}</td>
                      <td>{req.sprint_name}</td>
                      <td>{project?.project_name || req.project_id}</td>
                      <td>{req.requested_by}</td>
                      <td style={{ fontWeight: '600' }}>{req.pending_tasks.length} tasks</td>
                      <td style={{ fontSize: '13px', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {req.reason}
                      </td>
                      <td>{req.submitted_on}</td>
                      <td>
                        <span className={`status-badge status-${req.status.toLowerCase()}`}>
                          {req.status}
                        </span>
                      </td>
                      <td>
                        {req.status === 'Pending' ? (
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button className="btn btn-success" style={{ padding: '6px 12px', fontSize: '13px' }} data-testid={`approve-sprint-${req.id}`}>
                              <CheckCircle size={14} />
                              Approve
                            </button>
                            <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '13px' }}>
                              <XCircle size={14} />
                              Reject
                            </button>
                          </div>
                        ) : (
                          <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '13px' }}>
                            <Eye size={14} />
                            View
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Approvals;
