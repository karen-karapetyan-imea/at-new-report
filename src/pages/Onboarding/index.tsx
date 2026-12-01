import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { useNavigate, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Typography } from '@mui/material';

import './onboarding.css';
import { toast } from 'react-toastify';

import { UserDetailsInitialData, CountriesType, UserDetails, GoalOption, RoleOption } from './constants';
import { AmbientBackground } from './Ui/AmbientBackground';
import { ProgressIndicator } from './Ui/ProgressIndicator';
import logo from '../../assets/logos/arty_big_logo.svg';
import { Step2 } from './Steps/Step2';
import { Step1 } from './Steps/Step1';
import { Step3 } from './Steps/Step3';
import { Step4 } from './Steps/Step4';
import { Step5 } from './Steps/Step5';

import {
  completeOnboardingPost,
  getIdentityTypes,
  getIntentChoices,
  getCountries,
} from '/src/services/onboardingService';
import { LayoutLoader } from '/src/common/components/UI-Components/LayoutLoader';
import { getUserInitialData, logOut } from '/src/services/authService';
import { PaletteMode, STORAGE_KEY } from '/src/Contexts/ThemeContext';
import { NewColors } from '/src/globalStyles/colors';
import { getCroppedFile } from '/src/utils';

export const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [completeOnboardingLoading, setCompleteOnboardingLoading] = useState(false);
  const [roles, setRoles] = useState<[] | RoleOption[]>([]);
  const [countries, setCountries] = useState<[] | CountriesType>([]);
  const [goals, setGoals] = useState<[] | GoalOption[]>([]);
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [userDetails, setUserDetails] = useState<UserDetails>(UserDetailsInitialData);
  const [selectedGoal, setSelectedGoal] = useState<string>('');

  const isOnboarded = localStorage.getItem('isOnboarded');
  const refreshToken = localStorage.getItem('refreshToken');
  const token = localStorage.getItem('token');

  const goNext = () => {
    setStep((currentStep) => Math.min(5, currentStep + 1));
  };

  const goBack = () => {
    setStep((currentStep) => Math.max(1, currentStep - 1));
  };

  const toggleGoal = (goalName: string) => {
    setSelectedGoal(goalName);
  };

  const completeOnboarding = async () => {
    setCompleteOnboardingLoading(true);
    let croppedFile;
    if (userDetails.file) {
      croppedFile = await getCroppedFile(URL.createObjectURL(userDetails.file!), userDetails.cropArea!);

      if (!croppedFile) {
        toast.error('Failed to crop image');
        return;
      }
    }
    const formData = new FormData();
    formData.append('identityType', selectedRole);
    formData.append('country', userDetails?.country);
    formData.append('fullName', userDetails?.firstName + ' ' + userDetails?.lastName || '');
    formData.append('companyName', userDetails?.companyName || '');
    formData.append('portfolioInstagram', userDetails?.portfolioLink || '');
    formData.append('websiteUrl', userDetails?.website || '');
    formData.append('phoneNumber', userDetails?.phone || '');
    formData.append('intentChoice', selectedGoal || '');
    formData.append('logoFile', croppedFile || '');

    try {
      await completeOnboardingPost(formData);
      setCompleteOnboardingLoading(false);
      localStorage.setItem('isOnboarded', 'true');
      navigate('/dashboard', { replace: true });
    } catch (error) {
      console.error(error);
    } finally {
      setCompleteOnboardingLoading(false);
    }
  };

  const getIdentityTypeData = async () => {
    try {
      const { data } = await getIdentityTypes();
      setRoles(data.items);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    }
  };

  const getCountriesData = async () => {
    try {
      const { data } = await getCountries();
      setCountries(data.items);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    }
  };

  const getIntentChoicesData = async () => {
    try {
      const { data } = await getIntentChoices();
      setGoals(data.items);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    }
  };

  const fetchUserData = async () => {
    try {
      const { data } = await getUserInitialData();
      setUserDetails({ ...userDetails, firstName: data.firstName, lastName: data.lastName });
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsPageLoading(false);
    }
  };

  const handleBackToLogin = async () => {
    if (!token) {
      return;
    }
    try {
      await logOut({ refreshToken: refreshToken as string });
      const savedTheme = localStorage.getItem(STORAGE_KEY) as null | PaletteMode;
      localStorage.clear();
      localStorage.setItem(STORAGE_KEY, savedTheme as string);
      navigate('/login');
    } catch (error) {
      console.error(error);
      toast.error('Please Try Again');
    }
  };

  useEffect(() => {
    if (isOnboarded === 'true') {
      return;
    }
    getIdentityTypeData();
    getCountriesData();
    getIntentChoicesData();
    fetchUserData();
  }, []);

  return (
    <>
      {isOnboarded === 'true' ? (
        <Navigate to="/dashboard" replace />
      ) : (
        <>
          {isPageLoading ? (
            <LayoutLoader height="0px" />
          ) : (
            <div className="arty-onboarding-page">
              <AmbientBackground />

              <main className="arty-onboarding-shell">
                <header className="arty-onboarding-header">
                  <div className="arty-onboarding-header__logo-group">
                    <img className="arty-onboarding-header__logo" alt="ArtyTraders" src={logo} />
                  </div>
                  <div className="arty-onboarding-header__progress">
                    <ProgressIndicator current={step} total={5} />
                  </div>
                  <div className="arty-onboarding-header__spacer" onClick={handleBackToLogin}>
                    <ArrowBackIosIcon sx={{ color: NewColors().primary, fontSize: '14px' }} />
                    <Typography
                      sx={{
                        fontSize: 14,
                      }}
                      color={NewColors().primary}
                    >
                      Back to login
                    </Typography>
                  </div>
                </header>

                <div className="arty-onboarding-mobile-progress">
                  <ProgressIndicator current={step} total={5} />
                </div>

                <section className="arty-onboarding-content-area">
                  <div
                    className={['arty-onboarding-content', 'arty-animate-fade-in-up']
                      .filter(Boolean)
                      .join(' ')}
                    key={step}
                  >
                    {step === 1 && <Step1 onNext={goNext} />}
                    {step === 2 && (
                      <Step2
                        selectedRole={selectedRole}
                        onSelect={setSelectedRole}
                        onBack={goBack}
                        onNext={goNext}
                        roles={roles}
                      />
                    )}
                    {step === 3 && selectedRole && (
                      <Step3
                        onChange={setUserDetails}
                        details={userDetails}
                        countries={countries}
                        role={selectedRole}
                        onBack={goBack}
                        onNext={goNext}
                        roles={roles}
                      />
                    )}
                    {step === 4 && (
                      <Step4
                        selectedGoal={selectedGoal}
                        onToggle={toggleGoal}
                        onBack={goBack}
                        onNext={goNext}
                        onSkip={goNext}
                        goals={goals}
                      />
                    )}
                    {step === 5 && (
                      <Step5
                        completeOnboardingLoading={completeOnboardingLoading}
                        onComplete={completeOnboarding}
                        onBack={goBack}
                      />
                    )}
                  </div>
                </section>

                <footer className="arty-onboarding-footer">
                  <span>© ArtyTraders</span>
                  <span>Secured · Encrypted · Confidential</span>
                </footer>
              </main>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default Onboarding;
