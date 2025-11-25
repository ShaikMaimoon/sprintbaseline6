from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

# Models
class Project(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    project_id: str
    project_name: str
    client: str
    status: str
    contact: str
    start_date: str
    end_date: str
    created_by: str
    created_on: str
    updated_by: str
    contract_budget: float = 0
    estimated_hours: float = 0
    client_billing_rate: float = 0
    blended_rate: float = 0
    profit_margin: float = 0

class Task(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    project_id: str
    task_id: str
    task_name: str
    estimated_hours: float
    cost_per_hour: float
    estimated_cost: float
    status: str
    assigned_to: str
    created_by: str
    updated_by: str
    priority: str = "Medium"
    description: str = ""

class Member(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    project_id: str
    username: str
    email: str
    designation: str
    role: str
    hourly_cost_rate: float
    client_billing_rate: float
    allocation_percent: float
    status: str
    assigned_date: str
    assigned_by: str

class Baseline(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    project_id: str
    baseline_name: str
    notes: str
    created_by: str
    created_on: str
    total_hours: float
    total_cost: float
    total_tasks: int
    tasks: List[dict]

class Sprint(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    project_id: str
    sprint_name: str
    start_date: str
    end_date: str
    status: str  # Active, Locked, Completed
    tasks: List[dict]
    carried_tasks: List[dict] = []

class SprintRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    project_id: str
    sprint_id: str
    sprint_name: str
    request_title: str
    pending_tasks: List[str]
    reason: str
    evidence: str = ""
    status: str  # Pending, Approved, Rejected
    requested_by: str
    submitted_on: str
    reviewed_by: str = ""
    reviewed_on: str = ""

class TimeEntry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    employee: str
    project_id: str
    task_id: str
    date: str
    hours: float
    notes: str = ""
    tags: str = ""
    status: str  # Pending, Approved, Rejected
    submitted_on: str
    approved_by: str = ""
    approved_on: str = ""

class Client(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_id: str
    client_name: str
    email: str
    phone: str
    status: str
    created_by: str
    created_on: str

class Contact(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    contact_id: str
    contact_name: str
    email: str
    phone: str
    client: str
    designation: str
    created_on: str

class Employee(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    employee_id: str
    username: str
    email: str
    designation: str
    hourly_cost: float
    billing_rate: float
    status: str
    joined_date: str

# Projects
@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    projects = await db.projects.find({}, {"_id": 0}).to_list(1000)
    return projects

@api_router.post("/projects", response_model=Project)
async def create_project(project: Project):
    doc = project.model_dump()
    await db.projects.insert_one(doc)
    return project

@api_router.get("/projects/{project_id}", response_model=Project)
async def get_project(project_id: str):
    project = await db.projects.find_one({"project_id": project_id}, {"_id": 0})
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project

# Tasks
@api_router.get("/tasks/{project_id}", response_model=List[Task])
async def get_tasks(project_id: str):
    tasks = await db.tasks.find({"project_id": project_id}, {"_id": 0}).to_list(1000)
    return tasks

@api_router.post("/tasks", response_model=Task)
async def create_task(task: Task):
    doc = task.model_dump()
    await db.tasks.insert_one(doc)
    return task

@api_router.put("/tasks/{task_id}", response_model=Task)
async def update_task(task_id: str, task: Task):
    doc = task.model_dump()
    await db.tasks.update_one({"task_id": task_id}, {"$set": doc})
    return task

# Members
@api_router.get("/members/{project_id}", response_model=List[Member])
async def get_members(project_id: str):
    members = await db.members.find({"project_id": project_id}, {"_id": 0}).to_list(1000)
    return members

@api_router.post("/members", response_model=Member)
async def create_member(member: Member):
    doc = member.model_dump()
    await db.members.insert_one(doc)
    return member

# Baselines
@api_router.get("/baselines/{project_id}", response_model=List[Baseline])
async def get_baselines(project_id: str):
    baselines = await db.baselines.find({"project_id": project_id}, {"_id": 0}).to_list(1000)
    return baselines

@api_router.post("/baselines", response_model=Baseline)
async def create_baseline(baseline: Baseline):
    doc = baseline.model_dump()
    await db.baselines.insert_one(doc)
    return baseline

# Sprints
@api_router.get("/sprints/{project_id}", response_model=List[Sprint])
async def get_sprints(project_id: str):
    sprints = await db.sprints.find({"project_id": project_id}, {"_id": 0}).to_list(1000)
    return sprints

@api_router.post("/sprints", response_model=Sprint)
async def create_sprint(sprint: Sprint):
    doc = sprint.model_dump()
    await db.sprints.insert_one(doc)
    return sprint

@api_router.put("/sprints/{sprint_id}", response_model=Sprint)
async def update_sprint(sprint_id: str, sprint: Sprint):
    doc = sprint.model_dump()
    await db.sprints.update_one({"id": sprint_id}, {"$set": doc})
    return sprint

# Sprint Requests
@api_router.get("/sprint-requests", response_model=List[SprintRequest])
async def get_sprint_requests():
    requests = await db.sprint_requests.find({}, {"_id": 0}).to_list(1000)
    return requests

@api_router.post("/sprint-requests", response_model=SprintRequest)
async def create_sprint_request(request: SprintRequest):
    doc = request.model_dump()
    await db.sprint_requests.insert_one(doc)
    return request

@api_router.put("/sprint-requests/{request_id}")
async def update_sprint_request(request_id: str, status: str, reviewed_by: str):
    await db.sprint_requests.update_one(
        {"id": request_id},
        {"$set": {"status": status, "reviewed_by": reviewed_by, "reviewed_on": datetime.now(timezone.utc).isoformat()}}
    )
    return {"status": "updated"}

# Time Entries
@api_router.get("/time-entries", response_model=List[TimeEntry])
async def get_time_entries():
    entries = await db.time_entries.find({}, {"_id": 0}).to_list(1000)
    return entries

@api_router.get("/time-entries/{project_id}", response_model=List[TimeEntry])
async def get_project_time_entries(project_id: str):
    entries = await db.time_entries.find({"project_id": project_id}, {"_id": 0}).to_list(1000)
    return entries

@api_router.post("/time-entries", response_model=TimeEntry)
async def create_time_entry(entry: TimeEntry):
    doc = entry.model_dump()
    await db.time_entries.insert_one(doc)
    return entry

@api_router.put("/time-entries/{entry_id}")
async def update_time_entry_status(entry_id: str, status: str, approved_by: str):
    await db.time_entries.update_one(
        {"id": entry_id},
        {"$set": {"status": status, "approved_by": approved_by, "approved_on": datetime.now(timezone.utc).isoformat()}}
    )
    return {"status": "updated"}

# Clients
@api_router.get("/clients", response_model=List[Client])
async def get_clients():
    clients = await db.clients.find({}, {"_id": 0}).to_list(1000)
    return clients

@api_router.post("/clients", response_model=Client)
async def create_client(client: Client):
    doc = client.model_dump()
    await db.clients.insert_one(doc)
    return client

# Contacts
@api_router.get("/contacts", response_model=List[Contact])
async def get_contacts():
    contacts = await db.contacts.find({}, {"_id": 0}).to_list(1000)
    return contacts

@api_router.post("/contacts", response_model=Contact)
async def create_contact(contact: Contact):
    doc = contact.model_dump()
    await db.contacts.insert_one(doc)
    return contact

# Employees
@api_router.get("/employees", response_model=List[Employee])
async def get_employees():
    employees = await db.employees.find({}, {"_id": 0}).to_list(1000)
    return employees

@api_router.post("/employees", response_model=Employee)
async def create_employee(employee: Employee):
    doc = employee.model_dump()
    await db.employees.insert_one(doc)
    return employee

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()