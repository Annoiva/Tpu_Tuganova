import axios, { AxiosError } from 'axios';
import { NewsApiResponse, NewsCategory } from './types';

const NEWS_API_KEY = '6b7d0c03de3b4551982c08ad399f4374';
const API_BASE_URL = 'https://newsapi.org/v2';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  params: {
    apiKey: NEWS_API_KEY,
    pageSize: 10,
  },
});

export const newsAPI = {
  fetchHeadlines: async (category: NewsCategory = 'general', page: number = 1): Promise<NewsApiResponse> => {
    try {
      const response = await apiClient.get<NewsApiResponse>('/top-headlines', {
        params: {
          category,
          page,
          country: 'us',
        },
      });
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError;
      console.error('Error fetching headlines:', axiosError.message);
      throw new Error('Failed to fetch news headlines. Please try again later.');
    }
  },

  searchArticles: async (searchQuery: string, page: number = 1): Promise<NewsApiResponse> => {
    try {
      const response = await apiClient.get<NewsApiResponse>('/everything', {
        params: {
          q: searchQuery,
          page,
          sortBy: 'publishedAt',
          language: 'en',
        },
      });
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError;
      console.error('Error searching articles:', axiosError.message);
      throw new Error('Failed to search for articles. Please try again later.');
    }
  },
};
