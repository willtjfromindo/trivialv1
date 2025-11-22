import React, { useState } from 'react';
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
import { WalkIntent } from '../../types';

type HomeStackParamList = {
  HomeMain: undefined;
  StartWalk: undefined;
  WalkDetails: { walkIntentId: string };
  WalkChat: { walkIntentId: string; userName: string; destination: string };
};

type StartWalkScreenNavigationProp = NativeStackNavigationProp<HomeStackParamList, 'StartWalk'>;

const FROM_AREAS: Array<"The Hill" | "Westwood" | "On campus"> = ['The Hill', 'Westwood', 'On campus'];
const TO_AREAS: Array<"Gym" | "Library" | "Class" | "Dining"> = ['Gym', 'Library', 'Class', 'Dining'];
const LEAVE_TIMES = [
  { label: 'Now', minutes: 0 },
  { label: '5 min', minutes: 5 },
  { label: '10 min', minutes: 10 },
  { label: '15 min', minutes: 15 },
];

export default function StartWalkScreen() {
  const navigation = useNavigation<StartWalkScreenNavigationProp>();
  const { addWalkIntent, user } = useStore();
  const [fromArea, setFromArea] = useState<"The Hill" | "Westwood" | "On campus" | null>(null);
  const [toArea, setToArea] = useState<"Gym" | "Library" | "Class" | "Dining" | null>(null);
  const [leaveInMinutes, setLeaveInMinutes] = useState<number | null>(null);

  const handleFindSomeone = () => {
    if (!fromArea || !toArea || leaveInMinutes === null) {
      return;
    }

    // Create a mock walk intent
    const newIntent: WalkIntent = {
      id: `w${Date.now()}`,
      userId: 'u999',
      userName: 'Match Found',
      fromArea,
      toArea,
      leaveInMinutes,
      major: 'Computer Science',
      year: 'Junior',
    };

    addWalkIntent(newIntent);
    navigation.navigate('WalkDetails', { walkIntentId: newIntent.id });
  };

  const canProceed = fromArea && toArea && leaveInMinutes !== null;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Where are you leaving from?</Text>
          <View style={styles.chipContainer}>
            {FROM_AREAS.map((area) => (
              <TouchableOpacity
                key={area}
                style={[
                  styles.chip,
                  fromArea === area && styles.chipSelected,
                ]}
                onPress={() => setFromArea(area)}
              >
                <Text
                  style={[
                    styles.chipText,
                    fromArea === area && styles.chipTextSelected,
                  ]}
                >
                  {area}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Where are you going?</Text>
          <View style={styles.chipContainer}>
            {TO_AREAS.map((area) => (
              <TouchableOpacity
                key={area}
                style={[
                  styles.chip,
                  toArea === area && styles.chipSelected,
                ]}
                onPress={() => setToArea(area)}
              >
                <Text
                  style={[
                    styles.chipText,
                    toArea === area && styles.chipTextSelected,
                  ]}
                >
                  {area}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>When are you leaving?</Text>
          <View style={styles.chipContainer}>
            {LEAVE_TIMES.map((time) => (
              <TouchableOpacity
                key={time.minutes}
                style={[
                  styles.chip,
                  leaveInMinutes === time.minutes && styles.chipSelected,
                ]}
                onPress={() => setLeaveInMinutes(time.minutes)}
              >
                <Text
                  style={[
                    styles.chipText,
                    leaveInMinutes === time.minutes && styles.chipTextSelected,
                  ]}
                >
                  {time.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[styles.findButton, !canProceed && styles.findButtonDisabled]}
          onPress={handleFindSomeone}
          disabled={!canProceed}
        >
          <Text style={styles.findButtonText}>Find someone</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  chipSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  chipText: {
    fontSize: 14,
    color: '#333',
  },
  chipTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  findButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  findButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  findButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});


