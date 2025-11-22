import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { useStore } from '../../store';
import { getMockTriviaQuestion } from '../../utils/trivia';

type HomeStackParamList = {
  HomeMain: undefined;
  StartWalk: undefined;
  WalkDetails: { walkIntentId: string };
  WalkChat: { walkIntentId: string; userName: string; destination: string };
};

type WalkChatScreenRouteProp = RouteProp<HomeStackParamList, 'WalkChat'>;

interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
}

export default function WalkChatScreen() {
  const route = useRoute<WalkChatScreenRouteProp>();
  const { userName, destination } = route.params;
  const { user } = useStore();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', text: 'Hey! Ready to walk?', isUser: false },
    { id: '2', text: 'Yes! On my way', isUser: true },
  ]);
  const [inputText, setInputText] = useState('');

  const triviaQuestion = user.triviaUnlocked && user.triviaProfile
    ? getMockTriviaQuestion(user.triviaProfile)
    : null;

  const handleSend = () => {
    if (inputText.trim()) {
      setMessages([
        ...messages,
        { id: Date.now().toString(), text: inputText, isUser: true },
      ]);
      setInputText('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{userName}</Text>
        <Text style={styles.headerSubtitle}>Walk to {destination}</Text>
      </View>

      <ScrollView style={styles.messagesContainer} contentContainerStyle={styles.messagesContent}>
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[styles.messageBubble, msg.isUser ? styles.userBubble : styles.otherBubble]}
          >
            <Text style={[styles.messageText, msg.isUser && styles.userMessageText]}>
              {msg.text}
            </Text>
          </View>
        ))}

        {user.triviaUnlocked && triviaQuestion && (
          <View style={styles.triviaCard}>
            <Text style={styles.triviaCardTitle}>Trivia suggestion</Text>
            <Text style={styles.triviaCardText}>{triviaQuestion}</Text>
          </View>
        )}

        {!user.triviaUnlocked && (
          <View style={styles.triviaBanner}>
            <Text style={styles.triviaBannerText}>
              Unlock Trivia to get AI conversation prompts here.
            </Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type a message..."
          multiline
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
  },
  messageBubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 8,
  },
  userBubble: {
    backgroundColor: '#007AFF',
    alignSelf: 'flex-end',
  },
  otherBubble: {
    backgroundColor: '#E5E5E5',
    alignSelf: 'flex-start',
  },
  messageText: {
    fontSize: 16,
    color: '#333',
  },
  userMessageText: {
    color: '#fff',
  },
  triviaCard: {
    backgroundColor: '#FFF9E6',
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  triviaCardTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  triviaCardText: {
    fontSize: 14,
    color: '#333',
  },
  triviaBanner: {
    backgroundColor: '#E5E5E5',
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  triviaBannerText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    maxHeight: 100,
    marginRight: 8,
  },
  sendButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});


