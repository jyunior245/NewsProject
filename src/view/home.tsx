import React from 'react';
import { View, Text, FlatList, TextInput, RefreshControl, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack'; // Assumindo stack navigator
import useNewsViewModel from '../viewModel/newsViewModel';
import { Article } from '../types';

// Defina o tipo do navigator se necessário (ex.: RootStackParamList)
type HomeNavigationProp = StackNavigationProp<any, 'Home'>;

const Home: React.FC = () => {
  const navigation = useNavigation<HomeNavigationProp>();
  const { news, loading, error, searchQuery, setSearchQuery, fetchNews, refreshNews } = useNewsViewModel();

  const handleSearch = (): void => {
    fetchNews(searchQuery);
  };

  const renderNewsItem = ({ item }: { item: Article }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('NewsDetail', { article: item })}>
      <Image source={{ uri: item.urlToImage }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.source}>{item.source.name} - {new Date(item.publishedAt).toLocaleDateString()}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Buscar notícias..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        onSubmitEditing={handleSearch}
      />
      {loading && <Text>Carregando...</Text>}
      {error && <Text style={styles.error}>{error}</Text>}
      <FlatList
        data={news}
        keyExtractor={(item: Article) => item.url}
        renderItem={renderNewsItem}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={refreshNews} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  searchInput: { height: 40, borderColor: 'gray', borderWidth: 1, marginBottom: 10, paddingHorizontal: 10 },
  card: { flexDirection: 'row', marginBottom: 10, backgroundColor: '#f9f9f9', padding: 10, borderRadius: 5 },
  image: { width: 100, height: 100, borderRadius: 5 },
  textContainer: { flex: 1, marginLeft: 10 },
  title: { fontSize: 16, fontWeight: 'bold' },
  description: { fontSize: 14, color: 'gray' },
  source: { fontSize: 12, color: 'blue' },
  error: { color: 'red', textAlign: 'center', marginBottom: 10 },
});

export default Home;