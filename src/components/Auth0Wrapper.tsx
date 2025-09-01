// import React, { type ReactNode } from "react";
// import { Auth0Provider, useAuth0 } from "@auth0/auth0-react";
// import { auth0Config, validateAuth0Config } from "../config/auth0";
// import LoadingSpinner from "./LoadingSpinner";

// interface Auth0WrapperProps {
//   children: ReactNode;
// }

// // Component to sync Auth0 user with our UserContext
// const Auth0UserSync: React.FC<{ children: ReactNode }> = ({ children }) => {
//   const { isLoading } = useAuth0();

//   if (isLoading) {
//     return <LoadingSpinner />;
//   }

//   return <>{children}</>;
// };

// const Auth0Wrapper: React.FC<Auth0WrapperProps> = ({ children }) => {
//   // Check if Auth0 is properly configured
//   const isConfigured = validateAuth0Config();

//   if (!isConfigured) {
//     return (
//       <div className="auth0-config-error">
//         <h2>Auth0 Configuration Error</h2>
//         <p>Please configure your Auth0 settings in the .env file:</p>
//         <ul>
//           <li>VITE_AUTH0_DOMAIN</li>
//           <li>VITE_AUTH0_CLIENT_ID</li>
//         </ul>
//         <p>Check the .env.example file for reference.</p>
//       </div>
//     );
//   }

//   return (
//     <Auth0Provider
//       domain={auth0Config.domain}
//       clientId={auth0Config.clientId}
//       authorizationParams={{
//         redirect_uri: auth0Config.redirectUri,
//         audience: auth0Config.audience,
//         scope: auth0Config.scope,
//       }}
//     >
//       <Auth0UserSync>{children}</Auth0UserSync>
//     </Auth0Provider>
//   );
// };

// export default Auth0Wrapper;
