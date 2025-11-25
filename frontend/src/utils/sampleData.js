// Sample data for the application

export const employees = [
  { id: '1', employee_id: 'EMP001', username: 'shatru', email: 'shatru@company.com', designation: 'Senior Developer', hourly_cost: 120, billing_rate: 180, status: 'Active', joined_date: '2024-01-15' },
  { id: '2', employee_id: 'EMP002', username: 'Chandra', email: 'chandra@company.com', designation: 'UI/UX Designer', hourly_cost: 150, billing_rate: 200, status: 'Active', joined_date: '2024-02-01' },
  { id: '3', employee_id: 'EMP003', username: 'Maimoon', email: 'maimoon@company.com', designation: 'Backend Developer', hourly_cost: 110, billing_rate: 170, status: 'Active', joined_date: '2024-03-10' },
  { id: '4', employee_id: 'EMP004', username: 'Ramesh', email: 'ramesh@company.com', designation: 'Project Manager', hourly_cost: 130, billing_rate: 190, status: 'Active', joined_date: '2024-01-20' },
  { id: '5', employee_id: 'EMP005', username: 'Varun', email: 'varun@company.com', designation: 'QA Engineer', hourly_cost: 100, billing_rate: 150, status: 'Active', joined_date: '2024-04-05' },
  { id: '6', employee_id: 'EMP006', username: 'Ramya', email: 'ramya@company.com', designation: 'Frontend Developer', hourly_cost: 115, billing_rate: 175, status: 'Active', joined_date: '2024-02-15' },
  { id: '7', employee_id: 'EMP007', username: 'Sainath', email: 'sainath@company.com', designation: 'DevOps Engineer', hourly_cost: 125, billing_rate: 185, status: 'Active', joined_date: '2024-03-01' }
];

export const projects = [
  { id: '1', project_id: 'PRJ001', project_name: 'HRMS Implementation', client: 'TechCorp Ltd', status: 'Active', contact: 'John Smith', start_date: '2024-11-01', end_date: '2025-05-31', created_by: 'Shatru Naik', created_on: '2024-10-25', updated_by: 'Ramesh Kumar', contract_budget: 250000, estimated_hours: 1500, client_billing_rate: 175, blended_rate: 120, profit_margin: 31.4 },
  { id: '2', project_id: 'PRJ002', project_name: 'E-commerce Platform', client: 'RetailHub Inc', status: 'Active', contact: 'Sarah Johnson', start_date: '2024-09-15', end_date: '2025-03-15', created_by: 'Ramesh Kumar', created_on: '2024-09-01', updated_by: 'Shatru Naik', contract_budget: 180000, estimated_hours: 1200, client_billing_rate: 165, blended_rate: 115, profit_margin: 30.3 },
  { id: '3', project_id: 'PRJ003', project_name: 'Mobile Banking App', client: 'FinanceBank', status: 'Active', contact: 'Michael Chen', start_date: '2024-10-01', end_date: '2025-04-30', created_by: 'Chandra Mohan', created_on: '2024-09-20', updated_by: 'Varun Singh', contract_budget: 320000, estimated_hours: 1800, client_billing_rate: 185, blended_rate: 125, profit_margin: 32.4 },
  { id: '4', project_id: 'PRJ004', project_name: 'CRM System', client: 'SalesPro Ltd', status: 'Completed', contact: 'Emma Davis', start_date: '2024-06-01', end_date: '2024-11-30', created_by: 'Ramesh Kumar', created_on: '2024-05-15', updated_by: 'Shatru Naik', contract_budget: 150000, estimated_hours: 1000, client_billing_rate: 160, blended_rate: 110, profit_margin: 31.3 },
  { id: '5', project_id: 'PRJ005', project_name: 'Data Analytics Dashboard', client: 'DataInsights Co', status: 'Active', contact: 'Robert Lee', start_date: '2024-11-15', end_date: '2025-02-15', created_by: 'Maimoon Khan', created_on: '2024-11-01', updated_by: 'Chandra Mohan', contract_budget: 95000, estimated_hours: 600, client_billing_rate: 170, blended_rate: 118, profit_margin: 30.6 }
];

