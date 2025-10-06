import axios from 'axios';

export const getReport = async (id: string) => {
  const data = await axios.get(`/api/output/${id}`);
  return data.data;
};
