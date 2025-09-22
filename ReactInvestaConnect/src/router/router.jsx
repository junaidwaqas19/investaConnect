import { createBrowserRouter, Navigate  } from 'react-router-dom';
import ProtectedLayout from '../layouts/ProtectedLayout';
import AuthLayout from '../layouts/AuthLayout';
import Login from '../pages/auth/Login';
import SignUp from '../pages/auth/SignUp';
import InvestorSignUp from '../pages/auth/InvestorSignUp';
import CreatorSignUp from '../pages/auth/CreatorSignUp'
import ForgotPassword from '../pages/auth/ForgotPassword';
import UpdatePassword from '../pages/auth/UpdatePassword';
import UpdatePasswordConfirm from '../pages/auth/UpdatePasswordConfirm';
import Home from '../pages/Home';
import Explore from '../pages/Explore';
import ItemDetail from '../pages/ItemDetail';
import UserDetail from '../pages/UserDetail';
import CreateIdea from '../pages/CreateIdea';
import UserProfile from '../pages/UserProfile';

const CreateRouter = createBrowserRouter([
  {
    path: "/",
    element: <ProtectedLayout />,
    children: [
        {
          path: "",
          element: <Navigate to={"/login"} replace />,
        },
        {
          path: "home",
          element: <Home />
        },
        {
          path: "explore",
          element: <Explore />
        },
        {
          path: "detail/:id",
          element: <ItemDetail />
        },
        {
          path: "user",
          element: <UserDetail />
        },
        {
          path: "user-profile/:id",
          element: <UserProfile />
        },
        {
          path: "create",
          element: <CreateIdea />
        },
        {
          path: "create/edit/:id",
          element: <CreateIdea />
        },
      ]
  },
  {
    path: "/",
    element: <AuthLayout />,
    children: [
        {
          path: "login",
          element: <Login />
        },
        {
          path: "signup",
          element: <SignUp />
        },
        {
          path: "signup/investor",
          element: <InvestorSignUp/>
        },
        {
          path: "signup/creator",
          element: <CreatorSignUp />
        },
          
        {
          path: "forgot",
          element: <ForgotPassword />
        },
        {
          path: "update",
          element: <UpdatePassword />
        },
        {
          path: "success",
          element: <UpdatePasswordConfirm />
        },
      ]
  },
  {
    path: "*",
    element: <>notfound - 404</>
  },
]);
export default CreateRouter;