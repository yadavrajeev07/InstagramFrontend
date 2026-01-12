import React, { useContext, useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { NotificationManager } from "react-notifications";

const Login = () => {
  const navigate = useNavigate();
  const { dispatch } = useContext(AuthContext);

  const usernameRef = useRef(null);
  const passwordRef = useRef(null);

  const [activeImage, setActiveImage] = useState(1);

  /* ================= IMAGE SLIDER ================= */
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImage((prev) => (prev < 4 ? prev + 1 : 1));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  /* ================= LOGIN HANDLER ================= */
  const handleLogin = async (e) => {
    e.preventDefault();

    const username = usernameRef.current.value.trim();
    const password = passwordRef.current.value.trim();

    if (!username || !password) {
      NotificationManager.warning("All fields are required", "Warning", 3000);
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:8000/api/user/login",
        { username, password },
        { withCredentials: true }
      );

      dispatch({
        type: "LOGIN_SUCCESS",
        payload: res.data,
      });

      navigate("/");
    } catch (err) {
      dispatch({ type: "LOGIN_FAILURE" });

      NotificationManager.error(
        err?.response?.data?.message || "Login failed",
        "Error",
        3000
      );
    }
  };

  return (
    <LoginContainer>
      <div className="loginWrapper">
        {/* ================= LEFT ================= */}
        <div className="loginLeft">
          <div className="frontImgWrapper">
            {[1, 2, 3, 4].map((num) => (
              <img
                key={num}
                src={`http://localhost:3000/images/loginpage${num}.png`}
                className={`frontImg ${
                  activeImage === num ? "show" : "hide"
                }`}
                alt=""
              />
            ))}
          </div>
        </div>

        {/* ================= RIGHT ================= */}
        <div className="loginRight">
          <div className="loginRightWrapper">
            <div className="loginRightTop">
              <div className="loginRightTopTop">
                <span className="loginRightTopLogo">instagram</span>
              </div>

              <div className="loginRightTopForm">
                <form className="loginBox" onSubmit={handleLogin}>
                  <input
                    type="text"
                    placeholder="Username"
                    className="loginInput"
                    ref={usernameRef}
                    required
                  />

                  <input
                    type="password"
                    placeholder="Password"
                    className="loginInput"
                    ref={passwordRef}
                    minLength={6}
                    required
                  />

                  <button className="loginButton">Connect</button>
                </form>
              </div>
            </div>

            <div className="loginRightBottom">
              <center>
                <span>Don't have an account?</span>{" "}
                <span
                  className="SignUptext"
                  onClick={() => navigate("/signup")}
                >
                  Sign up
                </span>
              </center>
            </div>
          </div>
        </div>
      </div>
    </LoginContainer>
  );
};

export default Login;

const LoginContainer = styled.div`
  width: 100vw;
  display: flex;
  margin-top: 100px;
  justify-content: center;

  .hide {
    opacity: 0;
    transition: opacity 1.5s ease-out;
    visibility: visible;
  }

  .show {
    opacity: 1;
    transition: opacity 1.5s ease-in;
    z-index: 2;
  }

  .loginWrapper {
    width: 100%;
    height: 70%;
    display: flex;
  }

  .loginLeft {
    flex: 1;
    position: relative;
    height: 600px;
    background-image: url("http://localhost:3000/images/loginpage.png");
    min-width: 460px;
    background-repeat: no-repeat;
    background-position: right 2px;

    @media (max-width: 877px) {
      display: none;
    }
  }

  .frontImgWrapper {
    display: flex;
  }

  .frontImg {
    position: absolute;
    top: 28px;
    right: 59px;
  }

  .loginRight {
    flex: 1;
    display: flex;

    @media (max-width: 877px) {
      justify-content: center;
    }
  }

  .loginRightWrapper {
    width: 360px;
    border: 1px solid #e0e0e0;
    border-radius: 3px;
    padding-bottom: 10px;
  }

  .loginRightTop {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .loginRightTopTop {
    margin: 35px 0;
  }

  .loginRightTopLogo {
    font-family: "Dancing Script", cursive;
    font-size: 60px;
    font-weight: bold;
  }

  .loginBox {
    display: flex;
    flex-direction: column;
    width: 70%;
    padding-bottom: 20px;
  }

  .loginInput {
    height: 32px;
    border-radius: 5px;
    border: 1px solid gray;
    margin-bottom: 10px;
    padding: 0 8px;
  }

  .loginButton {
    margin-top: 10px;
    height: 30px;
    background-color: #0095f6;
    color: white;
    border-radius: 5px;
    border: none;
    cursor: pointer;
  }

  .loginButton:hover {
    background-color: #0077cc;
  }

  .SignUptext {
    color: #0095f6;
    font-weight: 500;
    cursor: pointer;
  }
`;