export const clients = [
  { id: '1', client_id: 'CLT001', client_name: 'TechCorp Ltd', email: 'contact@techcorp.com', phone: '+1-555-0101', status: 'Active', created_by: 'Shatru Naik', created_on: '2024-01-15' },
  { id: '2', client_id: 'CLT002', client_name: 'RetailHub Inc', email: 'info@retailhub.com', phone: '+1-555-0102', status: 'Active', created_by: 'Ramesh Kumar', created_on: '2024-02-20' },
  { id: '3', client_id: 'CLT003', client_name: 'FinanceBank', email: 'support@financebank.com', phone: '+1-555-0103', status: 'Active', created_by: 'Chandra Mohan', created_on: '2024-03-10' },
  { id: '4', client_id: 'CLT004', client_name: 'SalesPro Ltd', email: 'hello@salespro.com', phone: '+1-555-0104', status: 'Active', created_by: 'Ramesh Kumar', created_on: '2024-04-05' },
  { id: '5', client_id: 'CLT005', client_name: 'DataInsights Co', email: 'team@datainsights.com', phone: '+1-555-0105', status: 'Active', created_by: 'Maimoon Khan', created_on: '2024-05-12' }
];

export const contacts = [
  { id: '1', contact_id: 'CNT001', contact_name: 'John Smith', email: 'john.smith@techcorp.com', phone: '+1-555-1001', client: 'TechCorp Ltd', designation: 'CTO', created_on: '2024-01-20' },
  { id: '2', contact_id: 'CNT002', contact_name: 'Sarah Johnson', email: 'sarah.j@retailhub.com', phone: '+1-555-1002', client: 'RetailHub Inc', designation: 'VP Engineering', created_on: '2024-02-25' },
  { id: '3', contact_id: 'CNT003', contact_name: 'Michael Chen', email: 'mchen@financebank.com', phone: '+1-555-1003', client: 'FinanceBank', designation: 'Head of IT', created_on: '2024-03-15' },
  { id: '4', contact_id: 'CNT004', contact_name: 'Emma Davis', email: 'emma.davis@salespro.com', phone: '+1-555-1004', client: 'SalesPro Ltd', designation: 'Product Manager', created_on: '2024-04-10' },
  { id: '5', contact_id: 'CNT005', contact_name: 'Robert Lee', email: 'robert.lee@datainsights.com', phone: '+1-555-1005', client: 'DataInsights Co', designation: 'Director of Analytics', created_on: '2024-05-18' }
];

export const tasks = {
  'PRJ001': [
    { id: '1', project_id: 'PRJ001', task_id: 'TSK-00739', task_name: 'Testing', estimated_hours: 5, cost_per_hour: 120, estimated_cost: 600, status: 'Active', assigned_to: 'shatru', created_by: 'Ramesh Kumar', updated_by: 'Ramesh Kumar', priority: 'High', description: 'Integration testing for authentication module' },
    { id: '2', project_id: 'PRJ001', task_id: 'TSK-00740', task_name: 'Brochure Design', estimated_hours: 8, cost_per_hour: 150, estimated_cost: 1200, status: 'Active', assigned_to: 'Chandra', created_by: 'Shatru Naik', updated_by: 'Chandra Mohan', priority: 'Medium', description: 'Create marketing brochure for HRMS product' },
    { id: '3', project_id: 'PRJ001', task_id: 'TSK-00741', task_name: 'iPersonnel UI', estimated_hours: 12, cost_per_hour: 150, estimated_cost: 1800, status: 'Active', assigned_to: 'Chandra', created_by: 'Shatru Naik', updated_by: 'Shatru Naik', priority: 'High', description: 'Design and implement personnel management interface' },
    { id: '4', project_id: 'PRJ001', task_id: 'TSK-00742', task_name: 'Database Schema Design', estimated_hours: 10, cost_per_hour: 110, estimated_cost: 1100, status: 'Completed', assigned_to: 'Maimoon', created_by: 'Ramesh Kumar', updated_by: 'Maimoon Khan', priority: 'High', description: 'Design normalized database schema for HRMS' },
    { id: '5', project_id: 'PRJ001', task_id: 'TSK-00743', task_name: 'API Development', estimated_hours: 20, cost_per_hour: 110, estimated_cost: 2200, status: 'Active', assigned_to: 'Maimoon', created_by: 'Shatru Naik', updated_by: 'Maimoon Khan', priority: 'High', description: 'Develop RESTful APIs for HRMS modules' },
    { id: '6', project_id: 'PRJ001', task_id: 'TSK-00744', task_name: 'Employee Dashboard', estimated_hours: 15, cost_per_hour: 115, estimated_cost: 1725, status: 'Active', assigned_to: 'Ramya', created_by: 'Chandra Mohan', updated_by: 'Ramya Sharma', priority: 'Medium', description: 'Build employee self-service dashboard' }
  ]
};

