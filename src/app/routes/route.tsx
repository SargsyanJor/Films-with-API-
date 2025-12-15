import { createBrowserRouter } from "react-router-dom";
import { Layout } from "../../components/template/Layout/Layout";
import { Films } from "../../components/pages/Home/Home";
import { FilmDetails } from "../../components/pages/FilmDetails/FilmDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <>Home</>
      },
      {
        path: "/films",
        element: <Films/>,
      },
      {
        path: "films/:id",
        element: <FilmDetails/>,
      }
    ],
  },
]);
