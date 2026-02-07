import { Box } from "@mui/material";
import React, { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import AdminPanelDrawer from "../../components/adminPanelDrawer/adminPanelDrawer";
import { styled, useTheme } from "@mui/material/styles";
import AdminAppBar from "../../components/adminAppBar";
import { useDispatch, useSelector } from "react-redux";
import { saveSelectedSideMenu } from "../../redux/common";

const drawerWidth = 380;

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })<{
  open?: boolean;
}>(({ theme, open }) => ({
  flexGrow: 1,
  height: "100vh",

  transition: theme.transitions.create("margin", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  marginLeft: `-${drawerWidth}px`,
  ...(open && {
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
    marginLeft: 0,
  }),
}));
const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedItem = useSelector(
    (state: any) => state.common.selectedSideMenu
  );
  const dispatch = useDispatch();
  useEffect(() => {
    if (location.pathname == "/home") {
      navigate("allFiles");
      dispatch(saveSelectedSideMenu({ selectedItem: "allFiles" }));
    } else {
      navigate(selectedItem);
    }
  }, [selectedItem]);
  useEffect(() => {
    if (location.pathname == "/home") {
      navigate("allFiles");
      dispatch(saveSelectedSideMenu({ selectedItem: "allFiles" }));
    }
  }, [location]);
  return (
    <Box sx={{ display: "flex" }}>
      <AdminPanelDrawer drawerWidth={drawerWidth} />
      <Main open={true}>
        <Box
          sx={{
            padding: "1.5rem",
            background: "#141518",
            height: "100%",
          }}
        >
          <AdminAppBar />
          <div style={{ marginTop: "1rem" }}>
            <Outlet />
          </div>
        </Box>
      </Main>
    </Box>
  );
};
export default AdminDashboard;
