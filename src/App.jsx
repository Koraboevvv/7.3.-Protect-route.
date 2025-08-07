import { lazy, Suspense } from "react"
import { useRoutes } from "react-router-dom"
// import Home from "./pages/Home"
// import About from "./pages/About"
// import Contact from "./pages/Contact"
const Home = lazy(() => import("./pages/Home"))
const About = lazy(() => import("./pages/About"))
const Contact = lazy(() => import("./pages/Contact"))
const Dashboard = lazy(() => import("./pages/Dashboard"))
const Layout = lazy(() => import("./pages/Layout"))
const Login = lazy(() => import("./pages/Login"))
const Auth = lazy(() => import("./pages/Auth"))
const Stattistic = lazy(() => import("./pages/dashboard/Stattistic"))
const Products = lazy(() => import("./pages/dashboard/Products"))
const Users = lazy(() => import("./pages/dashboard/Users"))

const App = () => {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        {
          useRoutes([
            {
              path: "/",
              element: <Layout />,
              children: [
                {
                  index: true,
                  element: <Home />
                },
                {
                  path: "/about",
                  element: <About />
                },
                {
                  path: "/contact",
                  element: <Contact />
                },
              ]
            },
            {
              path: "/",
              element: <Auth />,
              children: [
                {
                  path: "dashboard",
                  element: <Dashboard />,
                  children: [
                    {
                      index: true,
                      element: <Stattistic />
                    },
                    {
                      path: "users",
                      element: <Users />,
                      children: [
                        {
                          index:true,
                          element: <div>Active user</div>,
                        },
                        {
                          path: "archive",
                          element: <div>Archive user</div>,
                        },
                        {
                          path: "deleted",
                          element: <div>Deleted user</div>,
                        },
                      ]
                    },
                    {
                      path: "products",
                      element: <Products />
                    },
                  ]
                },

              ]
            },
            {
              path: "/login",
              element: <Login />
            },
          ])
        }
      </Suspense>
    </div>
  )
}

export default App













// React router dom

// Protect route
// Code splitting
// lazy load