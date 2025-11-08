import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/custom.css';

const API = 'http://localhost:5001';

const initialUserForm = {
  full_name: '',
  email: '',
  username: '',
  password: '',
  role: 'user'
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [userRole, setUserRole] = useState('');
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [showUserForm, setShowUserForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [userForm, setUserForm] = useState(initialUserForm);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) {
      navigate('/login');
      return;
    }

    try {
      const payload = JSON.parse(atob(storedToken.split('.')[1]));
      setUserRole(payload.role);
      setToken(storedToken);
    } catch (error) {
      console.error('Error decoding token:', error);
      localStorage.removeItem('token');
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    if (token && userRole === 'admin') {
      fetchUsers();
    }
  }, [token, userRole]);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${API}/api/users`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setUsers(res.data);
    } catch (err) {
      setMessage({ type: 'danger', text: err.response?.data?.message || 'Error fetching users' });
    }
  };

  const handleUserSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        // Update existing user
        await axios.put(`${API}/api/users/${editingUser._id}`, userForm, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        setMessage({ type: 'success', text: 'User updated successfully' });
      } else {
        // Create new user
        await axios.post(`${API}/api/users`, userForm, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        setMessage({ type: 'success', text: 'User created successfully' });
      }
      setShowUserForm(false);
      setEditingUser(null);
      setUserForm(initialUserForm);
      fetchUsers(); // Refresh user list
    } catch (err) {
      setMessage({ type: 'danger', text: err.response?.data?.message || 'Error saving user' });
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setUserForm({
      full_name: user.full_name,
      email: user.email,
      username: user.username,
      role: user.role,
      password: '' // Don't populate password for security
    });
    setShowUserForm(true);
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    
    try {
      await axios.delete(`${API}/api/users/${userId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setMessage({ type: 'success', text: 'User deleted successfully' });
      fetchUsers(); // Refresh user list
    } catch (err) {
      setMessage({ type: 'danger', text: err.response?.data?.message || 'Error deleting user' });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="container-fluid">
        <div className="row mb-4">
          <div className="col-12">
            <div className="card bg-custom-dark text-white">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <h2>{userRole === 'admin' ? 'Admin Dashboard' : 'User Dashboard'}</h2>
                  <button
                    className="btn btn-outline-light"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>

                {message && <div className={'alert alert-' + message.type + ' mt-3'}>{message.text}</div>}

                {userRole === 'admin' ? (
                  <div className="mt-4">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h3>User Management</h3>
                      <button
                        className="btn btn-success"
                        onClick={() => {
                          setEditingUser(null);
                          setUserForm(initialUserForm);
                          setShowUserForm(true);
                        }}
                      >
                        Add New User
                      </button>
                    </div>

                    {showUserForm && (
                      <div className="card mb-3">
                        <div className="card-body">
                          <h4>{editingUser ? 'Edit User' : 'Add New User'}</h4>
                          <form onSubmit={handleUserSubmit}>
                            <div className="row">
                              <div className="col-md-6 mb-2">
                                <label>Full Name</label>
                                <input
                                  type="text"
                                  name="full_name"
                                  value={userForm.full_name}
                                  onChange={handleInputChange}
                                  className="form-control"
                                  required
                                />
                              </div>
                              <div className="col-md-6 mb-2">
                                <label>Username</label>
                                <input
                                  type="text"
                                  name="username"
                                  value={userForm.username}
                                  onChange={handleInputChange}
                                  className="form-control"
                                  required
                                />
                              </div>
                              <div className="col-md-6 mb-2">
                                <label>Email</label>
                                <input
                                  type="email"
                                  name="email"
                                  value={userForm.email}
                                  onChange={handleInputChange}
                                  className="form-control"
                                  required
                                />
                              </div>
                              <div className="col-md-6 mb-2">
                                <label>Password {editingUser && '(Leave blank to keep current)'}</label>
                                <input
                                  type="password"
                                  name="password"
                                  value={userForm.password}
                                  onChange={handleInputChange}
                                  className="form-control"
                                  required={!editingUser}
                                />
                              </div>
                              <div className="col-md-6 mb-2">
                                <label>Role</label>
                                <select
                                  name="role"
                                  value={userForm.role}
                                  onChange={handleInputChange}
                                  className="form-control"
                                  required
                                >
                                  <option value="user">User</option>
                                  <option value="admin">Admin</option>
                                </select>
                              </div>
                            </div>
                            <div className="mt-3">
                              <button type="submit" className="btn btn-primary me-2">
                                {editingUser ? 'Update User' : 'Create User'}
                              </button>
                              <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => {
                                  setShowUserForm(false);
                                  setEditingUser(null);
                                  setUserForm(initialUserForm);
                                }}
                              >
                                Cancel
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    )}

                    <div className="table-responsive">
                      <table className="table table-dark table-striped">
                        <thead>
                          <tr>
                            <th>Full Name</th>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Created At</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {users.map(user => (
                            <tr key={user._id}>
                              <td>{user.full_name}</td>
                              <td>{user.username}</td>
                              <td>{user.email}</td>
                              <td><span className={`badge bg-${user.role === 'admin' ? 'danger' : 'primary'}`}>{user.role}</span></td>
                              <td>{new Date(user.created_at).toLocaleDateString()}</td>
                              <td>
                                <button
                                  className="btn btn-sm btn-info me-2"
                                  onClick={() => handleEditUser(user)}
                                >
                                  Edit
                                </button>
                                <button
                                  className="btn btn-sm btn-danger"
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
                ) : (
                  <div className="mt-4">
                    <h3>Welcome to Your Dashboard</h3>
                    <p>This is your personal dashboard area.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
