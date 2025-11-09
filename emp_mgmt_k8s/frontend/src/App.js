import React, { useEffect, useState } from 'react';

const API = process.env.REACT_APP_API_URL || '';

function App(){
  const [emps, setEmps] = useState([]);
  const [form, setForm] = useState({name:'', email:'', department:'', salary:''});
  const [editing, setEditing] = useState(null);

  useEffect(()=>{ fetchEmps(); },[]);

  async function fetchEmps(){
    const res = await fetch(API + '/api/employees');
    setEmps(await res.json());
  }

  function onChange(e){
    setForm({...form, [e.target.name]: e.target.value});
  }

  async function submit(e){
    e.preventDefault();
    if(editing){
      await fetch(API + '/api/employees/' + editing.id, {method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form)});
      setEditing(null);
    } else {
      await fetch(API + '/api/employees', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form)});
    }
    setForm({name:'',email:'',department:'',salary:''});
    fetchEmps();
  }

  async function edit(emp){
    setEditing(emp);
    setForm({name:emp.name,email:emp.email,department:emp.department,salary:emp.salary||''});
  }

  async function remove(id){
    if(!confirm('Delete?')) return;
    await fetch(API + '/api/employees/' + id, {method:'DELETE'});
    fetchEmps();
  }

  return (
    <div className="container">
      <h1>Employee Management (React)</h1>
      <div className="form">
        <form onSubmit={submit}>
          <input name="name" placeholder="Name" value={form.name} onChange={onChange} required />
          <input name="email" placeholder="Email" value={form.email} onChange={onChange} required />
          <input name="department" placeholder="Department" value={form.department} onChange={onChange} />
          <input name="salary" placeholder="Salary" value={form.salary} onChange={onChange} />
          <button type="submit">{editing ? 'Update' : 'Add'}</button>
          {editing && <button type="button" onClick={()=>{setEditing(null); setForm({name:'',email:'',department:'',salary:''})}}>Cancel</button>}
        </form>
      </div>
      <table>
        <thead><tr><th>Name</th><th>Email</th><th>Dept</th><th>Salary</th><th>Actions</th></tr></thead>
        <tbody>
          {emps.map(e=>(
            <tr key={e.id}>
              <td>{e.name}</td>
              <td>{e.email}</td>
              <td>{e.department || '-'}</td>
              <td>{e.salary ?? '-'}</td>
              <td>
                <button onClick={()=>edit(e)}>Edit</button>
                <button onClick={()=>remove(e.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
