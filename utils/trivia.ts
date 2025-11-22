import { TriviaProfile } from '../types';

export function getMockTriviaQuestion(profile: TriviaProfile): string {
  const questions: string[] = [];

  // Questions based on core values
  if (profile.coreValuesRanked.length > 0) {
    const topValue = profile.coreValuesRanked[0];
    questions.push(`You both care about ${topValue}. What does ${topValue} mean to you?`);
    questions.push(`I see ${topValue} is important to you. How do you pursue that in your daily life?`);
  }

  // Questions based on interests
  if (profile.interests.length > 0) {
    const interest = profile.interests[0];
    questions.push(`You're both into ${interest}. What got you started with that?`);
    questions.push(`Since you both like ${interest}, what's the most interesting thing about it to you?`);
  }

  // Questions based on exercise
  if (profile.exercise.length > 0) {
    const exercise = profile.exercise[0];
    questions.push(`You both do ${exercise}. What's your ideal workout routine?`);
    questions.push(`I see you're into ${exercise}. What keeps you motivated?`);
  }

  // Questions based on cares about
  if (profile.caresAbout.length > 0) {
    const care = profile.caresAbout[0];
    questions.push(`You both care about ${care}. Why is that important to you?`);
  }

  // Questions based on vibe
  if (profile.vibeSliders.depth === 'Deep talks') {
    questions.push(`You both prefer deep conversations. What's something you've been thinking about lately?`);
  }

  if (profile.vibeSliders.energy === 'Chaotic') {
    questions.push(`You both have chaotic energy! What's the wildest thing you did recently?`);
  }

  // Fallback questions
  if (questions.length === 0) {
    questions.push(`What's something you're passionate about right now?`);
    questions.push(`What's been on your mind lately?`);
  }

  // Return a random question
  return questions[Math.floor(Math.random() * questions.length)];
}


