import { Routes, Route } from "react-router-dom";
import ROUTE_LINKS from "./constants/route-links";
import { lazy } from "react";
import ProtectRoute from "./components/ProtectRoute";

const Register = lazy(() => import("./pages/register/Register"));
const Login = lazy(() => import("./pages/login/Login"));
const Dashboard = lazy(() => import("./pages/dashboard/Dashboard"));
const Task = lazy(() => import("./pages/tasks/Task"));

export default function App() {
  return (
    <>
      <Routes>
        <Route path={ROUTE_LINKS.register} element={<Register />} />
        <Route path={ROUTE_LINKS.login} element={<Login />} />
        <Route element={<ProtectRoute />}>
          <Route path={ROUTE_LINKS.dashboard} element={<Dashboard />} />
          <Route path={ROUTE_LINKS.tasks} element={<Task />} />
        </Route>
      </Routes>
    </>
  );
}
