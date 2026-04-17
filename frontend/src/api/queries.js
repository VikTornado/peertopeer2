import { useQuery } from '@tanstack/react-query';
import axiosClient from './axiosClient';

export const useNews = () => {
  return useQuery({
    queryKey: ['news'],
    queryFn: async () => {
      const { data } = await axiosClient.get('/news/');
      return data.results || data;
    }
  });
};

export const usePrograms = () => {
  return useQuery({
    queryKey: ['programs'],
    queryFn: async () => {
      const { data } = await axiosClient.get('/programs/');
      return data.results || data;
    }
  });
};

export const useAlbums = () => {
  return useQuery({
    queryKey: ['albums'],
    queryFn: async () => {
      const { data } = await axiosClient.get('/gallery/albums/');
      return data.results || data;
    }
  });
};
