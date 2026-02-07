import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useNavigate } from "react-router-dom";
import { logout } from "../../redux/common";

const BasePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isUserLogin = useSelector((state: any) => state.common.isUserLoggedIn);
  const userData = useSelector((state: any) => state.common.userData);
  useEffect(() => {
    if (!isUserLogin) {
      navigate("/login");
    } else {
      if (userData !== null && Object.keys(userData).includes("adminDetails")) {
        navigate("/home", { replace: true });
      } else if (
        userData !== null &&
        Object.keys(userData).includes("userDetails")
      ) {
        navigate("/user", { replace: true });
      } else {
        dispatch(logout());
        navigate("/login");
      }
    }
  }, []);
  return (
    <>
      <Outlet />
    </>
  );
};
export default BasePage;
