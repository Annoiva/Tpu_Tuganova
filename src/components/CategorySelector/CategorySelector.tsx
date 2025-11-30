import React from 'react';
import { useNewsContext } from '../../store/NewsContext';
import { categories } from '../../api/types';
import styles from './CategorySelector.module.css';

const categoryLabels: Record<string, string> = {
  business: 'Бизнес',
  entertainment: 'Развлечения',
  general: 'Главное',
  health: 'Здоровье',
  science: 'Наука',
  sports: 'Спорт',
  technology: 'Технологии'
};

const CategorySelector: React.FC = () => {
  const { newsState, dispatchNewsAction } = useNewsContext();
  const { selectedCategory } = newsState;

  return (
    <div className={styles.categorySelector}>
      <div className={styles.categoryList}>
        {categories.map((category) => (
          <button
            key={category}
            className={`${styles.categoryButton} ${
              selectedCategory === category ? styles.active : ''
            }`}
            onClick={() => dispatchNewsAction({ 
              kind: 'CHANGE_CATEGORY', 
              category 
            })}
            aria-label={`Показать ${categoryLabels[category] || category} новости`}
            aria-pressed={selectedCategory === category}
          >
            {categoryLabels[category] || category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySelector;
