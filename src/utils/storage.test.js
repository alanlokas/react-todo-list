import { getUserProfile, saveUserProfile } from './storage';

describe('Storage Utils', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('getUserProfile returns default if empty', () => {
    const profile = getUserProfile();
    expect(profile.onboardingComplete).toBe(false);
    expect(profile.incomeSources).toEqual([]);
  });

  test('saveUserProfile saves correctly', () => {
    const profile = { incomeSources: [{ name: 'Salary', amount: 5000 }], onboardingComplete: true };
    saveUserProfile(profile);
    expect(getUserProfile()).toEqual(profile);
  });
});
