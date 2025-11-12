import { useState, useEffect } from 'react';
import NewsService from '../services/newsService';
import { Article } from '../types';

interface NewsViewModelReturn {
  news: Article[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  fetchNews: (query?: string) => Promise<void>;
  refreshNews: () => void;
}

const useNewsViewModel = (): NewsViewModelReturn => {
  const [news, setNews] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('tecnologia');

  const fetchNews = async (query: string = searchQuery): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const articles = await NewsService.fetchNews(query);
      setNews(articles);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const refreshNews = (): void => {
    fetchNews();
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return {
    news,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    fetchNews,
    refreshNews,
  };
};

export default useNewsViewModel;