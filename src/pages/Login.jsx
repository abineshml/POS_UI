import React, { useEffect, useState } from "react";
import "./Login.css";
import lotusLogo from "../assets/lotus.png";
import storeImage from "../assets/store image.jpeg";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginuser, resetlogin } from "../Slice/LoginSlice";
import { toast } from "react-toastify";

export default function Login() {

const dispatch = useDispatch();
const navigate = useNavigate();

  const [formdata, setformdata] = useState({
    email: "",
    password: ""

  });

      const { loginmessage , isloginsuccess } = useSelector((state) => state.Login);

  const [showPassword, setShowPassword] = useState(false);

  const onchange=(e)=>{
    setformdata((prevState)=>({
        ...prevState,
        [e.target.name]: e.target.value
    }))
}

   const handleLogin = (e) => {
    e.preventDefault();

    if (!formdata.email.trim() || !formdata.password) {
      alert("Please enter email and password");
      return;
    }

     
        dispatch(loginuser(formdata))
      };


        useEffect(() => {
          if(isloginsuccess === true && loginmessage){
           toast.success(loginmessage);
           navigate("/ItemRegister");
           dispatch(resetlogin())
          }
        }, [  isloginsuccess, loginmessage, navigate,dispatch]);


  return (
    <div className="login-page">

      <section className="login-left">

      
        <div className="brand-section">
         

          <h1>
            UTTHIRA <span>POS</span>
          </h1>

          <p>Smart Billing. Better Business.</p>
        </div>

        
        <div className="login-card">

          <div className="cart-icon"><img
        src={lotusLogo}
        alt="Uthira Lotus Logo"
        className="lotus-logo"
        style={{ width: "50px", height: "50px" ,borderRadius: "50%" }}
      /></div>

          <h2>Welcome Back!</h2>
          <p className="subtitle">
            Sign in to continue to UTTHIRA POS
          </p>

          <form onSubmit={handleLogin}>

            
            <div className="input-box">
              <span>♙</span>
              <input
              name="email"
                type="text"
                placeholder="Username"
                value={formdata.email}
                onChange={onchange}
                autoComplete="username"
              />
            </div>

            
            <div className="input-box">
              <span>🔒</span>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                name="password"
                value={formdata.password}
                onChange={onchange}               
                autoComplete="current-password"
              />

              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {/* {showPassword ? "🙈" : "👁"} */}
              </button>
            </div>

           
            <div className="login-options">

             

              <button
                type="button"
                className="forgot-btn"
                onClick={() => alert("Contact administrator to reset password")}
              >
                Forgot Password?
              </button>

            </div>

            
            <button type="submit" className="signin-btn">
              <span className="arrow-icon">➜</span>
              Sign In
            </button>

            <div className="divider">
              <span></span>
              <p>or</p>
              <span></span>
            </div>

           
            <button
              type="button"
              className="admin-btn"
              onClick={() => alert("Admin Login")}
            >
              ♟ &nbsp; Admin Login
            </button>

          </form>
        </div>

        
        <footer className="login-footer">
          <span></span>
          <p>© 2026 UTTHIRA Mart. All rights reserved.</p>
          <span></span>
        </footer>

      </section>

      
      <section className="login-right">

        

        <img
         src={storeImage}
          alt="UTTHIRA supermarket billing system"
          className="store-image"
        />

        <div className="image-overlay"></div>

       
        <div className="feature-card">

          <div className="feature">
            <div>🛒</div>
            <p>Fast<br />Billing</p>
          </div>

          <div className="feature">
            <div>⬡</div>
            <p>Inventory<br />Management</p>
          </div>

          <div className="feature">
            <div>📈</div>
            <p>Sales<br />Reports</p>
          </div>

        </div>

      </section>

    </div>
  );
}