import axios from "axios";

const API_URL='http://localhost:8080/api/ai/ask';
export const fetchChatResponse = async (question) => {
  try {
    const respone = await axios.post(API_URL, {question});
    return respone.data;
  } catch (error) {
    console.error('Error fetching chat response:', error);
    throw error;
  }
};