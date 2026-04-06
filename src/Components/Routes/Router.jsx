import { createBrowserRouter } from "react-router-dom";
import Home from "../Home/Home";
import MainLayout from "../MainLayout";
import Error from "../ErrorPage/Error";
import AllBooks from "../Home/AllBooks";
import Bookdetails from "../Bookdetailes/Bookdetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/books",
        element: <AllBooks />,
      },
      {
        path: "/bookdetails/:id",
        element: <Bookdetails />,
        loader: () => fetch("/booksData.json"),
      },
    ],
  },
]);