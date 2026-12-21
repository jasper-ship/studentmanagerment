import axios from "axios";

const aiApi = axios.create({
  // Gateway: /ai-service/** -> lb://AIService, StripPrefix=1
  // AIService controller path used in the backend example: /ai/chat
  baseURL: "http://localhost:8080/ai-service",
  headers: { "Content-Type": "application/json" },
});

export const sendAIMessage = (message) =>
  aiApi.post("/ai/chat", { message });

export default aiApi;
