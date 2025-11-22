import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../../store';

type ProfileStackParamList = {
  ProfileMain: undefined;
  Settings: undefined;
  SettingsDetail: { section: string };
};

type SettingsScreenNavigationProp = NativeStackNavigationProp<ProfileStackParamList, 'Settings'>;

interface SettingsItem {
  id: string;
  title: string;
  section: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const SETTINGS_SECTIONS: { title: string; items: SettingsItem[] }[] = [
  {
    title: 'Account Center',
    items: [
      { id: '1', title: 'Password & security', section: 'password', icon: 'lock-closed-outline' },
      { id: '2', title: 'Personal details', section: 'personal', icon: 'person-outline' },
      { id: '3', title: 'Info', section: 'info', icon: 'information-circle-outline' },
      { id: '4', title: 'Subscriptions', section: 'subscriptions', icon: 'card-outline' },
    ],
  },
  {
    title: 'Account privacy',
    items: [
      { id: '5', title: 'Blocked', section: 'blocked', icon: 'ban-outline' },
    ],
  },
  {
    title: 'Device & app',
    items: [
      { id: '6', title: 'Device permissions', section: 'permissions', icon: 'settings-outline' },
      { id: '7', title: 'Accessibility', section: 'accessibility', icon: 'accessibility-outline' },
      { id: '8', title: 'Language & translation', section: 'language', icon: 'language-outline' },
      { id: '9', title: 'Media quality', section: 'media', icon: 'image-outline' },
      { id: '10', title: 'App & website permissions', section: 'app-permissions', icon: 'globe-outline' },
      { id: '11', title: 'Supervision', section: 'supervision', icon: 'shield-outline' },
      { id: '12', title: 'Linked accounts', section: 'linked', icon: 'link-outline' },
    ],
  },
  {
    title: 'Privacy & help',
    items: [
      { id: '13', title: 'Privacy center', section: 'privacy', icon: 'lock-closed-outline' },
      { id: '14', title: 'Help & support', section: 'help', icon: 'help-circle-outline' },
      { id: '15', title: 'Community / feedback', section: 'feedback', icon: 'chatbubbles-outline' },
      { id: '16', title: 'Notes', section: 'notes', icon: 'document-text-outline' },
    ],
  },
  {
    title: 'About & session',
    items: [
      { id: '17', title: 'About', section: 'about', icon: 'information-circle-outline' },
      { id: '18', title: 'Log out', section: 'logout', icon: 'log-out-outline' },
    ],
  },
];

export default function SettingsScreen() {
  const navigation = useNavigation<SettingsScreenNavigationProp>();
  const { setUser } = useStore();

  const handleItemPress = (item: SettingsItem) => {
    if (item.section === 'logout') {
      // Reset to initial state
      setUser({
        id: '1',
        name: 'Alex Chen',
        campus: 'UCLA',
        triviaUnlocked: false,
        useTriviaInWalks: true,
      });
      // Show alert (mock)
      alert('Logged out (mock)');
    } else {
      navigation.navigate('SettingsDetail', { section: item.section });
    }
  };

  const renderItem = ({ item }: { item: SettingsItem }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => handleItemPress(item)}
    >
      <Ionicons name={item.icon} size={24} color="#333" style={styles.itemIcon} />
      <Text style={styles.itemText}>{item.title}</Text>
      <Ionicons name="chevron-forward" size={20} color="#999" />
    </TouchableOpacity>
  );

  const renderSection = ({ item: section }: { item: typeof SETTINGS_SECTIONS[0] }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{section.title}</Text>
      {section.items.map((item) => (
        <View key={item.id}>
          {renderItem({ item })}
        </View>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={SETTINGS_SECTIONS}
        renderItem={renderSection}
        keyExtractor={(item) => item.title}
        contentContainerStyle={styles.content}
      />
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  itemIcon: {
    marginRight: 12,
  },
  itemText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
});


