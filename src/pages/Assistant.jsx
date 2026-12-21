import React from "react";
import { useEffect, useRef, useState } from "react";
import { sendAIMessage } from "../services/aiApi.js";

export default function Assistant() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, loading]);

  async function handleSubmit(event) {
    event.preventDefault();
    const prompt = message.trim();
    if (!prompt || loading) return;

    setChat((items) => [...items, { role: "user", text: prompt }]);
    setMessage("");
    setError("");
    setLoading(true);

    try {
      // Backend contract: POST /ai/chat
      // Request:  { "message": "..." }
      // Response: { "reply": "..." }
      const response = await sendAIMessage(prompt);
      const reply = response.data?.reply;

      if (typeof reply !== "string") {
        throw new Error("The AI backend response does not contain a 'reply' field.");
      }

      setChat((items) => [...items, { role: "ai", text: reply }]);
    } catch (err) {
      const status = err.response?.status;
      const backendMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message;

      setError(
        status
          ? `AI request failed (HTTP ${status}): ${backendMessage}`
          : `${backendMessage || "Could not connect to AIService."} Make sure Eureka, AIService and API Gateway are running.`
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="assistant-page">
      <div className="page-title">
        <div>
          <p className="eyebrow">GEMINI AI</p>
          <h1>AI Assistant</h1>
          <p className="sub">Ask questions and get help from your Student Management AI assistant.</p>
        </div>
      </div>

      <section className="panel ai-panel">
        <div className="ai-heading">
          <div className="ai-mark">AI</div>
          <div>
            <h2>Gemini Assistant</h2>
            <p className="sub">Student Management System</p>
          </div>
          <span className="ai-chip">AI CHAT</span>
        </div>

        <div className="ai-conversation" aria-live="polite">
          {chat.length === 0 && (
            <div className="ai-welcome">
              <div className="ai-spark">✦</div>
              <h2>How can I help you?</h2>
              <p>Ask about Java, Spring Boot, microservices, students or courses.</p>
              <div className="ai-prompts">
                {[
                  "Explain Java OOP concepts",
                  "What is Spring Boot?",
                  "Explain microservices architecture"
                ].map((prompt) => (
                  <button key={prompt} type="button" onClick={() => setMessage(prompt)}>
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {chat.map((item, index) => (
            <div className={`ai-line ${item.role}`} key={index}>
              <span className="ai-speaker">{item.role === "user" ? "You" : "Gemini AI"}</span>
              <div className="ai-bubble">{item.text}</div>
            </div>
          ))}

          {loading && (
            <div className="ai-line assistant">
              <span className="ai-speaker">Gemini AI</span>
              <div className="ai-bubble ai-loading">Generating response...</div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {error && <div className="alert ai-alert">{error}</div>}

        <form className="ai-form" onSubmit={handleSubmit}>
          <input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Type your message..."
            aria-label="Type your message"
            disabled={loading}
          />
          <button className="btn primary" type="submit" disabled={loading || !message.trim()}>
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
        <p className="ai-disclaimer">AI responses may not always be accurate. Verify important information.</p>
      </section>
    </section>
  );
}
