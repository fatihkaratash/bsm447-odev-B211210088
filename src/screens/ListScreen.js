import { StyleSheet, Text, View, Pressable } from 'react-native';

export default function ListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Liste burada olacak</Text>
      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate('Detay', { article: { titles: { normalized: 'Örnek makale' } } })}
      >
        <Text style={styles.buttonText}>Örnek detayı aç</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    color: '#54595d',
  },
  button: {
    marginTop: 16,
    backgroundColor: '#3366cc',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
