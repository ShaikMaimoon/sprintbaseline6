import React, { useState } from 'react';
import { Plus, Calendar } from 'lucide-react';
import { timeEntries, projects, tasks as allTasks } from '../utils/sampleData';

const Track = () => {
  const [view, setView] = useState('week'); // week or day
  const [entries, setEntries] = useState(timeEntries);

  return (
    <div data-testid="track-page">
      <div className="page-header">
        <h1>Track Time</h1>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            className={`btn ${view === 'week' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setView('week')}
          >
            Week View
          </button>
          <button 
            className={`btn ${view === 'day' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setView('day')}
          >
            Day View
          </button>
          <button className="btn btn-primary" data-testid="add-time-entry-btn">
            <Plus size={18} />
            Add Time Entry
          </button>
        </div>
      </div>

      {view === 'week' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Week of Nov 18-24, 2024</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-secondary" style={{ padding: '8px 12px' }}>
                <Calendar size={16} />
              </button>
            </div>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ minWidth: '900px' }}>
              <thead>
                <tr>
                  <th style={{ width: '150px' }}>Project</th>
                  <th style={{ width: '150px' }}>Task</th>
                  <th>Mon</th>
                  <th>Tue</th>
                  <th>Wed</th>
                  <th>Thu</th>
                  <th>Fri</th>
                  <th>Sat</th>
                  <th>Sun</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>HRMS Implementation</td>
                  <td>Testing</td>
                  <td><input type="number" placeholder="0" style={{ width: '50px', padding: '4px', border: '1px solid #d1d5db', borderRadius: '4px' }} /></td>
                  <td><input type="number" placeholder="0" style={{ width: '50px', padding: '4px', border: '1px solid #d1d5db', borderRadius: '4px' }} /></td>
                  <td><input type="number" placeholder="0" style={{ width: '50px', padding: '4px', border: '1px solid #d1d5db', borderRadius: '4px' }} value="6" readOnly /></td>
                  <td><input type="number" placeholder="0" style={{ width: '50px', padding: '4px', border: '1px solid #d1d5db', borderRadius: '4px' }} /></td>
                  <td><input type="number" placeholder="0" style={{ width: '50px', padding: '4px', border: '1px solid #d1d5db', borderRadius: '4px' }} /></td>
                  <td><input type="number" placeholder="0" style={{ width: '50px', padding: '4px', border: '1px solid #d1d5db', borderRadius: '4px' }} /></td>
                  <td><input type="number" placeholder="0" style={{ width: '50px', padding: '4px', border: '1px solid #d1d5db', borderRadius: '4px' }} /></td>
                  <td style={{ fontWeight: '600' }}>6h</td>
                </tr>
                <tr>
                  <td>HRMS Implementation</td>
                  <td>API Development</td>
                  <td><input type="number" placeholder="0" style={{ width: '50px', padding: '4px', border: '1px solid #d1d5db', borderRadius: '4px' }} /></td>
                  <td><input type="number" placeholder="0" style={{ width: '50px', padding: '4px', border: '1px solid #d1d5db', borderRadius: '4px' }} /></td>
                  <td><input type="number" placeholder="0" style={{ width: '50px', padding: '4px', border: '1px solid #d1d5db', borderRadius: '4px' }} value="7" readOnly /></td>
                  <td><input type="number" placeholder="0" style={{ width: '50px', padding: '4px', border: '1px solid #d1d5db', borderRadius: '4px' }} /></td>
                  <td><input type="number" placeholder="0" style={{ width: '50px', padding: '4px', border: '1px solid #d1d5db', borderRadius: '4px' }} /></td>
                  <td><input type="number" placeholder="0" style={{ width: '50px', padding: '4px', border: '1px solid #d1d5db', borderRadius: '4px' }} /></td>
                  <td><input type="number" placeholder="0" style={{ width: '50px', padding: '4px', border: '1px solid #d1d5db', borderRadius: '4px' }} /></td>
                  <td style={{ fontWeight: '600' }}>7h</td>
                </tr>
              </tbody>
              <tfoot>
                <tr style={{ background: '#f9fafb', fontWeight: '600' }}>
                  <td colSpan="2">Daily Total</td>
                  <td>0h</td>
                  <td>0h</td>
                  <td>13h</td>
                  <td>0h</td>
                  <td>0h</td>
                  <td>0h</td>
                  <td>0h</td>
                  <td>13h</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      {view === 'day' && (
        <div className="card">
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>Time Entries</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Project</th>
                  <th>Task</th>
                  <th>Hours</th>
                  <th>Notes</th>
                  <th>Tags</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {entries.map(entry => (
                  <tr key={entry.id}>
                    <td>{entry.date}</td>
                    <td>{projects.find(p => p.project_id === entry.project_id)?.project_name || entry.project_id}</td>
                    <td>{entry.task_id}</td>
                    <td style={{ fontWeight: '600' }}>{entry.hours}h</td>
                    <td style={{ fontSize: '13px', color: '#6b7280' }}>{entry.notes}</td>
                    <td>
                      <span style={{ padding: '2px 8px', background: '#e0e7ff', color: '#3730a3', borderRadius: '4px', fontSize: '12px' }}>
                        {entry.tags}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge status-${entry.status.toLowerCase()}`}>
                        {entry.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Track;
