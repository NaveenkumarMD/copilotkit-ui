import { CopilotKit } from "@copilotkit/react-core";
import { CopilotChat } from "@copilotkit/react-ui";
import "@copilotkit/react-ui/styles.css";

function App() {
  return (
    <CopilotKit runtimeUrl="http://localhost:4002/copilotkit">
      <CopilotChat
        instructions="You are a helpful assistant."
        labels={{ title: "AI Assistant", initial: "Hi! How can I help you?" }}
        style={{ height: "100vh", width: "100vw" }}
      />
    </CopilotKit>
  );
}

export default App;
