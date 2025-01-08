import React, { useState } from 'react';
import axios from 'axios';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmpassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null); // To track errors
  const [loading, setLoading] = useState(false); // To track loading state

  // Form validation function
  const validateForm = () => {
    if (password !== confirmpassword) {
      setError('Passwords do not match');
      return false;
    }
    setError(null); // Clear error if validation is successful
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return; // Prevent form submission if validation fails
    }

    setLoading(true); // Start loading

    try {
        await axios.post('https://server-production-f59c.up.railway.app/api/signup', { 
        name,
        email, 
        password,
        confirmpassword: confirmpassword 
      });
      

        console.log('Signup successful:');
        alert('Signup successful');
        window.location.href = '/login'; // Redirect to login page
        // Reset form fields after successful signup
        setName('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
      } catch (err) {
        console.error('Signup failed:', err.response?.data || err.message);
        setError(err.response?.data?.message || 'Signup failed. Please try again.');
      }
       finally {
        setLoading(false); // End loading
      }
  };

  return (
    <section className="signup_section home_banner">
      <div className="container d-flex justify-content-center align-items-center">
        <div className="signup_card p-4 shadow-lg">
          <h2 className="text-center mb-4">Create an Account</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-3">
              <label htmlFor="name" className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Enter your full name"
                onChange={(e) => setName(e.target.value)}
                value={name}
                required
              />
            </div>
            <div className="form-group mb-3">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter your email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                required
              />
            </div>
            <div className="form-group mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Create a password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                required
              />
            </div>
            <div className="form-group mb-3">
              <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-control"
                placeholder="Confirm your password"
                onChange={(e) => setConfirmPassword(e.target.value)}
                value={confirmpassword}
                required
              />
            </div>
            {error && <p className="text-danger">{error}</p>} {/* Display error if any */}
            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? 'Signing Up...' : 'Sign Up'}
            </button>
          </form>
          <div className="text-center mt-3">
            <p>Already have an account? <a href="/login" className="text-primary">Login</a></p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Signup;
