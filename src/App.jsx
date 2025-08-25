
import Feedbackform from "./components/Feedbackform";
import withAuthentication from "./components/withAuthentication";
import withValidation from "./components/withValidation";
import withLogging from "./components/withLogging";

// Wrap in layers: Auth → Validation → Logging → FeedbackForm
const EnhancedForm = withAuthentication(
  withValidation(withLogging(FeedbackForm))
);

export default function App() {
  return (
    <div>
      <h1>React HOC Feedback Form</h1>
      <EnhancedForm />
    </div>
  );
}
