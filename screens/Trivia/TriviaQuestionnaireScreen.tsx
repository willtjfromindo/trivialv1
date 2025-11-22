import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useStore } from '../../store';
import { TriviaProfile } from '../../types';

type TriviaStackParamList = {
  TriviaMain: undefined;
  TriviaQuestionnaire: undefined;
  TriviaUnlocked: undefined;
};

type TriviaQuestionnaireScreenNavigationProp = NativeStackNavigationProp<TriviaStackParamList, 'TriviaQuestionnaire'>;

const CARES_ABOUT_OPTIONS = [
  'Family & close friends',
  'Health & fitness',
  'Career & ambition',
  'Creativity & making things',
  'Exploring / adventure',
  'Helping others',
];

const INTERESTS_OPTIONS = [
  'MMA',
  'Coding',
  'EDM',
  'Gaming',
  'Anime',
  'Startups',
  'Reading',
  'Music',
  'Travel',
  'Photography',
];

const EXERCISE_OPTIONS = [
  'Gym',
  'BJJ / MMA',
  'Running',
  'Team sports',
  'Yoga',
  'I don\'t but I want to',
];

const VALUES_OPTIONS = [
  'Impact',
  'Money',
  'Freedom',
  'Stability',
  'Love',
  'Fun',
  'Learning',
];

