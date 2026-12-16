import api from "../api/axios";

export const getScraps = async () => {
  const response = await api.get("/");
  return response.data;
};

export const searchScraps = async (search) => {
  try {
    const response = await api.get(
      `search?scrap_name=${encodeURIComponent(search)}`,
    );
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
