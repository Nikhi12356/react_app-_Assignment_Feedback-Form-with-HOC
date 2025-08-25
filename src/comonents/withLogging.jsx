
import React from "react";

const withLogging = (WrappedComponent) => {
  return function LoggingWrapper(props) {
    const handleSubmit = (feedback) => {
      console.log("Form Submitted:", feedback);
      alert(`Feedback submitted: ${feedback}`);
      if (props.onSubmit) {
        props.onSubmit(feedback);
      }
    };

    console.log("Form Opened");

    return <WrappedComponent {...props} onSubmit={handleSubmit} />;
  };
};

export default withLogging;
