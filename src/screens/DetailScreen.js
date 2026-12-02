import { StyleSheet, Text, View } from 'react-native';

export default function DetailScreen({ route }) {
  // Seçilen kayıt navigasyon parametresiyle gelir
  const { article } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{article.titles.normalized}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#202122',
  },
});
