import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter, HashRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { persistor, store } from "./store";
import { PersistGate } from "redux-persist/integration/react";
import { GoogleOAuthProvider } from "@react-oauth/google";
console.log(window.location.pathname.includes("/salesbot/"));
if (!window.location.pathname.includes("/salesbot/")) {
  window.history.replaceState("", "", "/salesbot/#" + window.location.pathname);
} else {
  window.history.replaceState("", "", "/salesbot/#");
}
const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

console.log(
  "Added the ClientID: ",
  "566191593666-ddksgbr51lmt9mu1d4r4akjiarv1b55c.apps.googleusercontent.com"
);

root.render(
  <React.StrictMode>
    <GoogleOAuthProvider
      clientId={
        "566191593666-ddksgbr51lmt9mu1d4r4akjiarv1b55c.apps.googleusercontent.com"
        // "699442453813-gehevo37e16r0iagj0hj22nqqq7a5jml.apps.googleusercontent.com"
        // "683361626822-tlfaac6gec6fao4k5q46799u0h9nnckh.apps.googleusercontent.com"
      }
    >
      <Provider store={store}>
        <PersistGate persistor={persistor}>
          <HashRouter>
            <App />
          </HashRouter>
        </PersistGate>
      </Provider>
    </GoogleOAuthProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
