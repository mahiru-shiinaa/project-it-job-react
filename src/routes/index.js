import LayoutDefault from "../layout/LayoutDefault";
import Home from "../pages/home";
import JobDetail from "../pages/JobDetail";
import Login from "../pages/Login";
import Logout from "../pages/Logout";
import Register from "../pages/Register";
import Search from "../pages/Search";
import PrivateRoutes from "../components/PrivateRoutes";
import Dashboard from "../pages/Dashborad";
import InfoCompany from "../pages/InfoCompany";
import JobManage from "../pages/JobManage";
import CreateJob from "../pages/JobManage/CreateJob";
import JobDetailAdmin from "../pages/JobDetail/JobDetailAdmin";
import CVManage from "../pages/CVManage";
import CVDetail from "../pages/CVManage/CVDetail";
import LayoutAdmin from "../layout/LayoutAdmin";
import Company from "../pages/Company";
import CompanyDetail from "../pages/Company/CompanyDetail";
import CheckEmailOtp from "../pages/Register/CheckEmailOtp";
import Forgot from "../pages/Forgot";
import ForgotOtp from "../pages/Forgot/ForgotOtp";
import ResetPassword from "../pages/Forgot/ResetPassword";
import Job from "../pages/Job";
import LoginUser from "../pages/User/Login";
import RegisterUser from "../pages/User/Register";
import ForgotUser from "../pages/User/Forgot";
import ForgotOtpUser from "../pages/User/Forgot/ForgotOtp";
import ResetPasswordUser from "../pages/User/Forgot/ResetPassword";
import CheckEmaiOtpUser from "../pages/User/Register/CheckEmailOtp";
import LayoutUser from "../layout/LayoutUser";
import UserProfile from "../pages/User/UserProfile";
import MyCVManage from "../pages/User/MyCVManage";
import SentCVManage from "../pages/User/SentCVManage";
import Unauthorized from "../pages/common/Unauthorized";
import NotFound from "../pages/common/NotFound";
import MyCVDetail from "../pages/User/MyCVManage/MyCVDetail";
import SentCVDetail from "../pages/User/SentCVManage/SentCVDetail";

export const routes = [
  /* Public */
  {
    path: "/",
    element: <LayoutDefault />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/company/auth/login",
        element: <Login />,
      },
      {
        path: "/user/auth/login",
        element: <LoginUser />,
      },
      {
        path: "/auth/logout",
        element: <Logout />,
      },
      {
        path: "/company/auth/register",
        element: <Register />,
      },
      {
        path: "/user/auth/register",
        element: <RegisterUser />,
      },
      {
        path: "/company/password/forgot",
        element: <Forgot />,
      },
      {
        path: "/user/password/forgot",
        element: <ForgotUser />,
      },
      {
        path: "/company/password/otp",
        element: <ForgotOtp />,
      },
      {
        path: "/user/password/otp",
        element: <ForgotOtpUser />,
      },
      {
        path: "/company/password/reset",
        element: <ResetPassword />,
      },
      {
        path: "/user/password/reset",
        element: <ResetPasswordUser />,
      },
      {
        path: "/company/auth/check-email-otp",
        element: <CheckEmailOtp />,
      },
      {
        path: "/user/auth/check-email-otp",
        element: <CheckEmaiOtpUser />,
      },
      {
        path: "search",
        element: <Search />,
      },
      {
        path: "jobs/info/:id",
        element: <JobDetail />,
      },
      {
        path: "company",
        element: <Company />,
      },
      {
        path: "jobs",
        element: <Job />,
      },
      {
        path: "/companys/info/:id",
        element: <CompanyDetail />,
      },
      {
        path: "*",
        element: <Home />,
      },
    ],
  },
  /* End Public */

  /* Private Company */
  {
    element: (
      <PrivateRoutes
        allowedRoles={["company"]}
        redirectPath="company/auth/login"
      />
    ),
    children: [
      {
        element: <LayoutAdmin />,
        children: [
          {
            path: "admin",
            element: <Dashboard />,
          },
          {
            path: "info-company",
            element: <InfoCompany />,
          },
          {
            path: "job-manage",
            element: <JobManage />,
          },
          {
            path: "create-job",
            element: <CreateJob />,
          },
          {
            path: "detail-job/:id",
            element: <JobDetailAdmin />,
          },
          {
            path: "cv-manage",
            element: <CVManage />,
          },
          {
            path: "detail-cv/:id",
            element: <CVDetail />,
          },
        ],
      },
    ],
  },

  /* Private User */
  {
    element: (
      <PrivateRoutes allowedRoles={["user"]} redirectPath="user/auth/login" />
    ),
    children: [
      {
        path: "/user",
        element: <LayoutUser />,
        children: [
          {
            index: true,
            element: <UserProfile />,
          },
          {
            path: "my-cvs",
            element: <MyCVManage />,
          },
          {
            path: "my-cvs/:id",
            element: <MyCVDetail />,
          },
          {
            path: "my-cvs/detail/:id",
            element: <MyCVDetail />,
          },
          {
            path: "sent-cvs",
            element: <SentCVManage />,
          },
          {
            path: "sent-cvs/detail/:id",
            element: <SentCVDetail />,
          },
        ],
      },
    ],
  },
  // 👈 Error pages - không cần layout
  {
    path: "/unauthorized",
    element: <Unauthorized />, // 403 Forbidden
  },
  {
    path: "/404",
    element: <NotFound />, // 404 Not Found
  },
  // 👈 Catch-all route - phải đặt cuối cùng
  {
    path: "*",
    element: <NotFound />, // Bất kỳ route nào không match sẽ hiển thị 404
  },
];
