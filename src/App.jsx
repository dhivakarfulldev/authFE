import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import Register from "./components/Register";
import Login from "./components/Login";
import "./App.css";
import { ToastContainer } from "react-toastify";
import { useState, useEffect } from "react";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import Error from "./components/Error";
import Profile from "./components/Profile";
import axios from "axios";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

const App = () => {
  const [isLoggedIn, setisLoggedIn] = useState(false);
  const [load, setload] = useState(true);

  useEffect(() => {
    const verifytoken = async () => {
      const token = localStorage.getItem("isLoggedIn");

      if (!token) {
        setload(false);
        return;
      }

      try {
        await axios.get("/verify-token", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setisLoggedIn(true);
      } catch {
        localStorage.removeItem("token");
        setisLoggedIn(false);
      } finally {
        setload(false);
      }
    };
    verifytoken();
  }, []);
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home isLoggedIn={isLoggedIn} setisLoggedIn={setisLoggedIn} />,
    },
    {
      path: "/register",
      element: (
        <PublicRoute isLoggedIn={isLoggedIn}>
          <Register isLoggedIn={isLoggedIn} setisLoggedIn={setisLoggedIn} />
        </PublicRoute>
      ),
    },
    {
      path: "/login",
      element: (
        <PublicRoute isLoggedIn={isLoggedIn}>
          <Login isLoggedIn={isLoggedIn} setisLoggedIn={setisLoggedIn} />
        </PublicRoute>
      ),
    },
    {
      path: "/forgot-password",
      element: (
        <PublicRoute isLoggedIn={isLoggedIn}>
          <ForgotPassword />
        </PublicRoute>
      ),
    },
    {
      path: "/reset-password/:token",
      element: (
        <PublicRoute>
          <ResetPassword />
        </PublicRoute>
      ),
    },
    {
      path: "/profile",
      element: (
        <ProtectedRoute isLoggedIn={isLoggedIn}>
          <Profile />
        </ProtectedRoute>
      ),
    },
    {
      path: "/*",
      element: <Error />,
    },
  ]);

  if (load) {
    return (
      <div className="register-container">
        <div className="auth-load">
          <div className="loader"></div>
          <h2>Verifying Authentication......</h2>
          <p>Please wait while we securely verify your login session</p>
        </div>
      </div>
    );
  }
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default App;
