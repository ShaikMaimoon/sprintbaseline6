import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Plus, AlertCircle } from 'lucide-react';
import { 
  projects as sampleProjects,
  tasks as sampleTasks,
  members as sampleMembers,
  baselines as sampleBaselines,
  sprints as sampleSprints,
  sprintRequests as sampleSprintRequests,
  actualHours,
  monthlyBudget
} from '../utils/sampleData';

const ProjectDetail = () => {
  const { projectId } = useParams();
  const [activeTab, setActiveTab] = useState('tasks');
  
  const project = sampleProjects.find(p => p.project_id === projectId);
  const projectTasks = sampleTasks[projectId] || [];
  const projectMembers = sampleMembers[projectId] || [];
  const projectBaselines = sampleBaselines[projectId] || [];
  const projectSprints = sampleSprints[projectId] || [];
  const budgetData = monthlyBudget[projectId] || [];

  if (!project) {
    return <div>Project not found</div>;
  }

  const tabs = [
    { id: 'tasks', label: 'Tasks' },
    { id: 'members', label: 'Members' },
    { id: 'baseline', label: 'Baseline' },
    { id: 'sprints', label: 'Sprints' },
    { id: 'variance', label: 'Variance' },
    { id: 'budget', label: 'Budget' },
    { id: 'evm', label: 'EVM' },
    { id: 'cost', label: 'Cost Analysis' }
  ];

  return (
    <div data-testid="project-detail-page">
      <div className="page-header">
        <div>
          <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>
            {project.project_id}
          </div>
          <h1>{project.project_name}</h1>
          <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>
            {project.client} • {project.start_date} to {project.end_date}
          </div>
        </div>
        <span className={`status-badge status-${project.status.toLowerCase()}`}>
          {project.status}
        </span>
      </div>

      <div className="tabs">
        {tabs.map(tab => (
          <div
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
            data-testid={`tab-${tab.id}`}
          >
            {tab.label}
          </div>
        ))}
      </div>

      {activeTab === 'tasks' && <TasksTab tasks={projectTasks} projectId={projectId} members={projectMembers} />}
      {activeTab === 'members' && <MembersTab members={projectMembers} projectId={projectId} />}
      {activeTab === 'baseline' && <BaselineTab baselines={projectBaselines} tasks={projectTasks} />}
      {activeTab === 'sprints' && <SprintsTab sprints={projectSprints} projectId={projectId} />}
      {activeTab === 'variance' && <VarianceTab tasks={projectTasks} baselines={projectBaselines} />}
      {activeTab === 'budget' && <BudgetTab project={project} budgetData={budgetData} />}
      {activeTab === 'evm' && <EVMTab budgetData={budgetData} />}
      {activeTab === 'cost' && <CostAnalysisTab tasks={projectTasks} members={projectMembers} />}
    </div>
  );
};

