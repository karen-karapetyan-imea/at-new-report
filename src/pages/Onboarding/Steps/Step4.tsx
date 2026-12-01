import { ArrowRightIcon, ArrowLeftIcon, CheckIcon } from '@phosphor-icons/react';

import { StepActionButton } from '../Ui/StepActionButton';
import { Step4Props } from '../constants';

export const Step4 = ({ selectedGoal, onToggle, onBack, onNext, onSkip, goals }: Step4Props) => {
  return (
    <div className="arty-onboarding-step">
      <div className="arty-onboarding-step__heading-group">
        <div className="arty-onboarding-eyebrow">Step 04 — Intent</div>
        <h2 className="arty-onboarding-subtitle">What do you want to do first?</h2>
        <p className="arty-onboarding-copy">This helps us guide your experience. Select any that apply.</p>
      </div>

      <div className="arty-onboarding-goal-grid">
        {goals.map((goal, index) => {
          const isSelected = selectedGoal === goal.value;

          return (
            <button
              className={[
                'arty-onboarding-goal-card',
                'arty-animate-slide-up',
                isSelected ? 'arty-onboarding-goal-card--selected' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{ animationDelay: `${index * 60}ms` }}
              onClick={() => onToggle(goal.value)}
              key={goal.name}
              type="button"
            >
              {isSelected && (
                <span className="arty-onboarding-goal-card__check">
                  <CheckIcon color="black" weight="bold" size={14} />
                </span>
              )}
              <span className="arty-onboarding-goal-card__title">{goal.name}</span>
              <span className="arty-onboarding-goal-card__description">{goal.description}</span>
            </button>
          );
        })}
      </div>

      <div className="arty-onboarding-actions">
        <StepActionButton onClick={onBack} variant="ghost">
          <ArrowLeftIcon weight="bold" size={16} />
          Back
        </StepActionButton>
        <div className="arty-onboarding-actions__group">
          <StepActionButton onClick={onSkip} variant="ghost">
            Skip for now
          </StepActionButton>
          <StepActionButton className="arty-onboarding-button--continue" onClick={onNext}>
            Continue
            <ArrowRightIcon weight="bold" size={16} />
          </StepActionButton>
        </div>
      </div>
    </div>
  );
};
