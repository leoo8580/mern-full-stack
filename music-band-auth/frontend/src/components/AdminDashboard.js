import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5001';

const defaultNewUser = {
  full_name: '',
  username: '',
  email: '',
  password: '',
  role: 'user'
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [msg, setMsg] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [newUser, setNewUser] = useState(defaultNewUser);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) {
      navigate('/login');
      return;
    }

    try {
      const payload = JSON.parse(atob(storedToken.split('.')[1]));
      if (payload.role !== 'admin') {
        navigate('/dashboard');
        return;
      }
      setToken(storedToken);
      fetchUsers();
    } catch (error) {
      console.error('Error decoding token:', error);
      localStorage.removeItem('token');
      navigate('/login');
    }
  }, [navigate]);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${API}/api/users`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setUsers(res.data);
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || 'Error fetching users' });
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/api/users`, newUser, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setMsg({ type: 'success', text: 'User created successfully' });
      setNewUser(defaultNewUser);
      fetchUsers();
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || 'Error creating user' });
    }
  };

  const handleUpdateUser = async (user) => {
    try {
      await axios.put(`${API}/api/users/${user._id}`, user, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setMsg({ type: 'success', text: 'User updated successfully' });
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || 'Error updating user' });
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await axios.delete(`${API}/api/users/${userId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        setMsg({ type: 'success', text: 'User deleted successfully' });
        fetchUsers();
      } catch (err) {
        setMsg({ type: 'danger', text: err.response?.data?.message || 'Error deleting user' });
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div>
      <nav className="navbar navbar-dark bg-primary">
        <div className="container-fluid">
          <span className="navbar-brand">Prince Jericho Band Auth System</span>
          <div className="d-flex">
            <button className="btn btn-light me-2" onClick={() => navigate('/admin')}>Admin Panel</button>
            <button className="btn btn-light me-2" onClick={() => navigate('/dashboard')}>Dashboard</button>
            <button className="btn btn-light" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <h1>Admin Dashboard</h1>
        {msg && <div className={`alert alert-${msg.type} mt-3`}>{msg.text}</div>}

        <div className="row mt-4">
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Create User</h5>
                <form onSubmit={handleAddUser}>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={newUser.full_name}
                      onChange={(e) => setNewUser({...newUser, full_name: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input 
                      type="email" 
                      className="form-control" 
                      value={newUser.email}
                      onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={newUser.username}
                      onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input 
                      type="password" 
                      className="form-control" 
                      value={newUser.password}
                      onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Role</label>
                    <select 
                      className="form-select"
                      value={newUser.role}
                      onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-primary">Create</button>
                </form>
              </div>
            </div>
          </div>

          <div className="col-md-8">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Users List</h5>
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Username</th>
                        <th>Role</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(user => (
                        <tr key={user._id}>
                          <td>{user.full_name}</td>
                          <td>{user.email}</td>
                          <td>{user.username}</td>
                          <td>{user.role}</td>
                          <td>
                            <button 
                              className="btn btn-info btn-sm me-2"
                              onClick={() => setEditingUser(user)}
                            >
                              Edit
                            </button>
                            <button 
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDeleteUser(user._id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        {editingUser && (
          <div className="modal" style={{display: 'block', backgroundColor: 'rgba(0,0,0,0.5)'}}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Edit User</h5>
                  <button type="button" className="btn-close" onClick={() => setEditingUser(null)}></button>
                </div>
                <div className="modal-body">
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    handleUpdateUser(editingUser);
                  }}>
                    <div className="mb-3">
                      <label className="form-label">Full Name</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={editingUser.full_name}
                        onChange={(e) => setEditingUser({...editingUser, full_name: e.target.value})}
                        required 
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input 
                        type="email" 
                        className="form-control" 
                        value={editingUser.email}
                        onChange={(e) => setEditingUser({...editingUser, email: e.target.value})}
                        required 
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Username</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={editingUser.username}
                        onChange={(e) => setEditingUser({...editingUser, username: e.target.value})}
                        required 
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Role</label>
                      <select 
                        className="form-select"
                        value={editingUser.role}
                        onChange={(e) => setEditingUser({...editingUser, role: e.target.value})}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                    <div className="modal-footer">
                      <button type="button" className="btn btn-secondary" onClick={() => setEditingUser(null)}>Cancel</button>
                      <button type="submit" className="btn btn-primary">Update</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}