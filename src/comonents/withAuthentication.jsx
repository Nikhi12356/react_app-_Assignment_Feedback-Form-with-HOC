
import React from "react";

const withAuthentication = (WrappedComponent) => {
  return function AuthWrapper(props) {
    const isLoggedIn = true; // 🔑 for demo, assume logged in (replace with real auth later)

    if (!isLoggedIn) {
      return <h3>Please log in to access this form.</h3>;
    }

    return <WrappedComponent {...props} />;
  };
};

export default withAuthentication;
