import React, { useState, FormEvent } from 'react';
import { useNewsContext } from '../../store/NewsContext';
import styles from './SearchForm.module.css';

const SearchForm: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const { dispatchNewsAction } = useNewsContext();

  const handleFormSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (inputValue.trim()) {
      dispatchNewsAction({ kind: 'UPDATE_SEARCH_TERM', term: inputValue.trim() });
    }
  };

  const handleInputClear = () => {
    setInputValue('');
    dispatchNewsAction({ kind: 'UPDATE_SEARCH_TERM', term: '' });
  };

  return (
    <form className={styles.searchForm} onSubmit={handleFormSubmit}>
      <div className={styles.formGroup}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Поиск новостей..."
          className={styles.searchInput}
          aria-label="Поиск новостей"
        />
        {inputValue && (
          <button
            type="button"
            onClick={handleInputClear}
            className={styles.clearButton}
            aria-label="Очистить поиск"
          >
            ×
          </button>
        )}
        <button 
          type="submit" 
          className={styles.submitButton}
          disabled={!inputValue.trim()}
        >
          Найти
        </button>
      </div>
    </form>
  );
};

export default SearchForm;
