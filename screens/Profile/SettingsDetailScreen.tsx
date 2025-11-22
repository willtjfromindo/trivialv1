import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Switch,
  TextInput,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { useStore } from '../../store';

type ProfileStackParamList = {
  ProfileMain: undefined;
  Settings: undefined;
  SettingsDetail: { section: string };
};

type SettingsDetailScreenRouteProp = RouteProp<ProfileStackParamList, 'SettingsDetail'>;

export default function SettingsDetailScreen() {
  const route = useRoute<SettingsDetailScreenRouteProp>();
  const { section } = route.params;
  const { user } = useStore();
  const [toggleValue, setToggleValue] = useState(true);
  const [textValue, setTextValue] = useState('');

  const getTitle = () => {
    const titles: Record<string, string> = {
      password: 'Password & security',
      personal: 'Personal details',
      info: 'Info',
      subscriptions: 'Subscriptions',
      blocked: 'Blocked',
      permissions: 'Device permissions',
      accessibility: 'Accessibility',
      language: 'Language & translation',
      media: 'Media quality',
      'app-permissions': 'App & website permissions',
      supervision: 'Supervision',
      linked: 'Linked accounts',
      privacy: 'Privacy center',
      help: 'Help & support',
      feedback: 'Community / feedback',
      notes: 'Notes',
      about: 'About',
    };
    return titles[section] || 'Settings';
  };

  const renderContent = () => {
    switch (section) {
      case 'subscriptions':
        return (
          <View style={styles.content}>
            <Text style={styles.label}>Trivia Status</Text>
            <Text style={styles.value}>
              {user.triviaUnlocked ? 'Unlocked' : 'Locked'}
            </Text>
            <Text style={styles.description}>
              {user.triviaUnlocked
                ? 'Your Trivia profile is active and will be used to generate conversation prompts.'
                : 'Complete the questionnaire to unlock Trivia features.'}
            </Text>
          </View>
        );
      case 'permissions':
        return (
          <View style={styles.content}>
            <View style={styles.toggleRow}>
              <Text style={styles.label}>Location</Text>
              <Switch value={toggleValue} onValueChange={setToggleValue} />
            </View>
            <View style={styles.toggleRow}>
              <Text style={styles.label}>Notifications</Text>
              <Switch value={toggleValue} onValueChange={setToggleValue} />
            </View>
          </View>
        );
      case 'about':
        return (
          <View style={styles.content}>
            <Text style={styles.label}>App Version</Text>
            <Text style={styles.value}>1.0.0</Text>
            <Text style={styles.description}>
              Trivial helps you find walking companions and have better conversations.
            </Text>
          </View>
        );
      default:
        return (
          <View style={styles.content}>
            <Text style={styles.description}>
              This is a placeholder settings screen for {section}.
            </Text>
            <View style={styles.toggleRow}>
              <Text style={styles.label}>Sample Toggle</Text>
              <Switch value={toggleValue} onValueChange={setToggleValue} />
            </View>
            <TextInput
              style={styles.textInput}
              placeholder="Sample text input"
              value={textValue}
              onChangeText={setTextValue}
            />
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {renderContent()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollContent: {
    padding: 16,
  },
  content: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  value: {
    fontSize: 16,
    color: '#666',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginTop: 16,
  },
});


