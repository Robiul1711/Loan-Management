import Dashbaord from "@/components/admin/Dashbaord";
import History from "@/components/admin/History";
import LoanManagementTools from "@/components/admin/LoanManagementTools";
import RipCreaditTracker from "@/components/admin/RipCreaditTracker";
import RipCreditWorks from "@/components/admin/RipCreditWorks";
import Support from "@/components/admin/Support";
import LoanDetails from "@/components/dashboard_components/LoanDetails";
import RequestALoan from "@/components/dashboard_components/RequestALoan";
import BlogDetails from "@/components/resouresComponents/BlogDetails";
import SuccessfulNotification from "@/components/stepFormComponents/SuccessfulNotification";
import AdminLayout from "@/layout/AdminLayout";
import Layout from "@/layout/Layout";
import About from "@/pages/about/About";
import AccountSetting from "@/pages/account_setting/AccountSetting";
import ContactUs from "@/pages/contactUs/ContactUs";
import Home from "@/pages/home/Home";
import Resources from "@/pages/resources/Resources";
import StateLicensing from "@/pages/stateLicensing/StateLicensing";
import StepForm from "@/pages/stepForm/StepForm";
import ForgotPassword from "@/shared/auth/ForgotPassword";
import Login from "@/shared/auth/login/Login";
import OtpSection from "@/shared/auth/OtpSection";
import Register from "@/shared/auth/register/Register";
import ResetOtpSection from "@/shared/auth/ResetOtpSection";
import ResetPassword from "@/shared/auth/ResetPassword";
import { createBrowserRouter } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";
import PrivacyPolicy from "@/components/common/PrivacyPolicy";
import TermsAndConditions from "@/components/TermsAndConditions";
import CookiesPolicy from "@/components/CookiesPolicy";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/about",
        element: <About />
      },
      {
        path: "/resources",
        element: <Resources />
      },
      {
        path: "/licensing",
        element: <StateLicensing />
      },
      {
        path: "/contact",
        element: <ContactUs />
      },
      {
        path: "/login",
        element: <Login />
      },
      {
        path: "/verify-otp",
        element: <OtpSection />
      },
      {
        path: "/forgot-password",
        element: <ForgotPassword />
      },
      {
        path: "/reset-otp",
        element: <ResetOtpSection />
      },
      {
        path: "/reset-password",
        element: <ResetPassword />
      },
      {
        path: "/register",
        element: <Register />
      },
      {
        path: "/blog-details",
        element: <BlogDetails />
      },
      {
       path: "/step-form",
        element: 
        <PrivateRoute>

          <StepForm />
        </PrivateRoute>
      },
      {
       path: "/privacy-policy",
        element: <PrivacyPolicy />
      },
      {
       path: "/terms-and-conditions",
        element: <TermsAndConditions />
      },
      {
       path: "/cookies-policy",
        element: <CookiesPolicy />
      },
      {
        path: "/success",
        element: <SuccessfulNotification />
      },
    ],
  },

  // for admin

  {
    path: "/dashboard",
    element:
    <PrivateRoute>
      <AdminLayout />

    </PrivateRoute>,
    children: [
      {
        path: "/dashboard",
        element: <Dashbaord />,
      },
      {
        path: "/dashboard/request-a-loan",
        element: <RequestALoan />,
      },
      {
        path: "/dashboard/ripeCredit-Tracker",
        element: <RipCreaditTracker />,
      },
      {
        path: "/dashboard/history",
        element: <History />,
      },
      {
        path: "/dashboard/loan-details/:id",
        element: <LoanDetails />,
      },
      {
        path: "/dashboard/loan-management-tools",
        element: <LoanManagementTools />,
      },
      {
        path: "/dashboard/support",
        element: <Support />,
      },
      {
        path: "/dashboard/how-ripecredit-works",
        element: <RipCreditWorks />,
      },
      {
        path: "/dashboard/setting",
        element: <AccountSetting />,
      },
    ],
  },
]);

export default router;
