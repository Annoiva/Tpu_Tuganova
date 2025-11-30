import React from 'react';
import { useNewsContext } from '../../store/NewsContext';
import styles from './PageNavigation.module.css';

const PageNavigation: React.FC = () => {
    const { newsState, dispatchNewsAction } = useNewsContext();
    const { currentPage, totalArticles, articlesPerPage } = newsState;

    const totalPageCount = Math.ceil(totalArticles / articlesPerPage);

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPageCount) {
            dispatchNewsAction({ kind: 'CHANGE_PAGE', pageNumber: newPage });
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    if (totalPageCount <= 1) return null;
    const getPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5;
        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        const endPage = Math.min(startPage + maxVisiblePages - 1, totalPageCount);

        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }
        return pages;
    };

    const pageNumbers = getPageNumbers();

    return (
        <nav className={styles.pagination} aria-label="Навигация по страницам">
            <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`${styles.navButton} ${styles.navArrow}`}
                aria-label="Предыдущая страница"
            >
                &laquo;
            </button>

            {!pageNumbers.includes(1) && (
                <>
                    <button
                        onClick={() => handlePageChange(1)}
                        className={`${styles.pageButton} ${1 === currentPage ? styles.active : ''}`}
                    >
                        1
                    </button>
                    {!pageNumbers.includes(2) && <span className={styles.ellipsis}>...</span>}
                </>
            )}

            {pageNumbers.map((pageNumber) => (
                <button
                    key={pageNumber}
                    onClick={() => handlePageChange(pageNumber)}
                    className={`${styles.pageButton} ${pageNumber === currentPage ? styles.active : ''
                        }`}
                    aria-current={pageNumber === currentPage ? 'page' : undefined}
                >
                    {pageNumber}
                </button>
            ))}

            {!pageNumbers.includes(totalPageCount) && (
                <>
                    {!pageNumbers.includes(totalPageCount - 1) && (
                        <span className={styles.ellipsis}>...</span>
                    )}
                    <button
                        onClick={() => handlePageChange(totalPageCount)}
                        className={`${styles.pageButton} ${totalPageCount === currentPage ? styles.active : ''
                            }`}
                    >
                        {totalPageCount}
                    </button>
                </>
            )}

            <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPageCount}
                className={`${styles.navButton} ${styles.navArrow}`}
                aria-label="Следующая страница"
            >
                &raquo;
            </button>
        </nav>
    );
};

export default PageNavigation;