// Tasks Tab
const TasksTab = ({ tasks, projectId, members }) => {
  return (
    <div>
      <div className="page-header">
        <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Tasks</h2>
        <button className="btn btn-primary" data-testid="add-task-btn">
          <Plus size={18} />
          Add Task
        </button>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Task ID</th>
                <th>Task Name</th>
                <th>Estimated Hours</th>
                <th>Cost Per Hour</th>
                <th>Estimated Cost</th>
                <th>Status</th>
                <th>Assigned To</th>
                <th>Priority</th>
                <th>Created By</th>
                <th>Updated By</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(task => (
                <tr key={task.id} data-testid={`task-row-${task.task_id}`}>
                  <td>{task.task_id}</td>
                  <td style={{ fontWeight: '500' }}>{task.task_name}</td>
                  <td>{task.estimated_hours}h</td>
                  <td>${task.cost_per_hour}/h</td>
                  <td>${task.estimated_cost.toLocaleString()}</td>
                  <td>
                    <span className={`status-badge status-${task.status.toLowerCase()}`}>
                      {task.status}
                    </span>
                  </td>
                  <td>{task.assigned_to}</td>
                  <td>
                    <span className={`status-badge ${task.priority === 'High' ? 'status-pending' : task.priority === 'Medium' ? 'status-active' : 'status-completed'}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td>{task.created_by}</td>
                  <td>{task.updated_by}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Members Tab
const MembersTab = ({ members, projectId }) => {
  return (
    <div>
      <div className="page-header">
        <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Project Members</h2>
        <button className="btn btn-primary" data-testid="add-member-btn">
          <Plus size={18} />
          Add Member
        </button>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Username</th>
                <th>Email</th>
                <th>Designation</th>
                <th>Role</th>
                <th>Hourly Cost Rate</th>
                <th>Client Billing Rate</th>
                <th>Allocation %</th>
                <th>Status</th>
                <th>Assigned Date</th>
                <th>Assigned By</th>
              </tr>
            </thead>
            <tbody>
              {members.map(member => (
                <tr key={member.id} data-testid={`member-row-${member.username}`}>
                  <td style={{ fontWeight: '500' }}>{member.username}</td>
                  <td>{member.email}</td>
                  <td>{member.designation}</td>
                  <td>{member.role}</td>
                  <td>${member.hourly_cost_rate}/h</td>
                  <td>${member.client_billing_rate}/h</td>
                  <td>{member.allocation_percent}%</td>
                  <td>
                    <span className={`status-badge status-${member.status.toLowerCase()}`}>
                      {member.status}
                    </span>
                  </td>
                  <td>{member.assigned_date}</td>
                  <td>{member.assigned_by}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Baseline Tab
const BaselineTab = ({ baselines, tasks }) => {
  const baseline = baselines[0];

  return (
    <div>
      <div className="page-header">
        <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Project Baseline</h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-secondary">Create Baseline</button>
          <button className="btn btn-primary">Create NEW Baseline</button>
        </div>
      </div>

      {baseline ? (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-label">Baseline Name</div>
              <div className="stat-value" style={{ fontSize: '20px' }}>{baseline.baseline_name}</div>
              <div className="stat-change">Created on {baseline.created_on}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Total Estimated Hours</div>
              <div className="stat-value" style={{ fontSize: '20px' }}>{baseline.total_hours}h</div>
              <div className="stat-change">Across {baseline.total_tasks} tasks</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Total Estimated Cost</div>
              <div className="stat-value" style={{ fontSize: '20px' }}>${baseline.total_cost.toLocaleString()}</div>
              <div className="stat-change">Budget allocation</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Created By</div>
              <div className="stat-value" style={{ fontSize: '20px' }}>{baseline.created_by}</div>
              <div className="stat-change">Project Manager</div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Baseline Tasks</h3>
            <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '20px' }}>
              {baseline.notes}
            </p>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Task ID</th>
                    <th>Task Name</th>
                    <th>Planned Hours</th>
                    <th>Planned Cost</th>
                    <th>Assigned Member</th>
                  </tr>
                </thead>
                <tbody>
                  {baseline.tasks.map((task, idx) => (
                    <tr key={idx}>
                      <td>{task.task_id}</td>
                      <td>{task.task_name}</td>
                      <td>{task.planned_hours}h</td>
                      <td>${task.planned_cost.toLocaleString()}</td>
                      <td>{task.assigned_member}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <div className="empty-state">
          <h3>No Baseline Created</h3>
          <p>Create a baseline to track project planning and progress</p>
        </div>
      )}
    </div>
  );
};

// Sprints Tab
const SprintsTab = ({ sprints, projectId }) => {
  return (
    <div>
      <div className="page-header">
        <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Project Sprints</h2>
        <button className="btn btn-primary">Create Next Sprint</button>
      </div>

      {sprints.map(sprint => (
        <div key={sprint.id} className="card" data-testid={`sprint-${sprint.sprint_name.toLowerCase().replace(' ', '-')}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
                {sprint.sprint_name}
                {sprint.status === 'Locked' && (
                  <span className="status-badge status-locked" style={{ marginLeft: '12px' }}>LOCKED</span>
                )}
                {sprint.status === 'Active' && (
                  <span className="status-badge status-active" style={{ marginLeft: '12px' }}>ACTIVE</span>
                )}
              </h3>
              <div style={{ fontSize: '14px', color: '#6b7280' }}>
                {sprint.start_date} to {sprint.end_date}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              {sprint.status === 'Active' && (
                <button className="btn btn-secondary">Assign Tasks</button>
              )}
              {sprint.status === 'Locked' && (
                <button className="btn btn-danger">Raise Request</button>
              )}
            </div>
          </div>

          {sprint.carried_tasks && sprint.carried_tasks.length > 0 && (
            <div style={{ background: '#dbeafe', padding: '16px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #93c5fd' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <AlertCircle size={18} color="#1e40af" />
                <h4 style={{ fontSize: '15px', fontWeight: '600', color: '#1e40af' }}>
                  Carried-Forward Tasks from {sprint.carried_tasks[0].original_sprint}
                </h4>
              </div>
              <div style={{ fontSize: '14px', color: '#1e40af', marginBottom: '12px' }}>
                Request Approved — Pending Tasks Moved to {sprint.sprint_name}
              </div>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Task ID</th>
                      <th>Task Name</th>
                      <th>Planned Hours</th>
                      <th>Assigned Member</th>
                      <th>Reason</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sprint.carried_tasks.map((task, idx) => (
                      <tr key={idx}>
                        <td>{task.task_id}</td>
                        <td>{task.task_name}</td>
                        <td>{task.planned_hours}h</td>
                        <td>{task.assigned_member}</td>
                        <td style={{ fontSize: '13px', color: '#6b7280' }}>{task.reason}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Task ID</th>
                  <th>Task Name</th>
                  <th>Planned Hours</th>
                  <th>Assigned Member</th>
                </tr>
              </thead>
              <tbody>
                {sprint.tasks.map((task, idx) => (
                  <tr key={idx}>
                    <td>{task.task_id}</td>
                    <td>{task.task_name}</td>
                    <td>{task.planned_hours}h</td>
                    <td>{task.assigned_member}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
};

// Variance Tab
const VarianceTab = ({ tasks, baselines }) => {
  const baseline = baselines[0];
  
  const varianceData = baseline ? baseline.tasks.map(baselineTask => {
    const actual = actualHours[baselineTask.task_id] || 0;
    const actualCost = actual * (baselineTask.planned_cost / baselineTask.planned_hours);
    const varianceHours = actual - baselineTask.planned_hours;
    const varianceCost = actualCost - baselineTask.planned_cost;
    const variancePercent = baselineTask.planned_hours > 0 ? ((varianceHours / baselineTask.planned_hours) * 100).toFixed(1) : 0;
    
    return {
      ...baselineTask,
      actual_hours: actual,
      actual_cost: actualCost,
      variance_hours: varianceHours,
      variance_cost: varianceCost,
      variance_percent: variancePercent
    };
  }) : [];

  const totalPlannedHours = varianceData.reduce((sum, t) => sum + t.planned_hours, 0);
  const totalActualHours = varianceData.reduce((sum, t) => sum + t.actual_hours, 0);
  const totalPlannedCost = varianceData.reduce((sum, t) => sum + t.planned_cost, 0);
  const totalActualCost = varianceData.reduce((sum, t) => sum + t.actual_cost, 0);

  return (
    <div>
      <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>Variance Analysis</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Planned Hours</div>
          <div className="stat-value" style={{ fontSize: '20px' }}>{totalPlannedHours}h</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Actual Hours</div>
          <div className="stat-value" style={{ fontSize: '20px' }}>{totalActualHours}h</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Variance (Hours)</div>
          <div className="stat-value" style={{ fontSize: '20px', color: totalActualHours > totalPlannedHours ? '#ef4444' : '#10b981' }}>
            {totalActualHours > totalPlannedHours ? '+' : ''}{(totalActualHours - totalPlannedHours).toFixed(0)}h
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Variance (%)</div>
          <div className="stat-value" style={{ fontSize: '20px', color: totalActualHours > totalPlannedHours ? '#ef4444' : '#10b981' }}>
            {((totalActualHours - totalPlannedHours) / totalPlannedHours * 100).toFixed(1)}%
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Task ID</th>
                <th>Task Name</th>
                <th>Planned Hours</th>
                <th>Actual Hours</th>
                <th>Planned Cost</th>
                <th>Actual Cost</th>
                <th>Variance (Hours)</th>
                <th>Variance ($)</th>
                <th>Variance %</th>
              </tr>
            </thead>
            <tbody>
              {varianceData.map((task, idx) => (
                <tr key={idx}>
                  <td>{task.task_id}</td>
                  <td>{task.task_name}</td>
                  <td>{task.planned_hours}h</td>
                  <td>{task.actual_hours}h</td>
                  <td>${task.planned_cost.toLocaleString()}</td>
                  <td>${task.actual_cost.toFixed(0)}</td>
                  <td style={{ color: task.variance_hours > 0 ? '#ef4444' : '#10b981', fontWeight: '500' }}>
                    {task.variance_hours > 0 ? '+' : ''}{task.variance_hours}h
                  </td>
                  <td style={{ color: task.variance_cost > 0 ? '#ef4444' : '#10b981', fontWeight: '500' }}>
                    {task.variance_cost > 0 ? '+' : ''}${task.variance_cost.toFixed(0)}
                  </td>
                  <td style={{ color: task.variance_hours > 0 ? '#ef4444' : '#10b981', fontWeight: '500' }}>
                    {task.variance_percent > 0 ? '+' : ''}{task.variance_percent}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Budget Tab
const BudgetTab = ({ project, budgetData }) => {
  return (
    <div>
      <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>Project Budget</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Contract Budget</div>
          <div className="stat-value">${project.contract_budget.toLocaleString()}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Estimated Hours</div>
          <div className="stat-value">{project.estimated_hours}h</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Client Billing Rate</div>
          <div className="stat-value">${project.client_billing_rate}/h</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Profit Margin</div>
          <div className="stat-value">{project.profit_margin}%</div>
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th>Planned Hours</th>
                <th>Planned Budget (PV)</th>
                <th>Actual Hours</th>
                <th>Actual Cost (AC)</th>
                <th>Earned Value (EV)</th>
                <th>CV (EV - AC)</th>
                <th>SV (EV - PV)</th>
                <th>CPI</th>
                <th>SPI</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {budgetData.map((month, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: '500' }}>{month.month}</td>
                  <td>{month.planned_hours}h</td>
                  <td>${month.planned_budget.toLocaleString()}</td>
                  <td>{month.actual_hours > 0 ? `${month.actual_hours}h` : '-'}</td>
                  <td>{month.actual_cost > 0 ? `$${month.actual_cost.toLocaleString()}` : '-'}</td>
                  <td>{month.earned_value > 0 ? `$${month.earned_value.toLocaleString()}` : '-'}</td>
                  <td style={{ color: month.cv < 0 ? '#ef4444' : month.cv > 0 ? '#10b981' : '#6b7280', fontWeight: '500' }}>
                    {month.cv !== 0 ? `$${month.cv.toLocaleString()}` : '-'}
                  </td>
                  <td style={{ color: month.sv < 0 ? '#ef4444' : month.sv > 0 ? '#10b981' : '#6b7280', fontWeight: '500' }}>
                    {month.sv !== 0 ? `$${month.sv.toLocaleString()}` : '-'}
                  </td>
                  <td style={{ color: month.cpi < 1 && month.cpi > 0 ? '#ef4444' : month.cpi > 1 ? '#10b981' : '#6b7280', fontWeight: '500' }}>
                    {month.cpi > 0 ? month.cpi.toFixed(2) : '-'}
                  </td>
                  <td style={{ color: month.spi < 1 && month.spi > 0 ? '#ef4444' : month.spi > 1 ? '#10b981' : '#6b7280', fontWeight: '500' }}>
                    {month.spi > 0 ? month.spi.toFixed(2) : '-'}
                  </td>
                  <td>
                    <span className={`status-badge ${month.status === 'planned' ? 'status-pending' : month.status === 'behind' ? 'status-locked' : 'status-active'}`}>
                      {month.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// EVM Tab
const EVMTab = ({ budgetData }) => {
  const completedMonths = budgetData.filter(m => m.actual_hours > 0);
  const totalPV = completedMonths.reduce((sum, m) => sum + m.planned_budget, 0);
  const totalEV = completedMonths.reduce((sum, m) => sum + m.earned_value, 0);
  const totalAC = completedMonths.reduce((sum, m) => sum + m.actual_cost, 0);
  const totalSV = totalEV - totalPV;
  const totalCV = totalEV - totalAC;
  const totalSPI = totalPV > 0 ? (totalEV / totalPV).toFixed(2) : 0;
  const totalCPI = totalAC > 0 ? (totalEV / totalAC).toFixed(2) : 0;

  return (
    <div>
      <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>Earned Value Management</h2>

      <div className="stats-grid">
        <div className="stat-card" style={{ borderLeftColor: '#3b82f6' }}>
          <div className="stat-label">Planned Value (PV)</div>
          <div className="stat-value">${totalPV.toLocaleString()}</div>
          <div className="stat-change">Budget allocation</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: '#10b981' }}>
          <div className="stat-label">Earned Value (EV)</div>
          <div className="stat-value">${totalEV.toLocaleString()}</div>
          <div className="stat-change">Value earned</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: '#f59e0b' }}>
          <div className="stat-label">Actual Cost (AC)</div>
          <div className="stat-value">${totalAC.toLocaleString()}</div>
          <div className="stat-change">Cost incurred</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: totalCV > 0 ? '#10b981' : '#ef4444' }}>
          <div className="stat-label">Cost Variance (CV)</div>
          <div className="stat-value" style={{ color: totalCV > 0 ? '#10b981' : '#ef4444' }}>
            ${totalCV.toLocaleString()}
          </div>
          <div className="stat-change">EV - AC</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: totalSV > 0 ? '#10b981' : '#ef4444' }}>
          <div className="stat-label">Schedule Variance (SV)</div>
          <div className="stat-value" style={{ color: totalSV > 0 ? '#10b981' : '#ef4444' }}>
            ${totalSV.toLocaleString()}
          </div>
          <div className="stat-change">EV - PV</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: totalCPI >= 1 ? '#10b981' : '#ef4444' }}>
          <div className="stat-label">Cost Performance Index (CPI)</div>
          <div className="stat-value" style={{ color: totalCPI >= 1 ? '#10b981' : '#ef4444' }}>
            {totalCPI}
          </div>
          <div className="stat-change">EV / AC</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: totalSPI >= 1 ? '#10b981' : '#ef4444' }}>
          <div className="stat-label">Schedule Performance Index (SPI)</div>
          <div className="stat-value" style={{ color: totalSPI >= 1 ? '#10b981' : '#ef4444' }}>
            {totalSPI}
          </div>
          <div className="stat-change">EV / PV</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: '#8b5cf6' }}>
          <div className="stat-label">Project Health</div>
          <div className="stat-value" style={{ fontSize: '20px' }}>
            {totalCPI >= 1 && totalSPI >= 1 ? '✓ On Track' : totalCPI < 1 ? '⚠ Over Budget' : '⚠ Behind Schedule'}
          </div>
          <div className="stat-change">Overall status</div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>EVM Analysis</h3>
        <div style={{ padding: '20px', background: '#f9fafb', borderRadius: '8px' }}>
          <div style={{ display: 'flex', gap: '40px' }}>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#374151' }}>Performance Indicators</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px' }}>
                <div>• CPI = {totalCPI} {totalCPI >= 1 ? '(Under budget ✓)' : '(Over budget ✗)'}</div>
                <div>• SPI = {totalSPI} {totalSPI >= 1 ? '(On schedule ✓)' : '(Behind schedule ✗)'}</div>
                <div>• Cost Variance = ${totalCV.toLocaleString()} {totalCV >= 0 ? '(Positive)' : '(Negative)'}</div>
                <div>• Schedule Variance = ${totalSV.toLocaleString()} {totalSV >= 0 ? '(Positive)' : '(Negative)'}</div>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#374151' }}>Interpretation</h4>
              <div style={{ fontSize: '14px', lineHeight: '1.6', color: '#6b7280' }}>
                {totalCPI < 1 && 'The project is over budget. For every dollar spent, you are earning less value. '}
                {totalSPI < 1 && 'The project is behind schedule. Earned value is less than planned value. '}
                {totalCPI >= 1 && totalSPI >= 1 && 'The project is performing well, staying within budget and on schedule.'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Cost Analysis Tab
const CostAnalysisTab = ({ tasks, members }) => {
  const memberCostData = members.map(member => {
    const memberTasks = tasks.filter(t => t.assigned_to === member.username);
    const allocatedHours = memberTasks.reduce((sum, t) => sum + t.estimated_hours, 0);
    const actualHoursLogged = memberTasks.reduce((sum, t) => sum + (actualHours[t.task_id] || 0), 0);
    const actualCost = actualHoursLogged * member.hourly_cost_rate;
    const revenue = actualHoursLogged * member.client_billing_rate;
    const profit = revenue - actualCost;
    const efficiency = allocatedHours > 0 ? ((actualHoursLogged / allocatedHours) * 100).toFixed(1) : 0;
    
    return {
      ...member,
      allocated_hours: allocatedHours,
      actual_hours_logged: actualHoursLogged,
      actual_cost: actualCost,
      revenue: revenue,
      profit: profit,
      efficiency: efficiency
    };
  });

  const taskCostData = tasks.map(task => {
    const actual = actualHours[task.task_id] || 0;
    const actualCost = actual * task.cost_per_hour;
    const costVariance = actualCost - task.estimated_cost;
    const costVariancePercent = task.estimated_cost > 0 ? ((costVariance / task.estimated_cost) * 100).toFixed(1) : 0;
    
    return {
      ...task,
      actual_hours: actual,
      actual_cost: actualCost,
      cost_variance: costVariance,
      cost_variance_percent: costVariancePercent
    };
  });

  const totalRevenue = memberCostData.reduce((sum, m) => sum + m.revenue, 0);
  const totalCost = memberCostData.reduce((sum, m) => sum + m.actual_cost, 0);
  const totalProfit = totalRevenue - totalCost;

  return (
    <div>
      <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>Cost Analysis</h2>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '32px' }}>
        <div className="stat-card" style={{ borderLeftColor: '#10b981' }}>
          <div className="stat-label">Total Revenue</div>
          <div className="stat-value">${totalRevenue.toLocaleString()}</div>
          <div className="stat-change">Client billing</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: '#f59e0b' }}>
          <div className="stat-label">Total Cost</div>
          <div className="stat-value">${totalCost.toLocaleString()}</div>
          <div className="stat-change">Labour cost</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: '#8b5cf6' }}>
          <div className="stat-label">Total Profit</div>
          <div className="stat-value" style={{ color: totalProfit > 0 ? '#10b981' : '#ef4444' }}>
            ${totalProfit.toLocaleString()}
          </div>
          <div className="stat-change">{((totalProfit / totalRevenue) * 100).toFixed(1)}% margin</div>
        </div>
      </div>

      <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Member-Level Cost Analysis</h3>
      <div className="card" style={{ padding: 0, marginBottom: '32px' }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Member</th>
                <th>Hourly Cost</th>
                <th>Billing Rate</th>
                <th>Allocated Hours</th>
                <th>Actual Hours</th>
                <th>Actual Cost</th>
                <th>Revenue</th>
                <th>Profit</th>
                <th>Efficiency %</th>
              </tr>
            </thead>
            <tbody>
              {memberCostData.map((member, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: '500' }}>{member.username}</td>
                  <td>${member.hourly_cost_rate}/h</td>
                  <td>${member.client_billing_rate}/h</td>
                  <td>{member.allocated_hours}h</td>
                  <td>{member.actual_hours_logged}h</td>
                  <td>${member.actual_cost.toFixed(0)}</td>
                  <td>${member.revenue.toFixed(0)}</td>
                  <td style={{ color: member.profit > 0 ? '#10b981' : '#ef4444', fontWeight: '500' }}>
                    ${member.profit.toFixed(0)}
                  </td>
                  <td>{member.efficiency}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Task-Level Cost Analysis</h3>
      <div className="card" style={{ padding: 0 }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Task ID</th>
                <th>Task Name</th>
                <th>Estimated Hours</th>
                <th>Estimated Cost</th>
                <th>Actual Hours</th>
                <th>Actual Cost</th>
                <th>Cost Variance</th>
                <th>Variance %</th>
              </tr>
            </thead>
            <tbody>
              {taskCostData.map((task, idx) => (
                <tr key={idx}>
                  <td>{task.task_id}</td>
                  <td>{task.task_name}</td>
                  <td>{task.estimated_hours}h</td>
                  <td>${task.estimated_cost.toLocaleString()}</td>
                  <td>{task.actual_hours}h</td>
                  <td>${task.actual_cost.toFixed(0)}</td>
                  <td style={{ color: task.cost_variance > 0 ? '#ef4444' : '#10b981', fontWeight: '500' }}>
                    {task.cost_variance > 0 ? '+' : ''}${task.cost_variance.toFixed(0)}
                  </td>
                  <td style={{ color: task.cost_variance > 0 ? '#ef4444' : '#10b981', fontWeight: '500' }}>
                    {task.cost_variance_percent > 0 ? '+' : ''}{task.cost_variance_percent}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