export const members = {
  'PRJ001': [
    { id: '1', project_id: 'PRJ001', username: 'shatru', email: 'shatru@company.com', designation: 'Senior Developer', role: 'Tech Lead', hourly_cost_rate: 120, client_billing_rate: 180, allocation_percent: 80, status: 'Active', assigned_date: 'Nov 19, 2025', assigned_by: 'Ramesh Kumar' },
    { id: '2', project_id: 'PRJ001', username: 'Chandra', email: 'chandra@company.com', designation: 'UI/UX Designer', role: 'Lead Designer', hourly_cost_rate: 150, client_billing_rate: 200, allocation_percent: 100, status: 'Active', assigned_date: 'Nov 19, 2025', assigned_by: 'Ramesh Kumar' },
    { id: '3', project_id: 'PRJ001', username: 'Maimoon', email: 'maimoon@company.com', designation: 'Backend Developer', role: 'Developer', hourly_cost_rate: 110, client_billing_rate: 170, allocation_percent: 90, status: 'Active', assigned_date: 'Nov 19, 2025', assigned_by: 'Ramesh Kumar' },
    { id: '4', project_id: 'PRJ001', username: 'Ramesh', email: 'ramesh@company.com', designation: 'Project Manager', role: 'PM', hourly_cost_rate: 130, client_billing_rate: 190, allocation_percent: 50, status: 'Active', assigned_date: 'Nov 01, 2025', assigned_by: 'Shatru Naik' },
    { id: '5', project_id: 'PRJ001', username: 'Varun', email: 'varun@company.com', designation: 'QA Engineer', role: 'QA Lead', hourly_cost_rate: 100, client_billing_rate: 150, allocation_percent: 75, status: 'Active', assigned_date: 'Nov 15, 2025', assigned_by: 'Ramesh Kumar' },
    { id: '6', project_id: 'PRJ001', username: 'Ramya', email: 'ramya@company.com', designation: 'Frontend Developer', role: 'Developer', hourly_cost_rate: 115, client_billing_rate: 175, allocation_percent: 85, status: 'Active', assigned_date: 'Nov 10, 2025', assigned_by: 'Shatru Naik' },
    { id: '7', project_id: 'PRJ001', username: 'Sainath', email: 'sainath@company.com', designation: 'DevOps Engineer', role: 'DevOps', hourly_cost_rate: 125, client_billing_rate: 185, allocation_percent: 60, status: 'Active', assigned_date: 'Nov 12, 2025', assigned_by: 'Ramesh Kumar' }
  ]
};

