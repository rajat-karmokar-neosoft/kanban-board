import { Box } from "@mui/material";
import Loading from "./Loading";

const LoadingScreen = () => {
  return (
    <Box
      display={"flex"}
      justifyContent={"center"}
      alignItems={"center"}
      height={"100%"}
      width={"100%"}
      bgcolor={"#0005"}
    >
      <Loading />
    </Box>
  );
};

export default LoadingScreen;
