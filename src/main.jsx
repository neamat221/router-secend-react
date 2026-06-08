import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./components/Root/Root.jsx";
import Home from "./components/Home/Home.jsx";
import Mobile from "./components/Mobile/Mobile.jsx";
import Laptop from "./components/Laptop/Laptop.jsx";
import One from "./components/One/One.jsx";
import Users from "./components/Users/Users.jsx";
import Users2 from "./components/Users2/users2.jsx";
import UserDete from "./components/UserDete/UserDete.jsx";
import Posys from "./components/Posts/Posys.jsx";

const userPromise = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json(),
);

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "mobile", Component: Mobile },
      { path: "laptop", Component: Laptop },
      { path: "one", Component: One },
      {
        path: "users",
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        Component: Users,
      },
      {
        path: "users2",
        element: (
          <Suspense fallback={<span>loading.....</span>}>
            <Users2 userPromise={userPromise} />
          </Suspense>
        ),
      },
      {
        path: "users/:userId",
        loader: ({ params }) => {
          return fetch(
            `https://jsonplaceholder.typicode.com/users/${params.userId}`,
          ).then((res) => res.json());
        },
        Component: UserDete,
      },
      {
        path: "Posts",
        loader: () => fetch("https://jsonplaceholder.typicode.com/posts"),
        Component: Posys,
      },
    ],
  },

  {
    path: "about",
    element: <div>about me for component</div>,
  },
  {
    path: "blog",
    element: <div>all my blog</div>,
  },
  {
    path: "app",
    Component: App,
  },
  {
    path: "app2",
    element: <App></App>,
  },
  // {
  //   path: "*",
  //   element: <h3>404</h3>,
  // },
  {
    path: "*",
    element: (
      <div className="min-h-screen flex flex-col items-center justify-center text-center">
        <img
          src="https://illustrations.popsy.co/amber/crashed-error.svg"
          alt="404 Not Found"
          className="w-80 mb-6"
        />
        <h1 className="text-6xl font-bold text-red-500">404</h1>
        <p className="text-xl mt-2">Oops! Page Not Found</p>
      </div>
    ),
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={router} />
  </StrictMode>,
);
