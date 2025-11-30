import React from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../../api/types';
import styles from './NewsItem.module.css';

interface NewsItemProps {
    articleData: Article;
}

const NewsItem: React.FC<NewsItemProps> = ({ articleData }) => {
    const {
        title,
        description,
        urlToImage,
        source,
        publishedAt,
        url,
        content,
        author
    } = articleData;

    const displayContent = content ? content.split('\n')[0] : '';

    const formatPublicationDate = (dateString: string): string => {
        return new Date(dateString).toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <article className={styles.newsArticle}>
            {urlToImage && (
                <div className={styles.imageWrapper}>
                    <img
                        src={urlToImage}
                        alt={title}
                        className={styles.articleImage}
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x200?text=No+Image';
                        }}
                    />
                </div>
            )}
            <div className={styles.articleContent}>
                <h3 className={styles.articleTitle}>
                    <Link
                        to={`/article/${encodeURIComponent(title)}`}
                        state={{ articleData }}
                        className={styles.articleLink}
                    >
                        {title}
                    </Link>
                </h3>

                {description && <p className={styles.articleDescription}>{description}</p>}
                {displayContent && <p className={styles.articleContent}>{displayContent}</p>}

                <div className={styles.articleMeta}>
                    {source?.name && (
                        <span className={styles.sourceName}>
                            {source.name}
                        </span>
                    )}
                    {publishedAt && (
                        <span className={styles.publishDate}>
                            {formatPublicationDate(publishedAt)}
                        </span>
                    )}
                    {author && (
                        <span className={styles.author}>
                            {author}
                        </span>
                    )}
                </div>

                <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.externalLink}
                >
                    Читать оригинал
                </a>
            </div>
        </article>
    );
};

export default NewsItem;
