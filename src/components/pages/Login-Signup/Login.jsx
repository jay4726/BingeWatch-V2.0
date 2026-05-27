import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedName = localStorage.getItem('name');
    if (storedName && storedName !== "undefined") {
      setName(storedName);  // No need to parse since it's a string
      navigate('/'); // Redirect to home after login
    }
  }, [navigate]);
  

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Please enter a valid email address.');
      return false;
    }

    if (!formData.password) {
      setError('Password is required.');
      return false;
    }

    setError(null);
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const apiUrl = process.env.REACT_APP_API_BASE_URL || 'https://server-production-f59c.up.railway.app/api';
      const response = await axios.post(`${apiUrl}/login`, {
        email: formData.email,
        password: formData.password,
      });

      if (response.status === 200) {
        localStorage.setItem('authToken', response.data.token);
        localStorage.setItem('name', response.data.name);
        setName(response.data.name); 
        alert('Login Successful!!');
        navigate('/'); 
      }
    } catch (error) {
      console.error('Login failed:', error);
      setError('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    document.cookie = 'authToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
    localStorage.removeItem('authToken');
    localStorage.removeItem('name');  
    setName(null); 
    navigate('/login');
  };

  return name && localStorage.getItem('authToken') ? (
   
     <section className="login_section home_banner">
      <div className="container text-center mt-5 text-white">
      <h1>Welcome, {name}!</h1>
      <button className="btn btn-danger mt-3" onClick={handleLogout}>
        Logout
      </button>
    </div>
   </section>
  ) :(
    <section className="login_section home_banner">
      <div className="container d-flex justify-content-center align-items-center">
        <div className="login_card p-4 shadow-lg">
          <h2 className="text-center mb-4">Sign In</h2>
          <form onSubmit={handleSubmit}>
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="form-group mb-3">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                className="form-control"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? 'Logging In...' : 'Login'}
            </button>
          </form>
          <div className="text-center mt-3">
            <p>Don't have an account? <a href="/signup" className="text-primary">Sign Up</a></p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
