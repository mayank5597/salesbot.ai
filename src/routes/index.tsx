import { Suspense, lazy } from "react";
import type { RouteObject } from "react-router";
import PageLoading from "../components/loading";
import BasePage from "../pages/basePage";
import AuthGuard from "./authGuard";
import AllFiles from "../pages/adminDashboard/pages/allFiles";
import ErrorPage from "../pages/errorPage";
import FilesByFolder from "../pages/adminDashboard/pages/filesByFolder";
import ManageCategory from "../pages/adminDashboard/pages/manageCategory";
import SowNda from "../pages/adminDashboard/pages/sowNda/sowNda";
import Presentations from "../pages/adminDashboard/pages/presentations";
import CaseStudies from "../pages/adminDashboard/pages/caseStudies";

const Loadable = (Component: any) => (props: JSX.IntrinsicAttributes) =>
  (
    <Suspense fallback={<PageLoading />}>
      <Component {...props} />
    </Suspense>
  );

// *  AUTHENTICATION PAGES
const Login = Loadable(lazy(() => import("../pages/login")));

//  * HOME PAGE
const Home = Loadable(lazy(() => import("../pages/adminDashboard")));

//  * User Dashboard
const User = Loadable(lazy(() => import("../pages/userDashboard")));

const routes: RouteObject[] = [
  {
    path: "/",
    element: <BasePage />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/home",
        element: <Home />,
        children: [
          {
            path: "allFiles",
            element: <AllFiles />,
          },
          {
            path: "manageCategory",
            element: <ManageCategory />,
          },
          {
            path: "presentations",
            element: <Presentations />,
          },
          {
            path: "caseStudies",
            element: <CaseStudies />,
          },
          {
            path: "allFiles/:folderId",
            element: <FilesByFolder />,
          },
          {
            path: "sow",
            element: <SowNda />,
          },
          {
            path: "*",
            element: <ErrorPage />,
          },
        ],
      },
      {
        path: "/user",
        index: true,
        element: <User />,
      },
    ],
  },
];

export default routes;
