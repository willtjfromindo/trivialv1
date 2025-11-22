import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type TriviaStackParamList = {
  TriviaMain: undefined;
  TriviaQuestionnaire: undefined;
  TriviaUnlocked: undefined;
};

type TriviaUnlockedScreenNavigationProp = NativeStackNavigationProp<TriviaStackParamList, 'TriviaUnlocked'>;

export default function TriviaUnlockedScreen() {
  const navigation = useNavigation<TriviaUnlockedScreenNavigationProp>();

  const handleGoToTrivia = () => {
    navigation.navigate('TriviaMain');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>✨</Text>
        </View>
        <Text style={styles.title}>Trivia unlocked</Text>
        <Text style={styles.description}>
          I've built a connection profile for you. From now on, I'll tailor conversation prompts to this.
        </Text>
        <TouchableOpacity style={styles.button} onPress={handleGoToTrivia}>
          <Text style={styles.buttonText}>Go to Trivia</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFF9E6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  icon: {
    fontSize: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});


