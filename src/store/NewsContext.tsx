import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { initialNewsState, newsReducer, NewsState, NewsAction } from './newsReducer';

type NewsContextType = {
  newsState: NewsState;
  dispatchNewsAction: React.Dispatch<NewsAction>;
};

const NewsContext = createContext<NewsContextType | undefined>(undefined);

type NewsProviderProps = {
  children: ReactNode;
};

export const NewsProvider: React.FC<NewsProviderProps> = ({ children }) => {
  const [newsState, dispatchNewsAction] = useReducer(newsReducer, initialNewsState);

  return (
    <NewsContext.Provider value={{ newsState, dispatchNewsAction }}>
      {children}
    </NewsContext.Provider>
  );
};

export const useNewsContext = (): NewsContextType => {
  const context = useContext(NewsContext);
  if (!context) {
    throw new Error('useNewsContext must be used within a NewsProvider');
  }
  return context;
};
