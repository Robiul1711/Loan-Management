import { AuthContext } from "@/context";
import { secureGet, secureRemove, secureSet } from "@/utils/secure";
import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
const API_URL = import.meta.env.VITE_API_URL;
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(secureGet("user") || null);
  const [token, setToken] = useState(secureGet("accessToken") || null);
  const [loading, setLoading] = useState(false);

  const saveAuthData = (accessToken, userData) => {
    // const expiryTime = Date.now() + expiresIn * 1000; // convert to ms
    setToken(accessToken);
    // setExpiresAt(expiryTime);
    setUser(userData);
    secureSet("accessToken", accessToken);
    // secureSet("expiresAt", expiryTime);
    secureSet("user", userData);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    // setExpiresAt(null);
    secureRemove("accessToken");
     window.location.href = "/login"; 
    // secureRemove("expiresAt");
    secureRemove("user");
    toast.success("Logged out successfully");
  };

  const fetchUser = useCallback(
    async (access) => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_URL}/me`, {
          headers: { Authorization: `Bearer ${access}` },
        });
        setUser(res.data?.data);
      } catch (err) {
        console.error("Failed to fetch user", err);
        logout();
      } finally {
        setLoading(false);
      }
    },
    [API_URL]
  );

  useEffect(() => {
    if (token && !user) {
      fetchUser(token);
    }
  }, [token, user, fetchUser]);

  const value = {
    user,
    token,
    saveAuthData,
    logout,
    loading,
    setUser,
    secureSet,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
