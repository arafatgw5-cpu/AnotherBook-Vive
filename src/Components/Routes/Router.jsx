import { createBrowserRouter } from "react-router";
import Home from "../Home/Home";
import MainLayout from "../MainLayout";
import Books from "../Pages/Books";
import Error from "../ErrorPage/Error";
// import Books from "../Pages/Books";

// import Error from "../../Pages/Error";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <Error />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/books',
        element: <Books />,
      }
    ],
  },
]);