import React from "react";
import Home from "./Components/Home/Home.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Fruits from "./Components/Fruits/Fruits.jsx";
import Dairy from "./Components/Dairy/Dairy.jsx";
import SeaFood from "./Components/SeaFood/SeaFood.jsx";
import AllProducts from "./Components/AllProducts/AllProducts.jsx";
import Layout from "./Components/Layout/Layout.jsx";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/fruits",
          element: <Fruits />,
        },
        {
          path: "/Dairy",
          element: <Dairy />,
        },
        {
          path: "/SeaFood",
          element: <SeaFood />,
        },
        {
          path: "/allproducts",
          element: <AllProducts />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
