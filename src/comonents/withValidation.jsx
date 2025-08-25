import React from "react";

const withValidation = (WrappedComponent) => {
  return function ValidationWrapper(props) {
    const handleSubmit = (feedback) => {
      if (!feedback.trim()) {
        alert("Please fill out this field before submitting!");
        return;
      }
      if (props.onSubmit) {
        props.onSubmit(feedback);
      }
    };

    return <WrappedComponent {...props} onSubmit={handleSubmit} />;
  };
};

export default withValidation;
