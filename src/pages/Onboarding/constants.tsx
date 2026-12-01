import { Area } from 'react-easy-crop';
import { ReactNode } from 'react';

export type RoleCategory = 'advisor' | 'business' | 'individual';

export const STEP_LABELS = ['Welcome', 'Role', 'Details', 'Goals', 'Credits'];

export type CountriesType = { code: string; name: string }[];

export interface GoalOption {
  description: string;
  value: string;
  name: string;
}

export interface FieldProps {
  children: ReactNode;
  required?: boolean;
  error?: string;
  label: string;
}

export const UserDetailsInitialData = {
  portfolioLink: '',
  companyName: '',
  firstName: '',
  lastName: '',
  website: '',
  country: '',
  file: null,
  phone: '',
};
export interface UserDetails {
  portfolioLink?: string;
  companyName?: string;
  file?: File | null;
  firstName?: string;
  lastName?: string;
  website?: string;
  cropArea?: Area;
  country: string;
  phone?: string;
}

export interface RoleOption {
  category: RoleCategory;
  description: string;
  label: string;
}

export interface StepActionButtonProps {
  variant?: 'ghost' | 'primary';
  type?: 'button' | 'submit';
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}

export interface Step1Props {
  onNext: () => void;
}

export interface Step2Props {
  onSelect: (role: string) => void;
  selectedRole: null | string;
  roles: [] | RoleOption[];
  onBack: () => void;
  onNext: () => void;
}

export interface Step3Props {
  onChange: (details: UserDetails) => void;
  roles: [] | RoleOption[];
  countries: CountriesType;
  details: UserDetails;
  onBack: () => void;
  onNext: () => void;
  role: string;
}

export interface Step4Props {
  onToggle: (goalName: string) => void;
  goals: [] | GoalOption[];
  selectedGoal: string;
  onBack: () => void;
  onNext: () => void;
  onSkip: () => void;
}

export interface Step5Props {
  completeOnboardingLoading: boolean;
  onComplete: () => void;
  onBack: () => void;
}
