import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";

import FilterPage from "./FilterPage";
import { loader as FilterLoader } from "./Filter.loader";

const router = createBrowserRouter([
  {
    path: "/",
    element: <FilterPage />,
    loader: FilterLoader,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
