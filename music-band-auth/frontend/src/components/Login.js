import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const API = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ identifier: '', password: '' });
  const [msg, setMsg] = useState(null);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle login submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);

    try {
      const response = await axios.post(`${API}/api/auth/login`, formData);

      if (!response.data || !response.data.token) {
        throw new Error('Invalid response from server');
      }

      const { token, user } = response.data;

      // Save data to localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('userRole', user.role);
      localStorage.setItem('userName', user.username);

      // Set default authorization header
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      // Show success message
      setMsg({ type: 'success', text: 'Login successful!' });

      // Redirect based on role
      setTimeout(() => {
        const path = user.role === 'admin' ? '/admin' : '/';
        window.location.href = path; // Force a page reload to update the app state
      }, 1000);
    } catch (error) {
      console.error('Login error:', error);
      setMsg({
        type: 'danger',
        text: error.response?.data?.message || 'Login failed. Please try again.',
      });
    }
  };

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-md-5">
        <div className="card shadow">
          <div className="card-body">
            <h3 className="card-title text-center mb-4">Login</h3>

            {msg && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Username or Email</label>
                <input
                  type="text"
                  name="identifier"
                  value={formData.identifier}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter your username or email"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button type="submit" className="btn btn-dark w-100">
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
