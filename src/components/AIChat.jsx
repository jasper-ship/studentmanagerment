
import React, { useState } from "react";
import { sendMessage } from "../services/aiApi";

export default function AIChat() {
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    const userMessage = message;
    setChats((prev) => [
      ...prev,
      { sender: "You", text: userMessage }
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await sendMessage(userMessage);

      setChats((prev) => [
        ...prev,
        { sender: "AI Assistant", text: response.reply }
      ]);
    } catch (error) {
      setChats((prev) => [
        ...prev,
        {
          sender: "AI Assistant",
          text: "Sorry, something went wrong. Please try again."
        }
      ]);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "20px auto" }}>
      <h2>AI Assistant</h2>

      <div style={{
        minHeight: "300px",
        padding: "15px",
        background: "white",
        borderRadius: "10px",
        marginBottom: "15px"
      }}>
        {chats.map((chat, index) => (
          <p key={index}>
            <strong>{chat.sender}:</strong> {chat.text}
          </p>
        ))}

        {loading && <p>AI is thinking...</p>}
      </div>

      <form onSubmit={handleSend} style={{ display: "flex", gap: "10px" }}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask your AI Assistant..."
          style={{ flex: 1, padding: "12px" }}
        />

        <button type="submit" disabled={loading}>
          Send
        </button>
      </form>
    </div>
  );
}
