import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";
import './Login_Register.css';
import Validation from './RegisterValidation';
import axios from 'axios';

const Register = () => {

  const [formValues, SetformValues] = useState({
      username: "",
      email: "",
      password: ""
    });

  const [error, setError] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    SetformValues(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const err = Validation(formValues);
    setError(err);
    
    if(!err.username && !err.email && !err.password) {
      axios.post('http://localhost:3000/signup', formValues)
        .then(response => {
          console.log('Registration successful:', response.data);
          SetformValues({
            username: "",
            email: "",
            password: ""
          });
          setError({});
          navigate('/login');
        })
        .catch(error => {
          console.error('There was an error registering!', error);
          setError({ server: 'Registration failed. Please try again.' });
        });
    }
  }

  return (
    <div className="Wrapper register">
      <div className="form-box register">
        <form onSubmit={handleSubmit}>
          <h1>Registration</h1>
          <div className={`input-box ${error.username ? 'error-box' : ''}`}>
            <input
              type="text"
              name="username"
              value={formValues.username}
              onChange={handleChange}
              placeholder="Username"
            />
            <FaUser className={`icon ${error.username ? 'error-icon' : ''}`} />
            {error.username && <div className="error">{error.username}</div>}
          </div>
          <div className={`input-box ${error.email ? 'error-box' : ''}`}>
            <input
              type="email"
              name="email"
              value={formValues.email}
              onChange={handleChange}
              placeholder="Email"
            />
            <FaEnvelope className={`icon ${error.email ? 'error-icon' : ''}`} />
            {error.email && <div className="error">{error.email}</div>}
          </div>
          <div className={`input-box ${error.password ? 'error-box' : ''}`}>
            <input
              type="password"
              name="password"
              value={formValues.password}
              onChange={handleChange}
              placeholder="Password"
            />
            <FaLock className={`icon ${error.password ? 'error-icon' : ''}`} />
            {error.password && <div className="error">{error.password}</div>}
          </div>
      
          <div className="remmber-forgot">
            <label>
              <input type="checkbox"/>
              I agree to the terms and conditions
            </label>
          </div>
      
          <button type="submit">Register</button>
      
          <div className="register-link">
            <p>
              Already have an account?{" "}
              <Link to="/login" className='link'>Login</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;
