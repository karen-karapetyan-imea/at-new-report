import { ArrowRightIcon } from '@phosphor-icons/react';

import logo from '../../../assets/logos/arty_big_logo.svg';
import { StepActionButton } from '../Ui/StepActionButton';
import { Step1Props } from '../constants';

export const Step1 = ({ onNext }: Step1Props) => {
  return (
    <div className="arty-onboarding-step arty-onboarding-step--welcome">
      <div className="arty-onboarding-step__intro arty-animate-fade-in-up">
        <div className="arty-onboarding-step__logo-wrap">
          <img className="arty-onboarding-step__hero-logo" alt="ArtyTraders" src={logo} />
        </div>
        <div className="arty-onboarding-eyebrow arty-animate-fade-in" style={{ animationDelay: '200ms' }}>
          The Bloomberg Terminal For Art
        </div>
        <h1 className="arty-onboarding-title">
          Welcome to <br />
          <span className="arty-onboarding-title__accent">ArtyTraders</span>
        </h1>
      </div>

      <StepActionButton className="arty-onboarding-button--large arty-animate-fade-in" onClick={onNext}>
        Start Setup
        <ArrowRightIcon weight="bold" size={16} />
      </StepActionButton>
    </div>
  );
};