export const baselines = {
  'PRJ001': [
    {
      id: '1',
      project_id: 'PRJ001',
      baseline_name: 'Baseline-1',
      notes: 'Initial project baseline created after requirements gathering',
      created_by: 'Ramesh Kumar',
      created_on: 'Nov 19, 2025',
      total_hours: 120,
      total_cost: 18000,
      total_tasks: 12,
      tasks: [
        { task_id: 'TSK-00739', task_name: 'Testing', planned_hours: 5, planned_cost: 600, assigned_member: 'shatru' },
        { task_id: 'TSK-00740', task_name: 'Brochure Design', planned_hours: 8, planned_cost: 1200, assigned_member: 'Chandra' },
        { task_id: 'TSK-00741', task_name: 'iPersonnel UI', planned_hours: 12, planned_cost: 1800, assigned_member: 'Chandra' },
        { task_id: 'TSK-00742', task_name: 'Database Schema', planned_hours: 10, planned_cost: 1100, assigned_member: 'Maimoon' },
        { task_id: 'TSK-00743', task_name: 'API Development', planned_hours: 20, planned_cost: 2200, assigned_member: 'Maimoon' },
        { task_id: 'TSK-00744', task_name: 'Employee Dashboard', planned_hours: 15, planned_cost: 1725, assigned_member: 'Ramya' },
        { task_id: 'TSK-00745', task_name: 'Leave Management', planned_hours: 10, planned_cost: 1150, assigned_member: 'Ramya' },
        { task_id: 'TSK-00746', task_name: 'Payroll Module', planned_hours: 18, planned_cost: 1980, assigned_member: 'Maimoon' },
        { task_id: 'TSK-00747', task_name: 'Reports Generation', planned_hours: 8, planned_cost: 960, assigned_member: 'shatru' },
        { task_id: 'TSK-00748', task_name: 'QA Testing', planned_hours: 10, planned_cost: 1000, assigned_member: 'Varun' },
        { task_id: 'TSK-00749', task_name: 'DevOps Setup', planned_hours: 6, planned_cost: 750, assigned_member: 'Sainath' },
        { task_id: 'TSK-00750', task_name: 'Documentation', planned_hours: 8, planned_cost: 960, assigned_member: 'Ramesh' }
      ]
    }
  ]
};

export const sprints = {
  'PRJ001': [
    {
      id: '1',
      project_id: 'PRJ001',
      sprint_name: 'Sprint 1',
      start_date: '2024-11-01',
      end_date: '2024-11-15',
      status: 'Locked',
      tasks: [
        { task_id: 'TSK-00742', task_name: 'Database Schema', planned_hours: 10, assigned_member: 'Maimoon', carried_over: false },
        { task_id: 'TSK-00749', task_name: 'DevOps Setup', planned_hours: 6, assigned_member: 'Sainath', carried_over: false },
        { task_id: 'TSK-00739', task_name: 'Testing', planned_hours: 5, assigned_member: 'shatru', carried_over: false },
        { task_id: 'TSK-00740', task_name: 'Brochure Design', planned_hours: 8, assigned_member: 'Chandra', carried_over: false }
      ],
      carried_tasks: []
    },
    {
      id: '2',
      project_id: 'PRJ001',
      sprint_name: 'Sprint 2',
      start_date: '2024-11-16',
      end_date: '2024-11-30',
      status: 'Active',
      tasks: [
        { task_id: 'TSK-00741', task_name: 'iPersonnel UI', planned_hours: 12, assigned_member: 'Chandra', carried_over: false },
        { task_id: 'TSK-00743', task_name: 'API Development', planned_hours: 20, assigned_member: 'Maimoon', carried_over: false },
        { task_id: 'TSK-00744', task_name: 'Employee Dashboard', planned_hours: 15, assigned_member: 'Ramya', carried_over: false }
      ],
      carried_tasks: [
        { task_id: 'TSK-00740', task_name: 'Brochure Design', planned_hours: 8, assigned_member: 'Chandra', original_sprint: 'Sprint 1', reason: 'Design revisions requested by client' }
      ]
    }
  ]
};

