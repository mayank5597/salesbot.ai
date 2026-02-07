import React, { useEffect, useState } from "react";
// import styles
import font_styles from "../../fonts/fonts.module.scss";
import styles from "./login.module.scss";
import {
  Button,
  CircularProgress,
  Grid,
  Icon,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import Logo from "../../assets/images/logo.svg";
import powerdBy from "../../assets/images/powered.png";
import Researchbot from "../../assets/images/researchBot.png";
import googleIcon from "../../assets/images/googleIcon.svg";
import { useNavigate } from "react-router";
import { postApi } from "../../api/apiRouter";
import { useDispatch, useSelector } from "react-redux";
import VideoFile from "../../assets/images/loginbackground.mp4";
import backgroundImage from "../../assets/images/bg_image.png";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import {
  saveIsUserLoggedIn,
  saveToken,
  saveUserData,
} from "../../redux/common";
import { ArrowBackIos } from "@mui/icons-material";
import { getCopy } from "../../helpers/helper";
import {
  googleLogout,
  useGoogleLogin,
  useGoogleOneTapLogin,
} from "@react-oauth/google";
import VideoPlayer from "../../components/videoPlayer";
import { emailRegex } from "../../utils/regex";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isMute, setIsMute] = useState<boolean>(true);
  const [adminUser, setAdminUser] = useState<any>({
    email: "",
    password: "",
  });
  const [openAdminLogin, setOpenAdminLogin] = useState(false);
  const [signInErrorMsg, setSignInErrorMsg] = useState<string>("");
  const isUserLogin = useSelector((state: any) => state.common.isUserLoggedIn);
  const userData = useSelector((state: any) => state.common.userData);

  const svgIcon = (
    <Icon
      className={font_styles.nunito_sans}
      style={{
        alignItems: "center",
        justifyContent: "center",
        display: "flex",
        fontFamily: "Nunito Sans",
      }}
    >
      <img
        alt="edit"
        src={googleIcon}
        style={{ objectFit: "contain", height: "24px", width: "20px" }}
      />
    </Icon>
  );

  useEffect(() => {
    if (!isUserLogin) {
      navigate("/login");
    } else {
      if (userData !== null && Object.keys(userData).includes("admin")) {
        navigate("/home", { replace: true });
      } else if (
        userData !== null &&
        Object.keys(userData).includes("userDetails")
      ) {
        navigate("/user", { replace: true });
      }
    }
  }, [isUserLogin]);

  const onCredsTextChange = (value: any, type: any) => {
    let copy = getCopy(adminUser);
    copy[type] = value;
    setAdminUser(copy);
  };

  const onAdminLoginClick = () => {
    setOpenAdminLogin(true);
    setSignInErrorMsg("");
  };
  const objValuesLength = Object.values(adminUser).filter(
    (e) => e == ""
  ).length;
  const handleAdminLoginValidation = () => {
    let error = false;
    let errorString = "";
    if (adminUser.email && !emailRegex.test(adminUser.email)) {
      error = true;
      errorString = "Invalid Email";
    }

    if (objValuesLength) {
      error = true;
      errorString = "please fill the required fileds";
    }
    setSignInErrorMsg(errorString);
    return error;
  };

  const onAdminLoginSubmit = () => {
    if (handleAdminLoginValidation()) {
      return;
    }
    setSignInErrorMsg("");
    setIsLoading(true);
    if (objValuesLength == 0) {
      let body = adminUser;
      postApi("admins/login", true, "", {}, body)
        .then((response: any) => {
          dispatch(saveUserData({ userData: response.data }));
          if (response.status_code == 200) {
            setIsLoading(false);
            localStorage.setItem("refresh_token", response.refresh);
            dispatch(saveToken({ token: response.data.adminToken }));
            dispatch(saveIsUserLoggedIn({ isUserLoggedIn: true }));
            navigate("/home", { replace: true });
          } else {
            setSignInErrorMsg("Something went wrong.");
            setIsLoading(false);
          }
        })
        .catch((error: any) => {
          setSignInErrorMsg(
            error.message != undefined ? error.message : "Something went wrong."
          );
          setIsLoading(false);
          console.log(error);
        });
    }
  };

  const onGoogleSignInclick = useGoogleLogin({
    onSuccess: async (response: any) => {
      if (
        (response.hd !== undefined &&
          response.hd.includes("programming.com")) ||
        (response.hd !== undefined &&
          response.hd.includes("mobileprogramming.com"))
      ) {
        userLoginwithGoogle(response.access_token);
      } else {
        googleLogout();
        setIsLoading(false);
        setSignInErrorMsg("Unauthorised email, please use official email.");
      }
    },
    onError: () => {
      setSignInErrorMsg("Something went wrong.");
      setIsLoading(false);
    },
    onNonOAuthError: () => {
      setSignInErrorMsg("Something went wrong.");
      setIsLoading(false);
    },
  });

  const userLoginwithGoogle = (token: any) => {
    let body = {
      accessToken: token,
    };
    postApi("/users/login", true, "", {}, body)
      .then((response: any) => {
        setIsLoading(false);
        console.log("testing develop branch");
        if (response.status_code == 200) {
          dispatch(saveToken({ token: response.data.userToken }));
          dispatch(saveIsUserLoggedIn({ isUserLoggedIn: true }));
          dispatch(saveUserData({ userData: response.data }));
          setTimeout(() => {
            navigate("/user", { replace: true });
          }, 1000);
        } else {
          setSignInErrorMsg("Something went wrong.");
        }
      })
      .catch((err: any) => {
        setSignInErrorMsg(
          err.message != undefined ? err.message : "Something went wrong."
        );
        setIsLoading(false);
        console.log(err);
      });
  };
  return (
    <div className={styles.loginBackgroundColor}>
      <div className={styles.loginContainer}>
        <VideoPlayer url={VideoFile} mute={isMute} />
        <Grid
          container
          style={{
            height: "100vh",
          }}
        >
          <Grid item xs={12} lg={12} md={12} style={{ padding: "1rem" }}>
            <Stack
              alignItems={"center"}
              justifyContent={"space-between"}
              width={"100%"}
              height={"100%"}
              spacing={4}
            >
              <div className={styles.loginWrapper}>
                <img src={Logo} className={styles.logo} />

                {openAdminLogin ? (
                  <Stack spacing={4} width={"auto"}>
                    <Stack alignItems={"start"}>
                      <IconButton
                        sx={{
                          justifyContent: "center",
                          display: "flex",
                          color: "#fff",
                        }}
                        onClick={() => {
                          setSignInErrorMsg("");
                          setOpenAdminLogin(false);
                        }}
                      >
                        <ArrowBackIos />
                      </IconButton>
                    </Stack>
                    <Typography
                      variant={"h5"}
                      className={font_styles.nunito_sans}
                      style={{
                        color: "#ffffff",
                        fontStyle: "Nunito Sans",
                        fontSize: "20px",
                        textAlign: "center",
                        zIndex: "8",
                        paddingTop: "50px",
                      }}
                    >
                      Please login your account to continue.
                    </Typography>
                    <TextField
                      className={font_styles.nunito_sans}
                      sx={{
                        zIndex: "8",
                        // Root class for the input field
                        "& .MuiOutlinedInput-root": {
                          color: "#ffffff",
                          fontFamily: "Nunito Sans",
                          fontWeight: "500",
                          // Class for the border around the input field
                          "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: "#ffffff",
                            borderWidth: "2px",
                          },
                        },
                        // Class for the label of the input field
                        "& .MuiInputLabel-outlined": {
                          color: "#ffffff",
                          fontFamily: "Nunito Sans",
                          fontWeight: "500",
                        },
                      }}
                      variant={"outlined"}
                      placeholder={"Username"}
                      label={"Username"}
                      fullWidth
                      type={"email"}
                      inputMode={"email"}
                      value={adminUser.email}
                      onChange={(event) =>
                        onCredsTextChange(event.target.value, "email")
                      }
                    />
                    <TextField
                      className={font_styles.nunito_sans}
                      sx={{
                        zIndex: "8",
                        // Root class for the input field
                        "& .MuiOutlinedInput-root": {
                          color: "#ffffff",
                          fontFamily: "Nunito Sans",
                          fontWeight: "500",
                          // Class for the border around the input field
                          "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: "#ffffff",
                            borderWidth: "2px",
                          },
                        },
                        // Class for the label of the input field
                        "& .MuiInputLabel-outlined": {
                          color: "#ffffff",
                          fontFamily: "Nunito Sans",
                          fontWeight: "500",
                        },
                      }}
                      inputMode={"text"}
                      variant={"outlined"}
                      type={"password"}
                      placeholder={"Password"}
                      label={"Password"}
                      fullWidth
                      value={adminUser.password}
                      onChange={(event) =>
                        onCredsTextChange(event.target.value, "password")
                      }
                    />
                    <Stack spacing={2}>
                      <Button
                        sx={{
                          backgroundColor: "#6D6D7E",
                          width: "24rem",
                          zIndex: "8",
                        }}
                        variant={"contained"}
                        onClick={() => onAdminLoginSubmit()}
                      >
                        {isLoading ? <CircularProgress size={24} /> : "Login"}
                      </Button>
                      {signInErrorMsg !== "" ? (
                        <Typography
                          style={{ color: "red" }}
                          fontSize={16}
                          variant={"h5"}
                        >
                          {signInErrorMsg}
                        </Typography>
                      ) : null}
                    </Stack>
                  </Stack>
                ) : (
                  <Stack spacing={4}>
                    <Stack>
                      <Typography
                        variant={"h5"}
                        className={font_styles.nunito_sans}
                        style={{
                          fontFamily: "Nunito Sans",
                          fontSize: "20px",
                          fontWeight: "500",
                          color: "#FFFFFF",
                          zIndex: "8",
                          textAlign: "center",
                          lineHeight: "23.48px",
                          marginBottom: "-10px",
                        }}
                      >
                        Sign in to unlock data access.
                      </Typography>
                    </Stack>
                    <Stack spacing={2}>
                      <Button
                        startIcon={isLoading ? null : svgIcon}
                        variant={"outlined"}
                        style={{
                          textTransform: "capitalize",
                          padding: "4px 60px",
                          borderRadius: "18px",
                          color: "#ffffff",
                          zIndex: "8",
                          fontWeight: "400",
                        }}
                        className={styles.googleBtn}
                        onClick={() => {
                          setSignInErrorMsg("");
                          setIsLoading(true);
                          onGoogleSignInclick();
                        }}
                      >
                        {isLoading ? (
                          <CircularProgress size={24} />
                        ) : (
                          "Continue with Google"
                        )}
                      </Button>
                      {openAdminLogin ? null : (
                        <a
                          style={{
                            color: "#ffffff",
                            borderColor: "#6C48C3",
                            cursor: "pointer",
                            textAlign: "center",
                            zIndex: "8",
                          }}
                          onClick={() => onAdminLoginClick()}
                        >
                          {" "}
                          Login as Admin {">"}
                        </a>
                      )}
                      {signInErrorMsg !== "" ? (
                        <Typography
                          style={{ color: "red" }}
                          fontSize={16}
                          variant={"h5"}
                        >
                          {signInErrorMsg}
                        </Typography>
                      ) : null}
                    </Stack>
                  </Stack>
                )}
              </div>
              <div style={{ width: "100%" }}>
                <Button
                  startIcon={
                    isMute ? (
                      <VolumeOffIcon sx={{ fontSize: "40px !important" }} />
                    ) : (
                      <VolumeUpIcon sx={{ fontSize: "40px !important" }} />
                    )
                  }
                  style={{
                    color: "#ffffff",
                    zIndex: "8",
                    padding: 0,
                  }}
                  onClick={() => {
                    setIsMute((mute) => !mute);
                  }}
                />
                <div className={styles.loginBottomImgCtn}>
                  <a
                    style={{
                      zIndex: "8",
                      textDecoration: "none",
                      color: "#ffffff",
                    }}
                    href="https://chatbot.mobileprogramming.net/"
                  >
                    Go to
                    <img
                      src={Researchbot}
                      style={{
                        verticalAlign: "text-bottom",
                        marginLeft: "10px",
                      }}
                      className={styles.researchBot}
                    />
                  </a>
                  <img
                    src={powerdBy}
                    style={{ zIndex: "8" }}
                    className={styles.programmingCom}
                  />
                </div>
              </div>
            </Stack>
          </Grid>
          {/* <Grid item xs={12} lg={7} md={7}>
        <div style={{ position: "relative", height: "99.7vh" }}>
          <video
            controls
            autoPlay
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              height: "100%",
              width: "100%",
              objectFit: "cover",
            }}
          >
            <source src={VideoFile} type="video/mp4" />
            {/* Add more <source> elements for other video formats if needed */}
          {/* Your browser does not support the video tag.
          </video>
        </div>
      </Grid> */}
        </Grid>
        <div
          style={{
            backgroundColor: "#17181E",
            opacity: "0.8",
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
          }}
        ></div>
      </div>
    </div>
  );
};
export default Login;
