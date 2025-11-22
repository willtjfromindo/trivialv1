import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Switch,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useStore } from '../../store';
import { getMockTriviaQuestion } from '../../utils/trivia';

type TriviaStackParamList = {
  TriviaMain: undefined;
  TriviaQuestionnaire: undefined;
  TriviaUnlocked: undefined;
};

type TriviaScreenNavigationProp = NativeStackNavigationProp<TriviaStackParamList, 'TriviaMain'>;

export default function TriviaScreen() {
  const navigation = useNavigation<TriviaScreenNavigationProp>();
  const { user, updateUser } = useStore();
  const [activeTab, setActiveTab] = useState<'walks' | 'solo'>('walks');
  const [currentQuestion, setCurrentQuestion] = useState<string | null>(null);

  if (!user.triviaUnlocked) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.lockedContent}>
          <Text style={styles.lockedTitle}>Use Trivia to 10× your conversations</Text>
          <Text style={styles.lockedSubtext}>
            I learn what actually matters to you, then guide your walks so they feel less small talk, more real talk.
          </Text>
          <TouchableOpacity
            style={styles.buildButton}
            onPress={() => navigation.navigate('TriviaQuestionnaire')}
          >
            <Text style={styles.buildButtonText}>Build my connection profile</Text>
          </TouchableOpacity>
          <Text style={styles.lockedNote}>
            You'll only do this once, and I'll use it to make better prompts.
          </Text>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const handleGetQuestion = () => {
    if (user.triviaProfile) {
      const question = getMockTriviaQuestion(user.triviaProfile);
      setCurrentQuestion(question);
    }
  };

  const handleToggleTrivia = (value: boolean) => {
    updateUser({ useTriviaInWalks: value });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'walks' && styles.tabActive]}
          onPress={() => setActiveTab('walks')}
        >
          <Text style={[styles.tabText, activeTab === 'walks' && styles.tabTextActive]}>
            During walks
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'solo' && styles.tabActive]}
          onPress={() => setActiveTab('solo')}
        >
          <Text style={[styles.tabText, activeTab === 'solo' && styles.tabTextActive]}>
            Solo practice
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {activeTab === 'walks' && (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Connection blueprint</Text>
              {user.triviaProfile && (
                <>
                  <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Top values</Text>
                    <View style={styles.chipContainer}>
                      {user.triviaProfile.coreValuesRanked.slice(0, 3).map((value) => (
                        <View key={value} style={styles.chip}>
                          <Text style={styles.chipText}>{value}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                  <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Key interests</Text>
                    <View style={styles.chipContainer}>
                      {user.triviaProfile.interests.slice(0, 3).map((interest) => (
                        <View key={interest} style={styles.chip}>
                          <Text style={styles.chipText}>{interest}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                  <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Vibe</Text>
                    <Text style={styles.vibeText}>
                      {user.triviaProfile.vibeSliders.depth} · {user.triviaProfile.vibeSliders.energy}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => navigation.navigate('TriviaQuestionnaire')}
                  >
                    <Text style={styles.editButtonText}>Edit profile</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Auto-prompts in walks</Text>
              <Text style={styles.cardDescription}>
                When you're chatting with someone, Trivia can generate prompts that fit both of you.
              </Text>
              <View style={styles.toggleRow}>
                <Text style={styles.toggleLabel}>Use Trivia in walks</Text>
                <Switch
                  value={user.useTriviaInWalks ?? true}
                  onValueChange={handleToggleTrivia}
                />
              </View>
            </View>
          </>
        )}

        {activeTab === 'solo' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Warm-up questions</Text>
            <TouchableOpacity style={styles.questionButton} onPress={handleGetQuestion}>
              <Text style={styles.questionButtonText}>Give me a question</Text>
            </TouchableOpacity>
            {currentQuestion && (
              <View style={styles.questionCard}>
                <Text style={styles.questionText}>{currentQuestion}</Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  lockedContent: {
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100%',
  },
  lockedTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#333',
  },
  lockedSubtext: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 32,
    lineHeight: 24,
  },
  buildButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
  },
  buildButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  lockedNote: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#007AFF',
  },
  tabText: {
    fontSize: 16,
    color: '#666',
  },
  tabTextActive: {
    color: '#007AFF',
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  section: {
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#666',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  chipText: {
    fontSize: 14,
    color: '#333',
  },
  vibeText: {
    fontSize: 16,
    color: '#333',
  },
  editButton: {
    marginTop: 8,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 8,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleLabel: {
    fontSize: 16,
    color: '#333',
  },
  questionButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  questionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  questionCard: {
    backgroundColor: '#F5F5F5',
    padding: 16,
    borderRadius: 12,
  },
  questionText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
});


