import React, { useEffect, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MDBInput, MDBCheckbox } from "mdb-react-ui-kit";
import styles from "./Login.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { UserContext } from "../../context/UserContext.jsx";

export function Login() {
  const navigate = useNavigate();
  const { setUserData } = useContext(UserContext);
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      document.getElementById("usernameInput").value = storedUsername;
      setRememberMe(true);
    }
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const username = document.getElementById("usernameInput").value;
    const password = document.getElementById("passwordInput").value;

    try {
      const response = await fetch("http://127.0.0.1:8000/api/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const result = await response.json();

      if (
        response.ok &&
        result.tokens &&
        result.tokens.access &&
        result.tokens.refresh
      ) {
        // Storage "Remember Me"
        const storage = rememberMe ? localStorage : sessionStorage;

        storage.setItem("access", result.tokens.access);
        storage.setItem("refresh", result.tokens.refresh);

        if (rememberMe) {
          localStorage.setItem("username", result.user.username);
        } else {
          localStorage.removeItem("username");
        }

        localStorage.setItem("first_name", result.user.first_name || "");
        localStorage.setItem("last_name", result.user.last_name || "");

        // Profile image
        if (result.user.profile_image) {
          const imageUrl = `${result.user.profile_image}?t=${Date.now()}`;
          localStorage.setItem("profileImage", imageUrl);
        } else {
          localStorage.removeItem("profileImage");
        }

        setUserData({
          username: result.user.username,
          fullname: {
            first: result.user.first_name || "",
            last: result.user.last_name || "",
          },
          profileImage: result.user.profile_image
            ? `${result.user.profile_image}?t=${Date.now()}`
            : null,
        });

        navigate("/home");
      } else {
        alert(result.detail || result.message || "Wrong credentials");
        console.error("couldn't Login", result);
      }
    } catch (error) {
      alert("couldn't connect to the server");
      console.error("couldn't connect:", error);
    }
  };

  return (
    <div className={styles.body_like}>
      <div className={`container ${styles.loginWrapper}`}>
        <div className="row justify-content-center">
          <div
            className={`col-sm-8 col-md-3 col-lg-5 p-md-4 p-3 m-4 d-flex flex-column align-items-center ${styles.LoginContainer}`}
          >
            <h2 className={styles.textCenter}>Log in</h2>
            <h2 className={styles.textCenter}>Welcome Back</h2>
            <form
              onSubmit={handleSubmit}
              className="w-100 d-flex flex-column align-items-center"
            >
              <MDBInput
                wrapperClass={`mb-4 w-100 ${styles.customLabel}`}
                label="User Name"
                id="usernameInput"
                type="text"
                size="lg"
                aria-label="Enter your username"
              />
              <MDBInput
                wrapperClass={`mb-4 w-100 ${styles.customLabel}`}
                label="Password"
                id="passwordInput"
                type="password"
                size="lg"
                aria-label="Enter your password"
              />
              <div className="d-flex justify-content-between mb-4 w-100 px-2">
                <MDBCheckbox
                  name="rememberMe"
                  id="rememberMe"
                  label="Remember me"
                  checked={rememberMe}
                  onChange={() => setRememberMe((prev) => !prev)}
                />
                <a href="/forgot-password" className={styles.registerLink}>
                  Forgot password?
                </a>
              </div>
              <button type="submit" className={styles.Loginbtn}>
                Log In
              </button>
            </form>
            <div className="text-center mt-3">
              <p>
                Not a member ?{" "}
                <a className={styles.registerLink} href="/register">
                  Register
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;