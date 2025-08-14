import { Outlet, useNavigate } from "react-router-dom";
import ROUTE_LINKS from "../constants/route-links";
import LoadingScreen from "./LoadingScreen";
import { Box } from "@mui/material";

// type ProtectRouteProps = {};

const ProtectRoute = () => {
  const navigate = useNavigate();
  const isLoggedIn = false;
  if (!isLoggedIn) {
    navigate(ROUTE_LINKS.login);
  }
  return isLoggedIn ? (
    <Outlet />
  ) : (
    <Box height={"100vh"} minHeight={"max-content"}>
      <LoadingScreen />
    </Box>
  );
};

export default ProtectRoute;
