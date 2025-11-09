const express = require('express');
const cors = require('cors');
const { Low, JSONFile } = require('lowdb');
const { nanoid } = require('nanoid');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// DB setup (lowdb)
const file = path.join(__dirname, 'db.json');
const adapter = new JSONFile(file);
const db = new Low(adapter);

async function initDB(){
  await db.read();
  db.data = db.data || { employees: [] };
  await db.write();
}
initDB();

// REST APIs
app.get('/api/employees', async (req, res) => {
  await db.read();
  res.json(db.data.employees.reverse());
});

app.get('/api/employees/:id', async (req, res) => {
  await db.read();
  const emp = db.data.employees.find(e=>e.id===req.params.id);
  if(!emp) return res.status(404).json({error:'Not found'});
  res.json(emp);
});

app.post('/api/employees', async (req, res) => {
  const { name, email, department, salary } = req.body;
  if(!name || !email) return res.status(400).json({error:'name and email required'});
  await db.read();
  const exists = db.data.employees.find(e=>e.email===email);
  if(exists) return res.status(400).json({error:'email must be unique'});
  const emp = { id: nanoid(), name, email, department: department||'', salary: salary||null, createdAt: new Date().toISOString() };
  db.data.employees.push(emp);
  await db.write();
  res.status(201).json(emp);
});

app.put('/api/employees/:id', async (req, res) => {
  await db.read();
  const emp = db.data.employees.find(e=>e.id===req.params.id);
  if(!emp) return res.status(404).json({error:'Not found'});
  const { name, email, department, salary } = req.body;
  emp.name = name || emp.name;
  emp.email = email || emp.email;
  emp.department = department!==undefined ? department : emp.department;
  emp.salary = salary!==undefined ? salary : emp.salary;
  await db.write();
  res.json(emp);
});

app.delete('/api/employees/:id', async (req, res) => {
  await db.read();
  const idx = db.data.employees.findIndex(e=>e.id===req.params.id);
  if(idx===-1) return res.status(404).json({error:'Not found'});
  const removed = db.data.employees.splice(idx,1);
  await db.write();
  res.json({deleted: true});
});

// Serve static build if present (for production single-image option)
const buildPath = path.join(__dirname, '..', 'frontend', 'build');
app.use(express.static(buildPath));
app.get('/', (req, res) => {
  res.sendFile(path.join(buildPath, 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>console.log('Backend listening on', PORT));
