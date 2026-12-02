import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';

export default function LoadingScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.emblem}>
        <Text style={styles.emblemText}>E</Text>
      </View>
      <Text style={styles.title}>EMPIRE OF WAR</Text>
      <Text style={styles.subtitle}>CONSTRUA. CONQUISTE. GOVERNE.</Text>
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#d5aa45" />
        <Text style={styles.loadingText}>Preparando seu império...</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3faff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emblem: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 2,
    borderColor: '#d5aa45',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  emblemText: {
    color: '#d5aa45',
    fontSize: 48,
    fontWeight: '700',
  },
  title: {
    color: '#f5f1e8',
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: 2,
  },
  subtitle: {
    color: '#aeb8c4',
    fontSize: 11,
    letterSpacing: 1.5,
    marginTop: 10,
  },
  loading: {
    alignItems: 'center',
    marginTop: 56,
  },
  loadingText: {
    color: '#aeb8c4',
    fontSize: 14,
    marginTop: 12,
  },
});