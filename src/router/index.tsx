import { Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import { Typography } from "@mui/material";

import { MainLayout } from "../components/layout/MainLayout";
import { HomePage } from "../pages/HomePage";
import { TodosPage } from "../pages/TodosPage";
import { Spinner } from "../components/ui/Spinner";
import { LazyPageComponent } from "../pages/LazyPageLoader";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "todos",
        element: <TodosPage />,
      },
      {
        path: "lazy",
        element: (
          <Suspense fallback={<Spinner />}>
            <LazyPageComponent />
          </Suspense>
        ),
      },
      {
        path: "*",
        element: (
          <Typography variant="h4" sx={{ textAlign: "center", mt: 5 }}>
            404
          </Typography>
        ),
      },
    ],
  },
]);
