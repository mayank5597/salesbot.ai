/*
 Created By: Naveed Lambe 
*/

import axios from "axios";
import { saveToken } from "../redux/common";
import { useNavigate } from "react-router-dom";

// Axios Common instance to have base config for any method to be used.

export const APP_BASE_URL = "https://salesbot-api.mobileprogramming.net";

const axiosInstance = (token?: any, isApi?: boolean) => {
  return axios.create({
    baseURL: isApi ? APP_BASE_URL + "/api/v1/" : APP_BASE_URL,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      Authorization: token,
    },
  });
};

// API 'GET' method function with promise and error handle.

export const getApi = (
  endPoint: string,
  isApi?: any,
  token?: any,
  header?: any
) => {
  return new Promise((resolve, reject) => {
    axiosInstance(token, isApi)
      .get(endPoint, { headers: header })
      .then((response: any) => {
        if (response.status === 200) {
          try {
            resolve(response.data);
          } catch (er) {
            reject(response);
          }
        }
      })
      .catch((err: any) => {
        reject(err);
      });
  });
};

// API 'POST' method with promise and error handle.

export const postApi = (
  endPoint: string,
  isApi?: any,
  token?: any,
  header?: any,
  body?: any
) => {
  return new Promise((resolve, reject) => {
    axiosInstance(token, isApi)
      .post(endPoint, body, { headers: header })
      .then((res: any) => {
        resolve(res.data);
      })
      .catch((err: any) => {
        reject(err);
      });
  });
};

// API PUT method

export const putApi = (
  endPoint: string,
  isApi?: any,
  token?: any,
  header?: any,
  body?: any
) => {
  return new Promise((resolve, reject) => {
    axiosInstance(token, isApi)
      .put(endPoint, body, { headers: header })
      .then((res: any) => {
        resolve(res.data);
      })
      .catch((err: any) => {
        reject(err);
      });
  });
};

export const postDownloadApi = (
  endPoint: string,
  isApi?: boolean,
  token?: any,
  header?: any,
  body?: any
) => {
  return new Promise((resolve, reject) => {
    axiosInstance(token, isApi)
      .post(endPoint, body, { headers: header, responseType: "blob" })
      .then((res: any) => {
        resolve(res.data);
      })
      .catch((err: any) => {
        reject(err);
      });
  });
};

// API 'DELETE' method with promise and error handle.

export const deleteApi = (
  endPoint: string,
  isApi?: any,
  token?: any,
  header?: any
) => {
  return new Promise((resolve, reject) => {
    axiosInstance(token, isApi)
      .delete(endPoint, { headers: header })
      .then((res: any) => {
        resolve(res.data);
      })
      .catch((err: any) => {
        reject(err);
      });
  });
};

// Multiple DeleteApi
// export const multipleDeleteApi = (
//   endPoint: string,
//   isApi?: any,
//   token?: any,
//   header?: any,
//   body?: any
// ) => {
//   return new Promise((resolve, reject) => {
//     axiosInstance(token, isApi)
//       .delete(endPoint, body)
//       .then((res: any) => {
//         resolve(res.data);
//       })
//       .catch((err: any) => {
//         reject(err);
//       });
//   });
// };
export const multipleDeleteApi = (
  endPoint: string,
  isApi?: any,
  token?: any,
  header?: any,
  body?: any
) => {
  return new Promise((resolve, reject) => {
    axiosInstance(token, isApi)
      .post(endPoint,body,{ headers: header })
      .then((res: any) => {
        resolve(res.data);
      })
      .catch((err: any) => {
        reject(err);
      });
  });
};
// refresh Token API
export const refreshToken = (dispatch: any, navigate: any) => {
  const refreshToken = localStorage.getItem("refresh_token");
  const body = { refresh: refreshToken };
  postApi("admins/login/refresh", true, "", {}, body).then((res: any) => {
    dispatch(saveToken({ token: res?.access }));
    navigate(0); // This will reload the current page route
  });
};
