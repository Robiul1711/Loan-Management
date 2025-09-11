import Footer from "@/shared/footer/Footer";
import Navbar from "@/shared/navbar/Navbar";
import { Outlet, useLocation } from "react-router-dom";

const Layout = () => {
  const location = useLocation();
  const hideNavbar =
    location.pathname === "/login" || location.pathname === "/register" || location.pathname===`/verify-otp` || location.pathname===`/forgot-password` || location.pathname ===`/reset-password` || location.pathname===`/reset-otp`;
  return (
    <>
      {!hideNavbar && <Navbar />}
      <div className="min-h-[calc(100vh-68px)]">
        <Outlet />
      </div>
      <Footer />
    </>
  );
};

export default Layout;
