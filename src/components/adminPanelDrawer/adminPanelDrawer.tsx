import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";

import logo from "../../assets/images/logo.svg";
import Files from "../../assets/images/files.svg";
import Presentation from "../../assets/images/presentation.svg";
import selectedPresentation from "../../assets/images/selectedPresentation.png";
import BlackFiles from "../../assets/images/bfile.png";
import tickets from "../../assets/images/tickets.png";
import powerdBy from "../../assets/images/powered.png";
import selectedTickets from "../../assets/images/selectedTickets.png";
import { BusinessCenter, Dashboard, Category } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { saveSelectedSideMenu } from "../../redux/common";
const AdminPanelDrawer = ({ drawerWidth = 240, open = true }: any) => {
  const menuItems = [
    {
      id: "0",
      name: "All Files",
      icon: BlackFiles,
      selectedIcon: Files,
      type: "image",
      route: "allFiles",
    },
    // {
    //   id: "1",
    //   name: "Projects",
    //   icon: Dashboard,
    //   type: "icon",
    //   route: "projects",
    // },
    {
      id: "1",
      name: "Manage Category",
      icon: Category,
      selectedIcon: Category,
      type: "icon",
      route: "manageCategory",
    },
    {
      id: "2",
      name: "Presentations",
      icon: Presentation,
      selectedIcon: selectedPresentation,
      type: "image",
      route: "presentations",
    },
    {
      id: "3",
      name: "Case Studies",
      icon: BusinessCenter,
      type: "icon",
      route: "caseStudies",
    },
     {
      id: "4",
      name: "SOW/NDA List",
      icon: Dashboard,
      type: "icon",
      route: "sow",
    },
    {
      id: "5",
      name: "Tickets",
      icon: tickets,
      selectedIcon: selectedTickets,
      type: "image",
      route: "tickets",
    },
  ];
  const dispatch = useDispatch();
  const [selectedItem, setSelectedItem] = useState<any>(menuItems[0].id);

  useEffect(() => {}, []);

  const onMenuClick = (menu: any) => {
    setSelectedItem(menu.id);
    dispatch(saveSelectedSideMenu({ selectedSideMenu: menu.route }));
  };
  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          borderColor: "transparent",
          background: "#1B1C21"
        },
      }}
      variant="persistent"
      anchor="left"
      open={open}
    >
      <Stack style={{ padding: "4.2rem" }} spacing={4} alignItems={"center"}>
        <img
          src={logo}
          style={{ height: "50px", objectFit: "contain", width: "65%", paddingRight: "35px" }}
        />
        <List>
          {menuItems.map((item: any, index: any) => (
            <ListItem key={index} alignItems={"center"} style={{}}>
              <ListItemButton
                onClick={() => onMenuClick(item)}
                style={{
                  background:
                    selectedItem == item.id ? "#383838" : "transparent",
                  borderRadius: "50px",
                }}
              >
                <ListItemIcon
                  style={{
                    justifyContent: "center",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {item.type == "image" ? (
                    <img
                      src={
                        selectedItem == item.id ? item.selectedIcon : item.icon
                      }
                      style={{ width: "24px", height: "24px" }}
                    />
                  ) : (
                    <item.icon
                      style={{
                        color: selectedItem == item.id ? "white" : "#AAAAAB",
                      }}
                      color={"black"}
                    />
                  )}
                  <ListItemText style={{ marginLeft: "4px" }}>
                    <Typography
                      variant={"h6"}
                      color={selectedItem == item.id ? "white" : "#AAAAAB"}
                    >
                      {item.name}
                    </Typography>
                  </ListItemText>
                </ListItemIcon>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Stack>
     <Stack>
     <div
            style={{
              width: "100%",
              justifyContent: "center",
              display: "flex",
            }}
          >
            <img
              src={powerdBy}
              style={{ objectFit: "contain", height: "60px", width: "18rem" }}
            />
          </div>
     </Stack>
    </Drawer>
  );
};

export default AdminPanelDrawer;
