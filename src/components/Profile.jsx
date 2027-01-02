import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import axios from "axios";

const Profile = () => {
  const [user, setuser] = useState(null);
  const [isload, setload] = useState(true);
  useEffect(() => {
    const fechprofile = async () => {
      const token = localStorage.getItem("isLoggedIn");

      if (!token) {
        setload(false);
        return;
      }
      try {
        const response = await axios.get("/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setuser(response.data.user);
      } catch (error) {
        toast.error(error.response?.data?.message || "Error fetching profile");
      } finally {
        setload(false);
      }
    };
    fechprofile();
  }, []);

  if (isload) {
    return (
      <div className="register-container">
        <div className="auth-load">
          <div className="loader"></div>
          <h2>Loading Profile...</h2>
          <p>Please wait while we fetch your profile information</p>
        </div>
      </div>
    );
  }
  if (!user) {
    return (
      <div className="register-container">
        <div className="auth-load auth">
          <h2>Error occured Fetching Profile</h2>
          <h3>Verification failed Please verify your credentials</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="register-container">
      <form action="">
        <h1>Profile</h1>
        <div className="profile-field">
          <span>Name</span>
          <strong>{user?.name}</strong>
        </div>
        <div className="profile-field">
          <span>Email</span>
          <strong>{user?.email}</strong>
        </div>
        <div className="profile-field">
          <span>Role</span>
          <strong>{user?.role}</strong>
        </div>
      </form>
    </div>
  );
};

export default Profile;
