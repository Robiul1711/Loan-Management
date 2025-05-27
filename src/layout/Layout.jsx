import Footer from "@/shared/footer/Footer";
import Navbar from "@/shared/navbar/Navbar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <Navbar />
      <div className="py-2 min-h-[calc(100vh-68px)]">
        <Outlet />
      </div>
      <Footer />
    </>
  );
};

export default Layout;
