import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Article } from '../api/types';
import styles from './ArticlePage.module.css';

interface LocationState {
    articleData: Article;
}

const ArticlePage: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { articleData } = (location.state as LocationState) || {};

    const formatDetailedDate = (dateString: string): string => {
        return new Date(dateString).toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (!articleData) {
        return (
            <div className={styles.articlePage}>
                <div className={styles.errorSection}>
                    <h2>Статья не найдена</h2>
                    <p>К сожалению, запрашиваемая статья не найдена или не может быть отображена.</p>
                    <button
                        onClick={() => navigate('/')}
                        className={styles.backButton}
                    >
                        Вернуться на главную
                    </button>
                </div>
            </div>
        );
    }

    const {
        title,
        content,
        urlToImage,
        source,
        publishedAt,
        author,
        url,
        description
    } = articleData;

    return (
        <div className={styles.articlePage}>
            <button
                onClick={() => navigate(-1)}
                className={styles.backButton}
                aria-label="Вернуться к списку новостей"
            >
                ← Назад к новостям
            </button>

            <article className={styles.articleDetail}>
                <header className={styles.articleHeader}>
                    <h1 className={styles.articleTitle}>{title}</h1>
                    <div className={styles.articleMeta}>
                        {author && (
                            <span className={styles.metaItem}>
                                <span className={styles.metaLabel}>Автор:</span> {author}
                            </span>
                        )}
                        {source?.name && (
                            <span className={styles.metaItem}>
                                <span className={styles.metaLabel}>Источник:</span> {source.name}
                            </span>
                        )}
                        {publishedAt && (
                            <span className={styles.metaItem}>
                                <span className={styles.metaLabel}>Опубликовано:</span> {formatDetailedDate(publishedAt)}
                            </span>
                        )}
                    </div>
                </header>

                {urlToImage && (
                    <div className={styles.articleImageContainer}>
                        <img
                            src={urlToImage}
                            alt={title}
                            className={styles.articleImage}
                            onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                            }}
                        />
                    </div>
                )}

                <div className={styles.articleContent}>
                    {description && <p className={styles.articleLead}>{description}</p>}
                    {content ? (
                        <div className={styles.articleText}>
                            {content.split('\n').map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    ) : (
                        <p className={styles.noContent}>Полное содержание статьи недоступно.</p>
                    )}
                </div>

                <footer className={styles.articleFooter}>
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.originalLink}
                    >
                        Читать оригинал на {source?.name || 'источнике'}
                    </a>
                </footer>
            </article>
        </div>
    );
};

export default ArticlePage;
