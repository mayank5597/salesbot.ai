import {
  AddCircleOutline,
  AddCircleSharp,
  Logout,
  Search,
} from "@mui/icons-material";
import styles from "./adminAppBar.module.scss";
import {
  AppBar,
  Avatar,
  Button,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Stack,
  TextField,
  Toolbar,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  DialogContentText,
  Tooltip,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import bellIcon from "../../assets/images/bellIcon.svg";
import dummyUser from "../../assets/images/dummyUser.png";
import { useDispatch, useSelector } from "react-redux";
import {
  logout,
  saveOpenAddFileDialog,
  saveOpenAddFolderDialog,
  saveOpenAddSowDialog,
  saveOpenAddCategDialog,
  saveSearchFieldFilter,
} from "../../redux/common";
import { useLocation, useNavigate } from "react-router";
const AdminAppBar = () => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const [openLogoutDialog, setOpenLogoutDialog] = useState(false);

  const searchedText = useSelector((state: any) => state.common.searchedText);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const onLogoutClick = () => {
    dispatch(logout());
    handleClose();
    navigate("/login", { replace: true });
  };

  return (
    <AppBar
      position="static"
      style={{ background: "transparent" }}
      elevation={0}
    >
      <Toolbar variant={"dense"}>
        <Stack
          width={"100%"}
          direction={"row"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
          <Stack
            direction={"row"}
            alignItems={"center"}
            spacing={2}
            width={"100%"}
          >
            {location.pathname === "/home/allFiles" ? (
              <>
                {/* <Button
                  onClick={() =>
                    dispatch(
                      saveOpenAddFolderDialog({ openAddFolderDialog: true })
                    )
                  }
                  startIcon={<AddCircleSharp />}
                  variant={"contained"}
                  sx={{
                    width: "10%",
                    textTransform: "capitalize",
                    borderRadius: 50,
                    background: "#7A5BFE",
                  }}
                >
                  New Folder
                </Button> */}
                <Button
                  onClick={() =>
                    dispatch(saveOpenAddFileDialog({ openAddFileDialog: true }))
                  }
                  startIcon={<AddCircleSharp />}
                  variant={"contained"}
                  className={styles.buttonWrapper}
                >
                  New File
                </Button>
              </>
            ) : null}
            {location.pathname === "/home/sow" ? (
              <>
                <Button
                  onClick={() =>
                    dispatch(saveOpenAddSowDialog({ openAddSowDialog: true }))
                  }
                  startIcon={<AddCircleSharp />}
                  variant={"contained"}
                  className={styles.buttonWrapper}
                >
                  Add SOW/NDA
                </Button>
              </>
            ) : null}
            {location.pathname === "/home/manageCategory" ? (
              <>
                <Button
                  onClick={() =>
                    dispatch(
                      saveOpenAddCategDialog({ openAddCategDialog: true })
                    )
                  }
                  startIcon={<AddCircleSharp />}
                  variant={"contained"}
                  className={styles.buttonWrapper}
                >
                  Add Category
                </Button>
              </>
            ) : null}
            <TextField
              onChange={(e) =>
                dispatch(
                  saveSearchFieldFilter({ searchedText: e?.target.value })
                )
              }
              value={searchedText}
              size={"small"}
              sx={{ width: "30%" }}
              variant={"outlined"}
              placeholder={"Search"}
              InputProps={{
                // endAdornment: <Search style={{ color: "#FFFFFF" }} />,
                style: {
                  background: "#383838",
                  color: "#ffffff",
                  borderRadius: "50px",
                },
              }}
            />
          </Stack>
          <Stack direction={"row"} spacing={2} alignItems={"center"}>
            {/* <Avatar
              style={{
                background: "#D5DDEA",
              }}
            >
              <img src={bellIcon} style={{ height: "20px", width: "20px" }} />
            </Avatar> */}
            <Tooltip title="logout">
              <IconButton
                onClick={(event: any) => handleClick(event)}
                size="small"
                sx={{ ml: 2 }}
                aria-controls={open ? "account-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={open ? "true" : undefined}
              >
                <Avatar alt="Travis Howard" sizes={"24"} src={dummyUser} />
              </IconButton>
            </Tooltip>
            <Menu
              anchorEl={anchorEl}
              id="account-menu"
              open={open}
              onClose={() => handleClose()}
              onClick={() => handleClose()}
              PaperProps={{
                elevation: 0,
                sx: {
                  overflow: "visible",
                  filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                  mt: 1.5,
                  "& .MuiAvatar-root": {
                    width: 32,
                    height: 32,
                    ml: -0.5,
                    mr: 1,
                  },
                  "&::before": {
                    content: '""',
                    display: "block",
                    position: "absolute",
                    top: 0,
                    right: 14,
                    width: 10,
                    height: 10,
                    bgcolor: "background.paper",
                    transform: "translateY(-50%) rotate(45deg)",
                    zIndex: 0,
                  },
                },
              }}
              transformOrigin={{ horizontal: "right", vertical: "top" }}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            >
              <MenuItem onClick={() => setOpenLogoutDialog(true)}>
                <ListItemIcon>
                  <Logout fontSize="small" />
                </ListItemIcon>
                Logout
              </MenuItem>
            </Menu>
          </Stack>
        </Stack>
      </Toolbar>
      <Dialog
        open={openLogoutDialog}
        onClose={() => {
          setOpenLogoutDialog(false);
        }}
      >
        <DialogTitle>{"Logout"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you want to Logout?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setOpenLogoutDialog(false)}
            variant={"outlined"}
          >
            Cancel
          </Button>
          <Button onClick={() => onLogoutClick()} variant={"contained"}>
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </AppBar>
  );
};

export default AdminAppBar;
