import axios from 'axios';
import { NEWS_API_KEY, NEWS_API_BASE_URL } from '../configExample';
import { Article, NewsApiResponse } from '../types';

class NewsService {
  async fetchNews(query: string = 'tecnologia', language: string = 'pt'): Promise<Article[]> {
    try {
      const response = await axios.get<NewsApiResponse>(`${NEWS_API_BASE_URL}/everything`, {
        params: {
          q: query,
          language: language,
          apiKey: NEWS_API_KEY,
        },
      });
      return response.data.articles || [];
    } catch (error) {
      throw new Error('Erro ao buscar notícias. Verifique sua conexão ou API Key.');
    }
  }
}

export default new NewsService();