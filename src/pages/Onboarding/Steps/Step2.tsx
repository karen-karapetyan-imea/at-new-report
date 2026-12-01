import { ArrowRightIcon, ArrowLeftIcon, CheckIcon } from '@phosphor-icons/react';

import { StepActionButton } from '../Ui/StepActionButton';
import { Step2Props } from '../constants';

export const Step2 = ({ selectedRole, onSelect, onBack, onNext, roles }: Step2Props) => {
  return (
    <div className="arty-onboarding-step">
      <div className="arty-onboarding-step__heading-group">
        <div className="arty-onboarding-eyebrow">Step 02 — Identity</div>
        <h2 className="arty-onboarding-subtitle">Tell us who you are</h2>
        <p className="arty-onboarding-copy">We&apos;ll tailor your experience based on your role.</p>
      </div>

      <div className="arty-onboarding-role-grid">
        {roles.map((role, index) => {
          const isSelected = selectedRole === role.label;

          return (
            <button
              className={[
                'arty-onboarding-role-card',
                'arty-animate-slide-up',
                isSelected ? 'arty-onboarding-role-card--selected' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{ animationDelay: `${index * 30}ms` }}
              onClick={() => onSelect(role.label)}
              key={role.label}
              type="button"
            >
              {isSelected && (
                <span className="arty-onboarding-role-card__check">
                  <CheckIcon color="black" weight="bold" size={14} />
                </span>
              )}
              <span className="arty-onboarding-role-card__title">{role.label}</span>
              <span className="arty-onboarding-role-card__description">{role.description}</span>
            </button>
          );
        })}
      </div>

      <div className="arty-onboarding-actions">
        <StepActionButton onClick={onBack} variant="ghost">
          <ArrowLeftIcon weight="bold" size={16} />
          Back
        </StepActionButton>
        <StepActionButton
          className="arty-onboarding-button--continue"
          disabled={!selectedRole}
          onClick={onNext}
        >
          Continue
          <ArrowRightIcon weight="bold" size={16} />
        </StepActionButton>
      </div>
    </div>
  );
};
