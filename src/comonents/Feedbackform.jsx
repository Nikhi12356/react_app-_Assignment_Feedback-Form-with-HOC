
import { useState } from "react";

function FeedbackForm({ onSubmit }) {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(feedback);
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px" }}>
      <h2>Employee Feedback Form</h2>
      <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Enter your feedback..."
        rows="4"
        cols="40"
      />
      <br />
      <button type="submit">Submit</button>
    </form>
  );
}

export default FeedbackForm;
