import Layout from "@/layout/Layout";
import Home from "@/pages/home/Home";
import Login from "@/shared/auth/login/Login";
import Register from "@/shared/auth/register/Register";
import { createBrowserRouter } from "react-router-dom";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
    ],
  },
]);

export default router;