export default function TriviaQuestionnaireScreen() {
  const navigation = useNavigation<TriviaQuestionnaireScreenNavigationProp>();
  const { setTriviaProfile, user } = useStore();
  const [step, setStep] = useState(1);

  // Step 1: Things you care about
  const [caresAbout, setCaresAbout] = useState<string[]>([]);
  const [oneLinePurpose, setOneLinePurpose] = useState('');

  // Step 2: Interests
  const [interests, setInterests] = useState<string[]>([]);
  const [topTopics, setTopTopics] = useState('');

  // Step 3: TV / Media
  const [favoriteShows, setFavoriteShows] = useState('');
  const [comfortShow, setComfortShow] = useState('');

  // Step 4: Exercise & lifestyle
  const [exercise, setExercise] = useState<string[]>([]);
  const [depth, setDepth] = useState<'Deep talks' | 'Light banter'>('Deep talks');
  const [energy, setEnergy] = useState<'Chill' | 'Chaotic'>('Chill');

  // Step 5: Values
  const [coreValuesRanked, setCoreValuesRanked] = useState<string[]>([]);
  const [futureVision, setFutureVision] = useState('');

  const toggleSelection = (
    item: string,
    selected: string[],
    setSelected: (items: string[]) => void
  ) => {
    if (selected.includes(item)) {
      setSelected(selected.filter((i) => i !== item));
    } else {
      setSelected([...selected, item]);
    }
  };

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleComplete = () => {
    const profile: TriviaProfile = {
      coreValuesRanked: coreValuesRanked.length > 0 ? coreValuesRanked : ['Fun', 'Learning', 'Freedom'],
      caresAbout: caresAbout.length > 0 ? caresAbout : ['Health & fitness'],
      interests: interests.length > 0 ? interests : ['Coding'],
      media: {
        favoriteShows: favoriteShows.split(',').map((s) => s.trim()).filter(Boolean),
        creators: [],
      },
      exercise: exercise.length > 0 ? exercise : [],
      vibeSliders: {
        depth,
        energy,
      },
      oneLinePurpose: oneLinePurpose || 'Living life to the fullest',
    };

    setTriviaProfile(profile);
    navigation.navigate('TriviaUnlocked');
  };

  const renderStep1 = () => (
    <View>
      <Text style={styles.stepTitle}>Things you care about</Text>
      <View style={styles.chipContainer}>
        {CARES_ABOUT_OPTIONS.map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.chip,
              caresAbout.includes(option) && styles.chipSelected,
            ]}
            onPress={() => toggleSelection(option, caresAbout, setCaresAbout)}
          >
            <Text
              style={[
                styles.chipText,
                caresAbout.includes(option) && styles.chipTextSelected,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <TextInput
        style={styles.textInput}
        placeholder="If you had to pick one thing your life is about, what is it?"
        value={oneLinePurpose}
        onChangeText={setOneLinePurpose}
        multiline
      />
    </View>
  );

  const renderStep2 = () => (
    <View>
      <Text style={styles.stepTitle}>Interests</Text>
      <View style={styles.chipContainer}>
        {INTERESTS_OPTIONS.map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.chip,
              interests.includes(option) && styles.chipSelected,
            ]}
            onPress={() => toggleSelection(option, interests, setInterests)}
          >
            <Text
              style={[
                styles.chipText,
                interests.includes(option) && styles.chipTextSelected,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <TextInput
        style={styles.textInput}
        placeholder="3 topics you'd happily talk about for an hour"
        value={topTopics}
        onChangeText={setTopTopics}
        multiline
      />
    </View>
  );

  const renderStep3 = () => (
    <View>
      <Text style={styles.stepTitle}>TV / Media</Text>
      <TextInput
        style={styles.textInput}
        placeholder="What shows or creators are you into right now?"
        value={favoriteShows}
        onChangeText={setFavoriteShows}
        multiline
      />
      <TextInput
        style={[styles.textInput, { marginTop: 16 }]}
        placeholder="What's your comfort show or movie?"
        value={comfortShow}
        onChangeText={setComfortShow}
        multiline
      />
    </View>
  );

  const renderStep4 = () => (
    <View>
      <Text style={styles.stepTitle}>Exercise & lifestyle</Text>
      <View style={styles.chipContainer}>
        {EXERCISE_OPTIONS.map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.chip,
              exercise.includes(option) && styles.chipSelected,
            ]}
            onPress={() => toggleSelection(option, exercise, setExercise)}
          >
            <Text
              style={[
                styles.chipText,
                exercise.includes(option) && styles.chipTextSelected,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.binaryChoice}>
        <Text style={styles.binaryLabel}>Are you more:</Text>
        <View style={styles.segmentedControl}>
          <TouchableOpacity
            style={[
              styles.segment,
              depth === 'Light banter' && styles.segmentActive,
            ]}
            onPress={() => setDepth('Light banter')}
          >
            <Text
              style={[
                styles.segmentText,
                depth === 'Light banter' && styles.segmentTextActive,
              ]}
            >
              Light banter
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.segment,
              depth === 'Deep talks' && styles.segmentActive,
            ]}
            onPress={() => setDepth('Deep talks')}
          >
            <Text
              style={[
                styles.segmentText,
                depth === 'Deep talks' && styles.segmentTextActive,
              ]}
            >
              Deep talks
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.binaryChoice}>
        <Text style={styles.binaryLabel}>Are you more:</Text>
        <View style={styles.segmentedControl}>
          <TouchableOpacity
            style={[
              styles.segment,
              energy === 'Chill' && styles.segmentActive,
            ]}
            onPress={() => setEnergy('Chill')}
          >
            <Text
              style={[
                styles.segmentText,
                energy === 'Chill' && styles.segmentTextActive,
              ]}
            >
              Chill
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.segment,
              energy === 'Chaotic' && styles.segmentActive,
            ]}
            onPress={() => setEnergy('Chaotic')}
          >
            <Text
              style={[
                styles.segmentText,
                energy === 'Chaotic' && styles.segmentTextActive,
              ]}
            >
              Chaotic
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderStep5 = () => (
    <View>
      <Text style={styles.stepTitle}>What you care about most in life</Text>
      <Text style={styles.stepSubtitle}>
        Tap to select your top values (tap again to remove)
      </Text>
      <View style={styles.chipContainer}>
        {VALUES_OPTIONS.map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.chip,
              coreValuesRanked.includes(option) && styles.chipSelected,
            ]}
            onPress={() => {
              if (coreValuesRanked.includes(option)) {
                setCoreValuesRanked(coreValuesRanked.filter((v) => v !== option));
              } else {
                setCoreValuesRanked([...coreValuesRanked, option]);
              }
            }}
          >
            <Text
              style={[
                styles.chipText,
                coreValuesRanked.includes(option) && styles.chipTextSelected,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <TextInput
        style={styles.textInput}
        placeholder="When you look back 10 years from now, what do you hope you've done?"
        value={futureVision}
        onChangeText={setFutureVision}
        multiline
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.progressText}>
          Step {step} of 5
        </Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${(step / 5) * 100}%` }]} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
        {step === 4 && renderStep4()}
        {step === 5 && renderStep5()}
      </ScrollView>

      <View style={styles.footer}>
        {step > 1 && (
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>
            {step === 5 ? 'Complete' : 'Next'}
          </Text>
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
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E5E5E5',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
  },
  content: {
    padding: 16,
    flexGrow: 1,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 8,
  },
  stepSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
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
  textInput: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  binaryChoice: {
    marginBottom: 24,
  },
  binaryLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 4,
  },
  segment: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 6,
  },
  segmentActive: {
    backgroundColor: '#007AFF',
  },
  segmentText: {
    fontSize: 14,
    color: '#666',
  },
  segmentTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    gap: 12,
  },
  backButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  nextButton: {
    flex: 2,
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});


