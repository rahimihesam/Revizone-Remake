import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
});

const parseError = (error) => {
  const response = error.response;
  if (!response) return { message: "Unable to reach the server. Please try again." };

  const data = response.data;

  if (data?.errors && Array.isArray(data.errors)) {
    const fieldErrors = {};
    data.errors.forEach((e) => {
      fieldErrors[e.field] = e.message;
    });
    return { message: "Please fix the highlighted fields.", fieldErrors };
  }

  return { message: data?.message || "Something went wrong. Please try again." };
};

export const registerUser = async (payload) => {
  try {
    const { data } = await api.post("/v1/auth/register", payload);
    return {
      success: true,
      ...data,
    };
  } catch (error) {
    return {
      success: false,
      ...parseError(error),
    };
  }
};

export const loginUser = async (payload) => {
  try {
    const { data } = await api.post("/v1/auth/login", payload);
    return {
      success: true,
      ...data,
    };
  } catch (error) {
    return {
      success: false,
      ...parseError(error),
    };
  }
};
