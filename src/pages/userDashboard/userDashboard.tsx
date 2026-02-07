import React, { useEffect, useState, useRef } from "react";
import markdownit from "markdown-it";

import "./userDashboard.scss";
// import images
import Logo from "../../assets/images/logo.svg";
import ai from "../../assets/images/ai.svg";
import blockChain from "../../assets/images/blockChain.svg";
import boyProfile from "../../assets/images/boyProfile.svg";
import researchBot from "../../assets/images/researchBot.svg";
import chatBot from "../../assets/images/fav.png";
import powerdBy from "../../assets/images/powered.png";
import text from "../../assets/images/text.png";
import picture from "../../assets/images/picture.png";
import mic from "../../assets/images/mic.png";
import googleIcon from "../../assets/images/googleIcon.svg";

import { useNavigate } from "react-router";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useDispatch, useSelector } from "react-redux";
import { getCopy } from "../../helpers/helper";
import { logout, saveUserCurrentQuery } from "../../redux/common";
import {
  FileDownloadOutlined,
  LogoutOutlined,
  PictureAsPdf,
  Send,
} from "@mui/icons-material";
import { APP_BASE_URL, getApi, postApi } from "../../api/apiRouter";
import { googleLogout } from "@react-oauth/google";
import TableView from "../../components/tableView";
import { isEmptyObject } from "../../helpers/helper";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";
import {
  Card,
  Grid,
  Icon,
  IconButton,
  Stack,
  Avatar,
  TextField,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Typography,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  DialogContentText,
  Tooltip,
  TableContainer,
  Paper,
  Table,
  TableHead,
  styled,
  TableRow,
  TableBody,
  tableCellClasses,
  TableCell,
} from "@mui/material";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import Typewriter from "../../components/typewritter/typewritter";