export const sprintRequests = [
  {
    id: '1',
    project_id: 'PRJ001',
    sprint_id: '1',
    sprint_name: 'Sprint 1',
    request_title: 'Extend Sprint 1 - Design Tasks Incomplete',
    pending_tasks: ['TSK-00740'],
    reason: 'Client requested multiple design revisions which took longer than expected',
    evidence: 'Email thread with design feedback',
    status: 'Approved',
    requested_by: 'Chandra Mohan',
    submitted_on: 'Nov 14, 2025 16:30',
    reviewed_by: 'Ramesh Kumar',
    reviewed_on: 'Nov 15, 2025 09:00'
  }
];

export const timeEntries = [
  { id: '1', employee: 'shatru', project_id: 'PRJ001', task_id: 'TSK-00739', date: '2024-11-20', hours: 6, notes: 'Unit testing completed', tags: 'testing', status: 'Pending', submitted_on: '2024-11-20' },
  { id: '2', employee: 'Chandra', project_id: 'PRJ001', task_id: 'TSK-00740', date: '2024-11-20', hours: 8, notes: 'Design mockups', tags: 'design', status: 'Pending', submitted_on: '2024-11-20' },
  { id: '3', employee: 'Maimoon', project_id: 'PRJ001', task_id: 'TSK-00743', date: '2024-11-20', hours: 7, notes: 'API endpoints', tags: 'backend', status: 'Approved', submitted_on: '2024-11-20', approved_by: 'Ramesh Kumar', approved_on: '2024-11-21' },
  { id: '4', employee: 'Ramya', project_id: 'PRJ001', task_id: 'TSK-00744', date: '2024-11-19', hours: 5, notes: 'Dashboard layout', tags: 'frontend', status: 'Pending', submitted_on: '2024-11-19' },
  { id: '5', employee: 'Varun', project_id: 'PRJ002', task_id: 'TSK-00755', date: '2024-11-20', hours: 6, notes: 'QA testing', tags: 'testing', status: 'Pending', submitted_on: '2024-11-20' }
];

// Actual hours tracked per task (for variance calculation)
export const actualHours = {
  'TSK-00739': 7,
  'TSK-00740': 12,
  'TSK-00741': 14,
  'TSK-00742': 9,
  'TSK-00743': 22,
  'TSK-00744': 17,
  'TSK-00745': 11,
  'TSK-00746': 20,
  'TSK-00747': 9,
  'TSK-00748': 12,
  'TSK-00749': 7,
  'TSK-00750': 9
};

// Monthly budget data for EVM
export const monthlyBudget = {
  'PRJ001': [
    { month: 'Nov 2024', planned_hours: 120, planned_budget: 18000, actual_hours: 142, actual_cost: 19800, earned_value: 17500, cv: -2300, sv: -500, cpi: 0.88, spi: 0.97, status: 'behind' },
    { month: 'Dec 2024', planned_hours: 150, planned_budget: 22500, actual_hours: 0, actual_cost: 0, earned_value: 0, cv: 0, sv: 0, cpi: 0, spi: 0, status: 'planned' },
    { month: 'Jan 2025', planned_hours: 180, planned_budget: 27000, actual_hours: 0, actual_cost: 0, earned_value: 0, cv: 0, sv: 0, cpi: 0, spi: 0, status: 'planned' },
    { month: 'Feb 2025', planned_hours: 200, planned_budget: 30000, actual_hours: 0, actual_cost: 0, earned_value: 0, cv: 0, sv: 0, cpi: 0, spi: 0, status: 'planned' },
    { month: 'Mar 2025', planned_hours: 180, planned_budget: 27000, actual_hours: 0, actual_cost: 0, earned_value: 0, cv: 0, sv: 0, cpi: 0, spi: 0, status: 'planned' },
    { month: 'Apr 2025', planned_hours: 150, planned_budget: 22500, actual_hours: 0, actual_cost: 0, earned_value: 0, cv: 0, sv: 0, cpi: 0, spi: 0, status: 'planned' },
    { month: 'May 2025', planned_hours: 120, planned_budget: 18000, actual_hours: 0, actual_cost: 0, earned_value: 0, cv: 0, sv: 0, cpi: 0, spi: 0, status: 'planned' }
  ]
};
