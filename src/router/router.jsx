import BlogDetails from "@/components/resouresComponents/BlogDetails";
import SuccessfulNotification from "@/components/stepFormComponents/SuccessfulNotification";
import Layout from "@/layout/Layout";
import About from "@/pages/about/About";
import ContactUs from "@/pages/contactUs/ContactUs";
import Home from "@/pages/home/Home";
import Resources from "@/pages/resources/Resources";
import StateLicensing from "@/pages/stateLicensing/StateLicensing";
import StepForm from "@/pages/stepForm/StepForm";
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
        path: "/about",
        element: <About />,
      },
      {
        path: "/resources",
        element: <Resources />,
      },
      {
        path: "/licensing",
        element: <StateLicensing />,
      },
      {
        path: "/contact",
        element: <ContactUs />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/blog-details",
        element: <BlogDetails />,
      },
      {
        path: "/step-form",
        element: <StepForm />,
      },
      {
        path: "/success",
        element: <SuccessfulNotification />,
      },
    ],
  },
]);

export default router;
