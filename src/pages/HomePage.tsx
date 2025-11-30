import React from 'react';
import SearchForm from '../components/SearchForm/SearchForm';
import CategorySelector from '../components/CategorySelector/CategorySelector';
import NewsList from '../components/NewsList/NewsList';
import PageNavigation from '../components/PageNavigation/PageNavigation';
import styles from './HomePage.module.css';

const HomePage: React.FC = () => {
  return (
    <div className={styles.homePage}>
      <header className={styles.header}>
        <h1 className={styles.title}>Новостной портал</h1>
        <p className={styles.subtitle}>Будьте в курсе последних событий</p>
      </header>
      
      <div className={styles.searchSection}>
        <SearchForm />
      </div>
      
      <div className={styles.categorySection}>
        <CategorySelector />
      </div>
      
      <main className={styles.mainContent}>
        <NewsList />
      </main>
      
      <footer className={styles.paginationSection}>
        <PageNavigation />
      </footer>
    </div>
  );
};

export default HomePage;
