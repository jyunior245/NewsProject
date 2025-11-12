import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { Article } from '../types';

// Defina o tipo do route se necessário (ex.: RootStackParamList)
type RootStackParamList = {
  NewsDetail: {
    article: Article;
  };
};

type NewsDetailRouteProp = RouteProp<RootStackParamList, 'NewsDetail'>;

interface NewsDetailProps {
  route: NewsDetailRouteProp;
}

const NewsDetail: React.FC<NewsDetailProps> = ({ route }) => {
  const { article } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: article.urlToImage }} style={styles.image} />
      <Text style={styles.title}>{article.title}</Text>
      <Text style={styles.source}>{article.source.name} - {new Date(article.publishedAt).toLocaleDateString()}</Text>
      <Text style={styles.content}>{article.content || article.description}</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  image: { width: '100%', height: 200, borderRadius: 5 },
  title: { fontSize: 20, fontWeight: 'bold', marginVertical: 10 },
  source: { fontSize: 14, color: 'blue' },
  content: { fontSize: 16, lineHeight: 24 },
});

export default NewsDetail;