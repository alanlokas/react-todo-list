import { format } from 'date-fns';

const STORAGE_KEYS = {
  USER_PROFILE: 'expense_tracker_user_profile',
  MONTHS: 'expense_tracker_months',
};

export const getUserProfile = () => {
  const profile = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
  return profile ? JSON.parse(profile) : { incomeSources: [], onboardingComplete: false };
};

export const saveUserProfile = (profile) => {
  localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
};

export const getMonths = () => {
  const months = localStorage.getItem(STORAGE_KEYS.MONTHS);
  return months ? JSON.parse(months) : {};
};

export const getMonth = (monthId) => {
  const months = getMonths();
  return months[monthId] || null;
};

export const saveMonth = (monthId, monthData) => {
  const months = getMonths();
  months[monthId] = monthData;
  localStorage.setItem(STORAGE_KEYS.MONTHS, JSON.stringify(months));
};

export const getCurrentMonthId = () => format(new Date(), 'yyyy-MM');

export const DEFAULT_CATEGORIES = [
  'Electricity',
  'Water',
  'Utilities / Cleaning',
  'Loan / Rent',
  'Food'
];

export const initializeMonth = (monthId, totalIncome) => {
  const newMonth = {
    budget: totalIncome,
    expenses: DEFAULT_CATEGORIES.map((cat, index) => ({
      id: `default-${index}-${Date.now()}`,
      category: cat,
      plannedAmount: 0,
      actualAmount: 0,
      status: 'planned'
    }))
  };
  saveMonth(monthId, newMonth);
  return newMonth;
};
