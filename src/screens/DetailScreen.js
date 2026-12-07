import { Linking, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { Image } from 'expo-image';
import { kisalt } from '../format';
import { ISTEK_BASLIGI } from '../api';

export default function DetailScreen({ route }) {
  // Seçilen kayıt navigasyon parametresiyle gelir
  const { article } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {article.thumbnail && (
        <Image
          source={{ uri: article.thumbnail.source, headers: ISTEK_BASLIGI }}
          style={[styles.image, { aspectRatio: article.thumbnail.width / article.thumbnail.height }]}
        />
      )}

      <Text style={styles.title}>{article.titles.normalized}</Text>
      <Text style={styles.description}>{article.description ?? 'Açıklama yok'}</Text>
      <Text style={styles.views}>Dün {kisalt(article.views)} kez okundu</Text>

      <Text style={styles.extract}>{article.extract}</Text>

      <Pressable style={styles.button} onPress={() => Linking.openURL(article.content_urls.mobile.page).catch(() => {})}>
        <Text style={styles.buttonText}>Vikipedi'de aç</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 16,
  },
  image: {
    width: '100%',
    maxHeight: 400,
    alignSelf: 'center',
    marginBottom: 16,
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#202122',
  },
  description: {
    marginTop: 4,
    fontSize: 15,
    fontStyle: 'italic',
    color: '#54595d',
  },
  views: {
    marginTop: 8,
    fontSize: 13,
    color: '#72777d',
  },
  extract: {
    marginTop: 16,
    fontSize: 16,
    lineHeight: 24,
    color: '#202122',
  },
  button: {
    marginTop: 24,
    backgroundColor: '#3366cc',
    paddingVertical: 12,
    borderRadius: 4,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
