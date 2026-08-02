import api from './api';

export const weatherService = {
  // Get paginated weather records with filters
  getWeather: async (params = {}) => {
    const res = await api.get('/weather', { params });
    return res.data;
  },

  // Get weather for a specific location
  getByLocation: async (location, params = {}) => {
    const res = await api.get(`/weather/location/${encodeURIComponent(location)}`, { params });
    return res.data;
  },

  // Get platform statistics
  getStatistics: async () => {
    const res = await api.get('/weather/statistics');
    return res.data;
  },

  // Get all distinct locations
  getLocations: async () => {
    const res = await api.get('/weather/locations');
    return res.data;
  },

  // Delete a record (admin)
  deleteRecord: async (id) => {
    const res = await api.delete(`/weather/${id}`);
    return res.data;
  },

  // Replicate dataset (admin)
  replicate: async (sourceLocation, targetLocations = []) => {
    const res = await api.post('/weather/replicate', { sourceLocation, targetLocations });
    return res.data;
  },

  // Upload JSON file (admin)
  uploadFile: async (file, onUploadProgress) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await api.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress,
    });
    return res.data;
  },

  // Get upload history (admin)
  getUploadHistory: async (params = {}) => {
    const res = await api.get('/upload/history', { params });
    return res.data;
  },

  // Delete ALL records for a location (admin)
  deleteByLocation: async (location) => {
    const res = await api.delete(`/weather/location/${encodeURIComponent(location)}`);
    return res.data;
  },

  // Delete an upload log entry + its weather records (admin)
  deleteUploadLog: async (id) => {
    const res = await api.delete(`/upload/${id}`);
    return res.data;
  },
};

