import { createBrowserRouter, RouterProvider } from "react-router-dom"
import SidebarLayout from "./SidebarLayout"

// Pages

import NotFound from "./pages/NotFound"

import CalCGPA from "./pages/CalCGPA"
import RecentCal from "./pages/RecentCal"
import Donate from "./pages/Donate"

import FAQ from "./pages/FAQ"
import ResultLinks from "./pages/ResultLinks"

const router = createBrowserRouter([
  {
    path: "/",
    element: <SidebarLayout />,
    children: [
      { index: true, element: <CalCGPA /> },
      { path: "RecentCal", element: <RecentCal /> },
      { path: "Donate", element: <Donate /> },
      { path: "ResultLinks", element: <ResultLinks /> },
      { path: "FAQ", element: <FAQ /> },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
