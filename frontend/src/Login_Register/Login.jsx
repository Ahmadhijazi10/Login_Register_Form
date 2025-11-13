import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login_Register.css";
import { FaEnvelope, FaLock, FaGoogle } from "react-icons/fa";
import { Link } from "react-router-dom";
import Validation from "./LoginValidation";
import axios from "axios";

const Login = () => {
  const [formValues, SetFormValues] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    SetFormValues({
      ...formValues,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = Validation(formValues);
    setError(err);

    if (!err.email && !err.password) {
      axios
        .post("http://localhost:3000/login", formValues)
        .then((response) => {
          if (response.data.success) {
            localStorage.setItem("user", JSON.stringify(response.data.user));
            navigate("/");
          } else {
            setError({ server: response.data.error || "Login failed" });
          }
        })
        .catch((error) => {
          console.error("Login error:", error);
          if (error.response) {
            setError({ server: error.response.data.error || "Login failed" });
          } else if (error.request) {
            setError({ server: "No response from server" });
          } else {
            setError({ server: "Error setting up login request" });
          }
        });
    }
  };

  return (
    <div className="Wrapper">
      <div className="form-box login">
        <form onSubmit={handleSubmit} action="">
          {error.server && <div className="server-error">{error.server}</div>}
          <h1>Login</h1>
          <div className={`input-box ${error.email ? "error-box" : ""}`}>
            <input
              type="email"
              name="email"
              value={formValues.email}
              onChange={handleChange}
              placeholder="Email"
            />
            <FaEnvelope className={`icon ${error.email ? "error-icon" : ""}`} />
            {error.email && <div className="error">{error.email}</div>}
          </div>

          <div className={`input-box ${error.password ? "error-box" : ""}`}>
            <input
              type="password"
              name="password"
              value={formValues.password}
              onChange={handleChange}
              placeholder="Password"
            />
            <FaLock className={`icon ${error.password ? "error-icon" : ""}`} />
            {error.password && <div className="error">{error.password}</div>}
          </div>

          <div className="remmber-forgot">
            <label>
              <input type="checkbox" />
              Remember me
            </label>
            <Link to="" className="link">Forgot Password?</Link>
          </div>

          <button type="submit">Login</button>

          <div className="google-login">
            <FaGoogle className="icon" />
            <button type="button">Login with Google</button>
          </div>

          <div className="register-link">
            <p>
              Don't have an account?
              <Link to="/register" className="link">
                Register Now{" "}
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
