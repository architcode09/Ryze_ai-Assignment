import Home from "../pages/Home";
import About from "../pages/About";
import CaseStudies from "../pages/CaseStudies";

export const appRoutes = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/case-studies",
    element: <CaseStudies />,
  },
];
