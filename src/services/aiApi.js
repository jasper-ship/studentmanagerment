import axios from "axios";

const AI_API_URL = "https://aiservice-4vlv.onrender.com";

export const sendMessage = async (message) => {
    const response = await axios.post(
        `${AI_API_URL}/ai/chat`,
        { message }
    );

    return response.data;
};