import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useStore } from '../../store';

type ProfileStackParamList = {
  ProfileMain: undefined;
  Settings: undefined;
  SettingsDetail: { section: string };
};

type ProfileScreenNavigationProp = NativeStackNavigationProp<ProfileStackParamList, 'ProfileMain'>;

export default function ProfileScreen() {
  const navigation = useNavigation<ProfileScreenNavigationProp>();
  const { user, friends } = useStore();

  const handleEditTrivia = () => {
    // Navigate to Trivia tab's questionnaire
    // For now, we'll just show an alert or navigate to Trivia tab
    // In a real app, you'd use navigation to switch tabs
  };

  const handleUnlockTrivia = () => {
    // Navigate to Trivia tab
    // Similar to above
  };

  const handleViewFriends = () => {
    // Navigate to Friends tab
    // Similar to above
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Top Card */}
        <View style={styles.topCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
          </View>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.campus}>{user.campus}</Text>
          {user.triviaProfile && user.triviaProfile.interests.length > 0 && (
            <View style={styles.interestsContainer}>
              {user.triviaProfile.interests.slice(0, 3).map((interest) => (
                <View key={interest} style={styles.interestChip}>
                  <Text style={styles.interestChipText}>{interest}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Trivia Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trivia</Text>
          {user.triviaUnlocked ? (
            <>
              <Text style={styles.sectionText}>Trivia: Unlocked</Text>
              <TouchableOpacity style={styles.sectionButton} onPress={handleEditTrivia}>
                <Text style={styles.sectionButtonText}>Edit Trivia profile</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.sectionText}>Trivia: Locked</Text>
              <TouchableOpacity style={styles.sectionButton} onPress={handleUnlockTrivia}>
                <Text style={styles.sectionButtonText}>Unlock Trivia</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Friends Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Friends</Text>
          <Text style={styles.sectionText}>
            You've walked with {friends.length} {friends.length === 1 ? 'person' : 'people'}
          </Text>
          <TouchableOpacity style={styles.sectionButton} onPress={handleViewFriends}>
            <Text style={styles.sectionButtonText}>View Friends</Text>
          </TouchableOpacity>
        </View>

        {/* Settings Button */}
        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() => navigation.navigate('Settings')}
        >
          <Text style={styles.settingsButtonText}>Settings</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    padding: 16,
  },
  topCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    color: '#fff',
    fontSize: 40,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 4,
  },
  campus: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
  },
  interestChip: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  interestChipText: {
    fontSize: 14,
    color: '#333',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 12,
  },
  sectionButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  sectionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  settingsButton: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  settingsButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});