const UserDashboard = () => {
  const md = new markdownit();

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [inputtext, setInputText] = useState("");
  const userData = useSelector((state: any) => state.common.userData);
  const [queryList, setQueryList] = useState<Array<any>>([]);
  const token = useSelector((state: any) => state.common.token);
  const currentQuery = useSelector(
    (state: any) => state.common.userCurrentQuery
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [filePreview, setFilePreview] = useState("");
  const [chatSessionId, setChatSessionId] = useState("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isQueryListLoading, setIsQueryListLoading] = useState<boolean>(false);
  const [isHistory, setIsHistory] = useState<boolean>(false);
  const [downloadProgress, setDownloadProgress] = useState<{
    [key: string]: boolean;
  }>({});
  const [downloadPdfProgress, setDownloadPdfProgress] = useState<{
    [key: string]: boolean;
  }>({});
  const [openMsaNdaList, setOpenMsaNdaList] = useState<boolean>(false);
  // const [msaNdaList, setMsaNdaList] = useState<Array<any>>([]);
  const [categories, setCategories] = useState<any>([]);
  const [sow, setSOW] = useState<Array<any>>([]);
  const [openLogoutDialog, setOpenLogoutDialog] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {},
    [`&.${tableCellClasses.body}`]: {
      fontSize: 14,
    },
  }));
  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    "&:nth-of-type(odd)": {
      backgroundColor: "#EFF3F9",
    },
    "&:last-child td, &:last-child th": {
      border: 0,
    },
  }));

  const columns = [
    {
      id: "0",
      name: "Project Name",
      field: "projectName",
    },
    {
      id: "01",
      name: "Client",
      field: "client",
    },
    {
      id: "02",
      name: "Category",
      field: "sowNdaCategory",
    },
    {
      id: "03",
      name: "Country",
      field: "countryId",
    },
  ];
  const userNameByLogin = userData.userDetails.name.split(" ")[0];
  useEffect(() => {
    if (userData !== null && Object.keys(userData).includes("admin")) {
      navigate("/error");
    }
    dispatch(saveUserCurrentQuery({ userCurrentQuery: [] }));
    if (!isEmptyObject(token)) {
      getQueryList();
      // getMsaNdaList();
    } else {
    }
  }, []);

  useEffect(() => {
    getAllSOW();
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [currentQuery]);

  const onDownloadClick = () => {
    // Convert list data to CSV format
    const csvContent =
      "data:text/csv;charset=utf-8," +
      sow
        .map((row) => {
          return Object.values(row).join(",");
        })
        .join("\n");

    // Create a link element to trigger the download
    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.setAttribute("download", "list_data.csv");

    // Append the link to the document body and trigger the download
    document.body.appendChild(link);
    link.click();
    // Clean up
    document.body.removeChild(link);
  };

  const getQueryList = () => {
    console.log(userData);
    setIsQueryListLoading(true);
    getApi("chat/newChat", true, token, {})
      .then((response: any) => {
        if (response.status_code === 200) {
          setQueryList(response.data);
          setIsQueryListLoading(false);
        }
      })
      .catch((err: any) => {
        console.log(err);
        setIsQueryListLoading(false);
      });
  };

  const theme = createTheme({
    palette: {
      primary: {
        main: "#2F2F2F",
      },
    },
  });

  const onSendClick = (quickMessage: string | null = null) => {
    setIsHistory(false);
    setInputText("");
    let copy = getCopy(currentQuery);
    if (currentQuery.length === 0) {
      copy.push({
        type: "user",
        name: userNameByLogin,
        message: quickMessage ? quickMessage : inputtext,
      });
    } else {
      copy.push({
        type: "user",
        name: userNameByLogin,
        message: quickMessage ? quickMessage : inputtext,
      });
    }
    dispatch(saveUserCurrentQuery({ userCurrentQuery: copy }));
    setTimeout(() => {
      saveChatAPI(copy, quickMessage ? quickMessage : inputtext);
    }, 200);
  };

  const onClickQuery = (id: any) => {
    setInputText("");
    setIsLoading(true);

    getApi("users/chat/allHistory/" + id, true, token, {})
      .then((response: any) => {
        // console.log("04040404040 Get API ===>>", response);
        if (response.status_code === 200) {
          let arra = getCopy([]);
          response.data.chatHistory.map((item: any, index: any) => {
            if (index === 0) {
              setChatSessionId(item.id);
            }
            arra.push(
              {
                type: "user",
                name: userNameByLogin,
                message: item.userSearchText,
              },
              {
                type: "admin",
                name: response.data.botName,
                message: item.salesBotResponse,
                options: item?.fileTypesList,
                files: item.files,
                item: item,
              }
            );
          });
          dispatch(saveUserCurrentQuery({ userCurrentQuery: arra }));
          setIsHistory(true);
          setIsLoading(false);
        }
      })
      .catch((err: any) => {
        console.log(err);
        setIsLoading(false);
      });
  };

  const saveChatAPI = (copy: any, inputData: any) => {
    postApi(
      "https://salesbot-api2.mobileprogramming.net/document-parser",
      true,
      token,
      {},
      chatSessionId !== ""
        ? { searchTerm: inputData, chatSessionId: chatSessionId }
        : { query: inputData, userId: userData?.userDetails?.id }
    )
      .then((response: any) => {
        // setChatSessionId(response.data.chatResponse.chatSessionId);
        // console.log(
        //   "1010101010 POST API===>>",
        //   response.file_urls,
        //   copy.length
        // );
        if (copy.length == 0) {
          copy.push({
            type: "admin",
            name: "salesbot",
            // message: response.data.chatResponse.response,
            message: response.chat_results,
            files: response?.file_urls || [],
            options: response.data?.fileTypesList,
            responseKeys: Object.keys(response.chat_results) || [],
          });
          getQueryList();
          dispatch(saveUserCurrentQuery({ userCurrentQuery: copy }));
        } else {
          let arra = [...copy];
          // arra.push({
          //   type: "admin",
          //   name: "salesbot",
          //   // message: response.data.chatResponse.response,
          //   message: response?.chat_results,
          //   files: response?.file_urls || [],
          //   // options: response.chat_results,
          //   // data: response.chat_results,
          //   responseKeys: Object.keys(response?.chat_results) || [],
          // });
          let resObj: any = { type: "admin", name: "salesbot" };
          if (response?.chat_results) {
            resObj.message = response?.chat_results;
            resObj.responseKeys = Object.keys(response?.chat_results) || [];
          } else {
            resObj.files = response?.file_urls || [];
          }
          arra.push({ ...resObj });
          getQueryList();
          dispatch(saveUserCurrentQuery({ userCurrentQuery: arra }));
        }
      })
      .catch((error: any) => {
        console.log(error);
      });
  };

  const handleClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const getAllSOW = () => {
    getApi("users/sow-nda-listing", true, token, {})
      .then((response: any) => {
        if (response.status_code === 200) {
          for (const sow of response.data) {
            console.log("data", sow);
            categories.map((category: any) => {
              if (sow["sowNdaCategory"] === category.id) {
                sow["sowNdaCategory"] = category.name;
              }
            });
          }
          setSOW(response.data);
          console.log(sow);
        }
      })
      .catch((err: any) => {
        console.log(err);
      });
  };

  const getfilesByFileType = (payload: any, name: any) => {
    let copy = getCopy(currentQuery);

    postApi(
      "users/chat",
      true,
      token,
      {},
      chatSessionId != "" ? payload : { searchTerm: inputtext }
    )
      .then((response: any) => {
        setChatSessionId(response.data.chatResponse.chatSessionId);
        // console.log("9090909090 After Select Options Post API===>>", response);

        // arra.push(
        //   {
        //     type: "user",
        //     name: userData.userDetails.name,
        //     message: item.userSearchText,
        //   },
        //   {
        //     type: "admin",
        //     name: response.data.botName,
        //     message: item.salesBotResponse,
        //     options: item?.fileTypesList,
        //     files: item.files,
        //     item: item
        //   }
        // );
        if (copy.length == 0) {
          copy.push(
            {
              type: "user",
              name: userData?.userDetails.name,
              message: response?.data?.userSearchText,
            },
            {
              type: "admin",
              name: response.data.chatResponse.name,
              message: response.data.chatResponse.response,
              files: response.data.files,
              baseUrl: response.data.baseUrl,
              data: response.data,
            }
          );
          getQueryList();
          dispatch(saveUserCurrentQuery({ userCurrentQuery: copy }));
        } else {
          let arra = [...copy];
          arra.push(
            {
              type: "user",
              name: userData?.userDetails.name,
              message: response?.data?.userSearchText,
            },
            {
              type: "admin",
              name: response.data.chatResponse.name,
              message: response.data.chatResponse.response,
              files: response.data.files,
              baseUrl: response.data.baseUrl,
              data: response.data,
            }
          );
          getQueryList();
          dispatch(saveUserCurrentQuery({ userCurrentQuery: arra }));
        }
      })
      .catch((error: any) => {
        console.log(error);
      });
    // console.log(id, name, "filetype");
    // getApi(`admins/fileTypes/${id}/files`, true, token, {})
    // .then((response: any) => {
    //   console.log("response ===>>>", response)
    //   if (response.status_code === 200) {

    //     setFiles(response.data.files);
    //   }
    // })
    // .catch((err: any) => {
    //   console.log(err);
    // });
  };
  // console.log(files, 'files')
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const fileContent = reader.result as string;
        setFilePreview(fileContent);
      };
      reader.readAsDataURL(file);
    }
  };

  const onPressDownloadFile = async (
    pdfUrl: string,
    fileName: string,
    fileId: any
  ) => {
    try {
      // Fetch the PDF file as a blob
      setDownloadProgress((prev) => ({ ...prev, [fileId]: true }));
      const response = await fetch(pdfUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${fileName}`;
      link.style.display = "none";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading PDF:", error);
    } finally {
      setDownloadProgress((prev) => ({ ...prev, [fileId]: false }));
    }
  };

  const onPressDownloadPdf = async (fileName: any, fileId: any) => {
    try {
      // Fetch the PDF file as a blob
      setDownloadPdfProgress((prev) => ({ ...prev, [fileId]: true }));
      const getFileNameWithoutMimeType = fileName.split(".")[0];
      const responseFile = await fetch(
        `https://salesbot-api.mobileprogramming.net/api/v1/admins/files/pdfDownload/name/${userData?.userDetails?.id}/${getFileNameWithoutMimeType}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/pdf",
          },
        }
      );
      if (!responseFile.ok) {
        throw new Error("Network response was not ok");
      }
      const blob = await responseFile.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${getFileNameWithoutMimeType}`;
      link.style.display = "none";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading PDF:", error);
    } finally {
      setDownloadPdfProgress((prev) => ({ ...prev, [fileId]: false }));
    }
  };

  return (
    <Grid container spacing={0} height={"100vh"}>
      <Grid item xs={12} lg={3} md={3} style={{ backgroundColor: "#171717" }}>
        <Stack
          height={"100%"}
          alignItems={"start"}
          justifyContent={"space-between"}
        >
          <Stack
            style={{ padding: "2rem", width: "calc(100% - 2rem" }}
            alignItems={"start"}
          >
            <Stack
              direction={"row"}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <img src={Logo} style={{ objectFit: "contain" }} />
            </Stack>
            <Dialog
              open={openMsaNdaList}
              onClose={() => {
                setOpenMsaNdaList(false);
              }}
            >
              <DialogTitle>
                <Typography variant={"h5"}>Our Clients</Typography>
              </DialogTitle>
              <DialogContent>
                <Button
                  onClick={onDownloadClick}
                  variant={"contained"}
                  sx={{
                    textTransform: "capitalize",
                    background: "#2F2F2F",
                    float: "right",
                    margin: "10px 0",
                  }}
                >
                  Download
                </Button>
                <TableContainer
                  component={Paper}
                  elevation={0}
                  sx={{ borderRadius: "4px", maxHeight: "25rem" }}
                >
                  <Table aria-label="simple table" size={"small"} stickyHeader>
                    <TableHead
                      sx={{
                        backgroundColor: "#26262C !important",
                        borderRadius: "8px",
                      }}
                    >
                      <StyledTableRow
                        sx={{
                          backgroundColor: "#26262C !important",
                          color: "#BCBFC5",
                        }}
                      >
                        {columns &&
                          columns?.map((column: any) => (
                            <StyledTableCell
                              key={column.field}
                              align="left"
                              sx={{
                                backgroundColor: "#26262C",
                                color: "#BCBFC5",
                              }}
                            >
                              {column.name}
                            </StyledTableCell>
                          ))}
                      </StyledTableRow>
                    </TableHead>
                    <TableBody>
                      {Array.isArray(sow) &&
                        sow.length > 0 &&
                        sow.map((row: any, index: any) => (
                          <StyledTableRow
                            key={index}
                            sx={{
                              backgroundColor: "#141518",
                            }}
                          >
                            {columns &&
                              columns.map((column: any) => (
                                <StyledTableCell
                                  key={column.field}
                                  style={{
                                    padding: "5px 17px",
                                    backgroundColor: "#141518",
                                    color: "#EEEEEE",
                                  }}
                                  align="left"
                                >
                                  {column.name === "Category"
                                    ? row.sowNdaRelatedCategory.name
                                    : column.name === "Country"
                                    ? row.sowNdaRelatedCountry.name
                                    : row[column.field]}
                                </StyledTableCell>
                              ))}
                          </StyledTableRow>
                        ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </DialogContent>
              <DialogActions>
                <Button
                  onClick={() => {
                    setOpenMsaNdaList(false);
                  }}
                  variant={"outlined"}
                >
                  Cancel
                </Button>
              </DialogActions>
            </Dialog>
            <span className="dashboardMenuTitle">Your Recent Queries</span>
            <Stack
              width={"100%"}
              style={{ height: "400px", overflowY: "auto" }}
            >
              <Typography>
                {!isQueryListLoading && !queryList.length && (
                  <div className="dashboardMenuDesc">
                    Find a case study for blockchain integration Do we have a
                    client project of AI? Is there a case study available for
                    Meta? Provide a PDF of our clients name. eCommerce project
                    case study
                  </div>
                )}
              </Typography>
              {isQueryListLoading ? (
                <div
                  style={{
                    height: "50vh",
                    alignContent: "center",
                    textAlign: "center",
                  }}
                >
                  <CircularProgress size={24} />
                </div>
              ) : (
                <List sx={{ width: "100%", maxWidth: 360 }}>
                  {queryList.map((item: any, index: any) => (
                    <ListItem
                      key={index}
                      alignItems={"center"}
                      style={{
                        padding: "0px",
                        color: "#ffffff",
                      }}
                    >
                      <ListItemButton
                        component="a"
                        onClick={() => onClickQuery(item["id"])}
                      >
                        <ListItemText primary={item["userSearchText"]} />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              )}
            </Stack>
          </Stack>
          <Stack spacing={2} className="userDetailContainer">
            <Stack
              width={"100%"}
              direction={"row"}
              spacing={2}
              alignItems={"center"}
            >
              {userData.userDetails?.picture ? (
                <Avatar alt="Profile" src={userData.userDetails?.picture} />
              ) : (
                <AccountCircleOutlinedIcon
                  style={{ color: "#fff", fontSize: "36px" }}
                />
              )}
              <Typography className="textUserName">
                Hello {userNameByLogin}
              </Typography>
            </Stack>
            <Tooltip title="logout">
              <IconButton
                style={{ color: "#ffffff", margin: "0" }}
                onClick={() => setOpenLogoutDialog(true)}
              >
                <LogoutOutlined />
              </IconButton>
            </Tooltip>
          </Stack>
        </Stack>
      </Grid>
      <Grid
        item
        xs={12}
        lg={9}
        md={9}
        style={{ background: "#212121", height: "100%" }}
      >
        <Stack
          alignItems={"center"}
          height={"calc(100% - 84px)"}
          spacing={3}
          justifyContent={"space-between"}
          style={{
            paddingLeft: "1.5rem",
            paddingTop: "1.5rem",
            paddingRight: "1.5rem",
          }}
        >
          <div className="headerBtnCtn">
            <Stack direction={"row"} style={{ marginTop: "25px" }}>
              <ThemeProvider theme={theme}>
                <Button
                  className="buttonCTA"
                  variant="contained"
                  size="large"
                  color="primary"
                  onClick={() => {
                    setInputText("");
                    setChatSessionId("");
                    dispatch(saveUserCurrentQuery({ userCurrentQuery: [] }));
                  }}
                >
                  <AddCircleOutlinedIcon
                    style={{
                      marginRight: "10px",
                      color: "#ffffff",
                    }}
                  ></AddCircleOutlinedIcon>
                  New Request
                </Button>
                <Button
                  className="buttonCTA"
                  style={{
                    marginLeft: "1rem",
                  }}
                  variant="contained"
                  size="large"
                  color="primary"
                  onClick={() => {
                    setOpenMsaNdaList(true);
                  }}
                >
                  <AddCircleOutlinedIcon
                    style={{
                      marginRight: "10px",
                      color: "#ffffff",
                    }}
                  ></AddCircleOutlinedIcon>
                  View Our Client
                </Button>
              </ThemeProvider>
            </Stack>
            <div
              style={{
                justifyContent: "center",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <span className="imageText">Go To</span>
              <img
                src={researchBot}
                style={{ objectFit: "contain", cursor: "pointer" }}
                onClick={() => {
                  window.open("https://chatbot.mobileprogramming.net/");
                }}
              />
            </div>
          </div>
          {Array.isArray(currentQuery) && currentQuery.length === 0 ? (
            <Stack width={"100%"}>
              <Grid container className="cardContainer">
                <Grid
                  item
                  xs={12}
                  lg={4}
                  md={3}
                  sx={{ padding: "0px !important" }}
                >
                  <div
                    className="cardWrapper"
                    onClick={(e) => {
                      const target = e.target as HTMLElement;
                      onSendClick(target.innerText);
                    }}
                  >
                    <img src={ai} alt="AI" />
                    <Typography className="cardText">
                      Find files with our AI sample work
                    </Typography>
                  </div>
                </Grid>
                <Grid
                  item
                  xs={12}
                  lg={4}
                  md={3}
                  sx={{ padding: "0px !important" }}
                >
                  <div
                    className="cardWrapper"
                    onClick={(e) => {
                      const target = e.target as HTMLElement;
                      onSendClick(target.innerText);
                    }}
                  >
                    <img src={blockChain} alt="blockChain" />
                    <Typography className="cardText">
                      Search for files with Blockchain case studies
                    </Typography>
                  </div>
                </Grid>
                <Grid
                  item
                  xs={12}
                  lg={4}
                  md={3}
                  sx={{ padding: "0px !important" }}
                >
                  <div
                    className="cardWrapper"
                    onClick={(e) => {
                      const target = e.target as HTMLElement;
                      onSendClick(target.innerText);
                    }}
                  >
                    <img src={boyProfile} alt="blockChain" />
                    <Typography className="cardText">
                      Find presentation deck on our Metaverse work
                    </Typography>
                  </div>
                </Grid>
              </Grid>
            </Stack>
          ) : isLoading ? (
            <CircularProgress size={24} />
          ) : (
            <div
              style={{ width: "100%", height: "600px", overflowY: "auto" }}
              ref={chatContainerRef}
            >
              {console.log(currentQuery, "current")}
              {currentQuery &&
                currentQuery.map((chat: any) => {
                  console.log("Chat ========>>>>>", chat);
                  return chat.type === "user" ? (
                    <div
                      style={{
                        width: "100%",
                        alignItems: "start",
                        display: "flex",
                      }}
                    >
                      <Card
                        style={{
                          maxWidth: "55%",
                          minWidth: "40%",
                          backgroundColor: "#242424",
                          padding: "0.8rem",
                          color: "#ffffff",
                        }}
                      >
                        <Stack spacing={2}>
                          <Stack direction={"row"} alignItems={"center"}>
                            <Avatar
                              src={userData.userDetails?.picture}
                              sizes={"small"}
                            />
                            <Typography style={{ marginLeft: "0.5rem" }}>
                              {chat.name}
                            </Typography>
                          </Stack>
                          <Typography variant={"h6"}>{chat.message}</Typography>
                        </Stack>
                      </Card>
                    </div>
                  ) : (
                    <div
                      style={{
                        width: "100%",
                        justifyContent: "end",
                        display: "flex",
                      }}
                    >
                      <Stack style={{ maxWidth: "55%", minWidth: "40%" }}>
                        {chat?.responseKeys?.length && (
                          <Card
                            style={{
                              padding: "0.8rem",
                              backgroundColor: "transparent",
                              color: "#ffffff",
                              boxShadow: "none",
                            }}
                          >
                            <Stack spacing={2}>
                              <Stack direction={"row"} alignItems={"center"}>
                                <Avatar src={chatBot} />
                                <Typography style={{ marginLeft: "0.5rem" }}>
                                  <img
                                    src={Logo}
                                    alt="Chat Image"
                                    style={{ width: "70px", height: "40px" }}
                                  />
                                </Typography>
                              </Stack>
                              <Typography variant={"h6"}>
                                <Typewriter text={chat.message} speed={50} />
                              </Typography>
                            </Stack>
                          </Card>
                        )}

                        {/* {chat?.options ? (
                          <>
                            {chat?.options.map((c: any) => {
                              return (
                                <Stack
                                  direction={"row"}
                                  style={{ marginTop: "30px" }}
                                >
                                  <ThemeProvider theme={theme}>
                                    <Button
                                      style={{
                                        textTransform: "capitalize",
                                        color: "#ffffff",
                                      }}
                                      variant="contained"
                                      size="large"
                                      color="primary"
                                      onClick={() => {
                                        let payload = {
                                          searchTerm: chat?.data?.searchTerm,
                                          isFileNameBasedSearch:
                                            chat?.data?.isFileNameBasedSearch,
                                          categoryId: chat?.data?.categoryId,
                                          fileTypeId: c.id,
                                          chatSessionId:
                                            chat?.data?.chatResponse
                                              ?.chatSessionId,
                                        };
                                        // console.log("payload ===>>>>", payload);
                                        getfilesByFileType(payload, c.name);
                                      }}
                                    >
                                      {c.name}
                                    </Button>
                                  </ThemeProvider>
                                </Stack>
                              );
                            })}
                          </>
                        ) : (
                          <></>
                        )} */}
                        <Stack
                          direction={"column"}
                          marginTop={2}
                          spacing={2}
                          className="filesBtnContainer"
                        >
                          {chat.files &&
                            chat.files.map((file: any, index: any) => {
                              // let fileName =
                              //   file.name +
                              //   file.documentFile
                              //     .substr(file.documentFile.length - 5)
                              //     .toUpperCase();
                              // let str1 = chat?.data?.baseUrl;
                              // let str2 = file?.documentFile;
                              // if (file?.documentFile?.startsWith("/")) {
                              //   str2 = file?.documentFile?.substring(1);
                              // }
                              // if (!chat?.data?.baseUrl?.endsWith("/")) {
                              //   str1 += "/";
                              // }
                              // let pdfUrl = str1 + str2;
                              // let fileDocumentType =
                              //   file.fileTypeDetails.fileTypeName ||
                              //   file.fileTypeDetails.name;
                              let fileName = file.split("/").pop();
                              return (
                                <div className="filesButtonWrapper">
                                  <Button
                                    variant={"contained"}
                                    disableRipple
                                    style={{
                                      cursor: "default",
                                      backgroundColor: "#2F2F2F",
                                      marginBottom: "4px",
                                      fontSize: "12px",
                                      textTransform: "capitalize",
                                      width: "100%",
                                    }}
                                  >
                                    {fileName}

                                    {!isHistory && (
                                      <>
                                        <Tooltip title="Download">
                                          <IconButton
                                            disabled={
                                              downloadProgress[
                                                `${fileName}${index}`
                                              ]
                                            }
                                            onClick={() =>
                                              onPressDownloadFile(
                                                file,
                                                fileName,
                                                `${fileName}${index}`
                                              )
                                            }
                                          >
                                            {downloadProgress[
                                              `${fileName}${index}`
                                            ] ? (
                                              <CircularProgress size={20} />
                                            ) : (
                                              <FileDownloadOutlined
                                                sx={{ color: "#EEEEEE" }}
                                              />
                                            )}
                                          </IconButton>
                                        </Tooltip>
                                        <Tooltip title="Download as PDF">
                                          <IconButton
                                            onClick={() =>
                                              onPressDownloadPdf(
                                                fileName,
                                                `${fileName}${index}`
                                              )
                                            }
                                          >
                                            {downloadPdfProgress[
                                              `${fileName}${index}`
                                            ] ? (
                                              <CircularProgress size={20} />
                                            ) : (
                                              <PictureAsPdf
                                                sx={{ color: "#EEEEEE" }}
                                              />
                                            )}
                                          </IconButton>
                                        </Tooltip>
                                      </>
                                    )}
                                  </Button>
                                </div>
                              );
                            })}
                        </Stack>
                      </Stack>
                    </div>
                  );
                })}
            </div>
          )}
          <TextField
            className="inputField"
            fullWidth
            value={inputtext}
            placeholder={"Type your request here"}
            id="fullWidth"
            onChange={(event: any) => {
              setInputText(event.target.value);
            }}
            onKeyDown={(event: any) => {
              if (event.keyCode === 13) {
                onSendClick();
              }
            }}
            sx={{
              border: "none",
              "& fieldset": { border: "none" },
            }}
            InputProps={{
              style: {
                color: "#EAEAEA",
                padding: "4px",
              },
              endAdornment: (
                <div>
                  <IconButton
                    onClick={() => onSendClick()}
                    sx={{ justifyContent: "center", display: "flex" }}
                  >
                    <Send
                      fontSize="large"
                      style={{
                        marginRight: "10px",
                        color: "#C3C3C3",
                      }}
                    />{" "}
                  </IconButton>
                </div>
              ),

              // :(
              //   <Stack direction={"row"} alignItems={"center"}>
              //     <IconButton
              //       sx={{ justifyContent: "center", display: "flex" }}
              //     >
              //       <input
              //         type="file"
              //         ref={fileInputRef}
              //         style={{ display: "none" }}
              //         onChange={handleFileChange}
              //       />
              //       <img
              //         src={picture}
              //         alt="Click to open file explorer"
              //         onClick={handleClick}
              //         style={{ cursor: "pointer" }}
              //       />
              //     </IconButton>
              //     <IconButton
              //       sx={{ justifyContent: "center", display: "flex" }}
              //     >
              //       <img src={mic} />
              //     </IconButton>
              //   </Stack>
              // ),
            }}
          />
        </Stack>
        <div
          style={{
            width: "100%",
            justifyContent: "center",
            display: "flex",
            backgroundColor: "#212121",
          }}
        >
          <img
            src={powerdBy}
            style={{ objectFit: "contain", height: "60px", width: "20rem" }}
          />
        </div>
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
            <Button
              onClick={() => {
                googleLogout();
                dispatch(logout());
                navigate("/login", { replace: true });
              }}
              variant={"contained"}
            >
              Logout
            </Button>
          </DialogActions>
        </Dialog>
      </Grid>
    </Grid>
  );
};
export default UserDashboard;
