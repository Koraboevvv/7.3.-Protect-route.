import { lazy, Suspense } from "react";
import { useRoutes } from "react-router-dom";
import Messages from "./pages/dashboard/Messages";
import Settings from "./pages/dashboard/Settings";
import Reports from "./pages/dashboard/Reports";
import Support from "./pages/dashboard/Support";
// import Home from "./pages/Home"
// import About from "./pages/About"
// import Contact from "./pages/Contact"
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Layout = lazy(() => import("./pages/Layout"));
const Login = lazy(() => import("./pages/Login"));
const Auth = lazy(() => import("./pages/Auth"));
const Stattistic = lazy(() => import("./pages/dashboard/Stattistic"));
const Products = lazy(() => import("./pages/dashboard/Products"));
const Users = lazy(() => import("./pages/dashboard/Users"));

const App = () => {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        {useRoutes([
          {
            path: "/",
            element: <Layout />,
            children: [
              { index: true, element: <Home /> },
              { path: "/about", element: <About /> },
              { path: "/contact", element: <Contact /> },
            ],
          },
          {
            path: "/",
            element: <Auth />,
            children: [
              {
                path: "dashboard",
                element: <Dashboard />,
                children: [
                  { index: true, element: <Stattistic /> },

                  {
                    path: "users",
                    element: <Users />,
                    children: [
                      { index: true, element: <div>Active user</div> },
                      { path: "archive", element: <div>Archive user</div> },
                      { path: "deleted", element: <div>Deleted user</div> },
                    ],
                  },

                  {
                    path: "products",
                    element: <Products />,
                    children: [
                      { index: true, element: <div>All products</div> },
                      {
                        path: "in-stock",
                        element: <div>In stock products</div>,
                      },
                      {
                        path: "out-of-stock",
                        element: <div>Out of stock products</div>,
                      },
                    ],
                  },

                  {
                    path: "messages",
                    element: <Messages />,
                    children: [
                      { index: true, element: <div>Inbox messages</div> },
                      { path: "sent", element: <div>Sent messages</div> },
                      {
                        path: "archived",
                        element: <div>Archived messages</div>,
                      },
                    ],
                  },

                  {
                    path: "settings",
                    element: <Settings />,
                    children: [
                      { index: true, element: <div>Profile settings</div> },
                      { path: "account", element: <div>Account settings</div> },
                      {
                        path: "notifications",
                        element: <div>Notification settings</div>,
                      },
                    ],
                  },

                  {
                    path: "reports",
                    element: <Reports />,
                    children: [
                      { index: true, element: <div>Daily reports</div> },
                      { path: "monthly", element: <div>Monthly reports</div> },
                      { path: "yearly", element: <div>Yearly reports</div> },
                    ],
                  },

                  {
                    path: "support",
                    element: <Support />,
                    children: [
                      { index: true, element: <div>Tickets</div> },
                      { path: "faq", element: <div>FAQ</div> },
                      { path: "chat", element: <div>Live Chat</div> },
                    ],
                  },
                ],
              },
            ],
          },
          {
            path: "/login",
            element: <Login />,
          },
        ])}
      </Suspense>
    </div>
  );
};

export default App;
