import { createBrowserRouter } from "react-router-dom";
import ClientLayout from "../layouts/ClientLayout";
import AdminLayout from "../layouts/AdminLayout"
import StoreLayout from "../layouts/StoreLayout"
import ClientSite from "../Client/page/dashboard/ClientSite";
import Terms from "../Client/page/Terms/Terms";
import ClientLogin from "../Client/page/login/ClientLogin";
import ClientRegister from "../Client/page/register/ClientRegister";
import AboutUs from "../Client/page/AboutUs/AboutUs";
import ContactUs from "../Client/page/Contact/Contact";
import Wishlist from "../Client/order/Wishlist/Wishlist"
import Cart from "../Client/order/CartItems/CartItems"
import AdminDashboard from "../admin/AdminDashboard";
import StoreDashboard from "../store/StoreDashboard";

const Route = createBrowserRouter([
    // client site
  {
    path: '/',
    element: <ClientLayout />,
    children: [
      { path: '/', element: <ClientSite /> },
      { path: '/login', element: <ClientLogin /> },
      { path: '/register', element: <ClientRegister /> },
      { path: '/createStore', element: <Terms /> },
      { path: '/aboutUs', element: <AboutUs /> },
      { path: '/contact', element: <ContactUs /> },
      { path: '/wishlist', element: <Wishlist/> },
      { path: '/cart', element: <Cart/> },
    ],
  },

    // admin
  {
    path: '/',
    element: <AdminLayout />,
    children: [
      { path: 'dashboard', element: <AdminDashboard/> },
    
    ],
  },

  // store
  {
    path: '/store',
    element: <StoreLayout />,
    children: [
      { path: 'dashboard', element: <StoreDashboard/>},

    ],
  },
])

export default Route;