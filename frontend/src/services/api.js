import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
  timeout: 90000
});

export const sendQuestion = async (question, signal) => {
  const response = await API.post(
    "/query",
    { question },
    { signal }
  );

  return response.data.answer;
};

export const checkBackend = async () => {
  try {
    const response = await API.get("/");
    return response.status === 200;
  } catch {
    return false;
  }
};