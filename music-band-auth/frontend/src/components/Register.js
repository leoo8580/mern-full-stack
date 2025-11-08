import React, { useState } from 'react';
import axios from 'axios';

const API = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5002';

export default function Register() {
  const [form, setForm] = useState({ full_name: '', email: '', username: '', password: '', confirm: '' });
  const [msg, setMsg] = useState(null);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm)
      return setMsg({ type: 'danger', text: 'Passwords do not match' });

    try {
      const res = await axios.post(`${API}/api/auth/register`, {
        full_name: form.full_name,
        email: form.email,
        username: form.username,
        password: form.password,
      });
      setMsg({ type: 'success', text: res.data.message || 'Registered successfully' });
      setForm({ full_name: '', email: '', username: '', password: '', confirm: '' });
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || 'Registration failed' });
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow bg-dark text-light">
          <div className="card-body">
            <h3 className="card-title">Create Account</h3>
            {msg && <div className={'alert alert-' + msg.type}>{msg.text}</div>}
            <form onSubmit={submit}>
              <div className="mb-2">
                <label>Full Name</label>
                <input name="full_name" value={form.full_name} onChange={onChange} className="form-control" required />
              </div>
              <div className="mb-2">
                <label>Email</label>
                <input type="email" name="email" value={form.email} onChange={onChange} className="form-control" required />
              </div>
              <div className="mb-2">
                <label>Username</label>
                <input name="username" value={form.username} onChange={onChange} className="form-control" required />
              </div>
              <div className="mb-2">
                <label>Password</label>
                <input type="password" name="password" value={form.password} onChange={onChange} className="form-control" required />
              </div>
              <div className="mb-2">
                <label>Confirm Password</label>
                <input type="password" name="confirm" value={form.confirm} onChange={onChange} className="form-control" required />
              </div>
              <button className="btn btn-primary w-100">Register</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
