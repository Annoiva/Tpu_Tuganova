import React, { useEffect } from 'react';
import { useNewsContext } from '../../store/NewsContext';
import { newsAPI } from '../../api/newsService';
import NewsItem from '../NewsItem';
import Loader from '../Loader';
import styles from './NewsList.module.css';
import { NewsCategory, Article } from '../../api/types';

const NewsList: React.FC = () => {
  const { newsState, dispatchNewsAction } = useNewsContext();
  const { articles, isLoading, errorMessage, searchTerm, selectedCategory, currentPage } = newsState as { 
    articles: Article[];
    isLoading: boolean;
    errorMessage: string | null;
    searchTerm: string;
    selectedCategory: string;
    currentPage: number;
  };

  useEffect(() => {
    const loadNewsData = async () => {
      dispatchNewsAction({ kind: 'START_LOADING' });
      try {
        let newsData;
        if (searchTerm) {
          newsData = await newsAPI.searchArticles(searchTerm, currentPage);
        } else {
          newsData = await newsAPI.fetchHeadlines(selectedCategory as NewsCategory, currentPage);
        }
        dispatchNewsAction({ 
          kind: 'LOAD_NEWS_SUCCESS', 
          data: {
            articles: newsData.articles,
            totalResults: newsData.totalResults
          } 
        });
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        dispatchNewsAction({ 
          kind: 'LOAD_NEWS_ERROR', 
          error: `Не удалось загрузить новости. ${errorMessage}`
        });
      }
    };

    loadNewsData();
  }, [searchTerm, selectedCategory, currentPage, dispatchNewsAction]);

  if (isLoading) return <Loader />;
  if (errorMessage) return <div className={styles.error}>{errorMessage}</div>;
  if (articles.length === 0) return <div className={styles.noResults}>Новости не найдены</div>;

  return (
    <div className={styles.newsContainer}>
      {articles.map((article, index) => (
        <NewsItem key={`${article.url}-${index}`} articleData={article} />
      ))}
    </div>
  );
};

export default NewsList;
