import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import RootLayout from "../layouts/root-layout/RootLayout";
import Home from "../pages/home/Home";
import ServicesLayout from "../layouts/services-layout/ServicesLayout";
import ServiceDetails from "../components/service-details/ServiceDetails";
import PageNotFound from "../pages/page-not-found/PageNotFound";
import NotFound from "../components/not-found/NotFound";
import Services from "../pages/services/Services";
import { petServicesLoader } from "../loaders/petServicesLoader";
import AuthLayout from "../layouts/auth-layout/AuthLayout";
import Register from "../components/register/Register";
import Login from "../components/login/Login";
import ProtectedRoute from "./ProtectedRoute";
import MyProfile from "../pages/my-profile/MyProfile";
import ForgotPassword from "../components/forgot-password/ForgotPassword";

const router = createBrowserRouter([
    {
        path: '/',
        Component: RootLayout,
        errorElement: <PageNotFound />,

        children: [
            {
                path: '/',
                Component: Home,
                loader: petServicesLoader,
                errorElement: <PageNotFound />
            },
            {
                path: 'my-profile',
                element: <ProtectedRoute>
                    <MyProfile />
                </ProtectedRoute>,
                loader: petServicesLoader,
                errorElement: <NotFound message={"Service Details Not Found"} />
            }
        ]
    },
    {
        path: '/services',
        Component: ServicesLayout,
        errorElement: <PageNotFound />,

        children: [
            {
                index: true,
                loader: petServicesLoader,
                Component: Services
            },
            {
                path: ':id',
                element: <ProtectedRoute>
                    <ServiceDetails />
                </ProtectedRoute>,
                loader: petServicesLoader,
                errorElement: <NotFound message={"Service Details Not Found"}/>
            },
        ]
    },
    {
        path: '/authentication',
        Component: AuthLayout,

        children: [
            {
                path: 'register',
                Component: Register
            },
            {
                path: 'login',
                Component: Login
            },
            {
                path: 'forgot-password',
                Component: ForgotPassword
            }
        ]
    },
    {
        path: 'my-profile',
        element: <ProtectedRoute>
            <MyProfile />
        </ProtectedRoute>,
        loader: petServicesLoader,
        errorElement: <NotFound message={"Service Details Not Found"} />
    }
])

export default router;