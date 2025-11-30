import { Article } from '../api/types';

export interface NewsState {
  articles: Article[];
  isLoading: boolean;
  errorMessage: string | null;
  searchTerm: string;
  selectedCategory: string;
  currentPage: number;
  totalArticles: number;
  articlesPerPage: number;
}

export const initialNewsState: NewsState = {
  articles: [],
  isLoading: false,
  errorMessage: null,
  searchTerm: '',
  selectedCategory: 'general',
  currentPage: 1,
  totalArticles: 0,
  articlesPerPage: 10
};

export type NewsAction =
  | { kind: 'START_LOADING' }
  | { kind: 'LOAD_NEWS_SUCCESS'; data: { articles: Article[]; totalResults: number } }
  | { kind: 'LOAD_NEWS_ERROR'; error: string | null }
  | { kind: 'UPDATE_SEARCH_TERM'; term: string }
  | { kind: 'CHANGE_CATEGORY'; category: string }
  | { kind: 'CHANGE_PAGE'; pageNumber: number }
  | { kind: 'CLEAR_ERRORS' };

export const newsReducer = (state: NewsState, action: NewsAction): NewsState => {
  switch (action.kind) {
    case 'START_LOADING':
      return { ...state, isLoading: true };
    case 'LOAD_NEWS_SUCCESS':
      return { 
        ...state, 
        articles: action.data.articles,
        totalArticles: action.data.totalResults,
        isLoading: false 
      };
    case 'LOAD_NEWS_ERROR':
      return { ...state, errorMessage: action.error, isLoading: false };
    case 'UPDATE_SEARCH_TERM':
      return { ...state, searchTerm: action.term, currentPage: 1 };
    case 'CHANGE_CATEGORY':
      return { ...state, selectedCategory: action.category, currentPage: 1 };
    case 'CHANGE_PAGE':
      return { ...state, currentPage: action.pageNumber };
    case 'CLEAR_ERRORS':
      return { ...state, errorMessage: null };
    default:
      return state;
  }
};
