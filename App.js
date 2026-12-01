import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vikigündem</Text>
      <Text style={styles.subtitle}>Türkçe Vikipedi'de dün en çok okunanlar</Text>
      <StatusBar style="dark" />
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#202122',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: '#54595d',
  },
});
