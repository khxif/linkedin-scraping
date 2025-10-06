import axios from 'axios';

export const generateReport = async (name: string) => {
  const data = await axios.post('/api/generate', { name });
  return data;
};
