import React from "react";
import { createGlobalStyle } from 'styled-components';
import routes from "./routes";
import { useRoutes } from "react-router";

const GlobalStyle = createGlobalStyle`
    @font-face {
        font-family: 'Nunito Sans';
        src: url('../fonts/NunitoSans-Regular.woff2') format('woff2'),
             url('../fonts/NunitoSans-Regular.woff') format('woff');
        /* Add additional font weights and styles if needed */
    }

    body {
        font-family: 'Nunito Sans', sans-serif;
        /* Other font properties like size, weight, etc. can be added here */
    }
`;

function App() {
  const content = useRoutes(routes);
  return (
    <>
      <GlobalStyle />
      {content}
    </>
  );
}

export default App;
