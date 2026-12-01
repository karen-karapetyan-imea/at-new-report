import { STEP_LABELS } from '../constants';

export const ProgressIndicator = ({ current, total }: { current: number; total: number }) => {
  return (
    <div className="arty-onboarding-progress">
      <div className="arty-onboarding-progress__meta">
        <span className="arty-onboarding-progress__step">
          Step {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span className="arty-onboarding-progress__label">{STEP_LABELS[current - 1]}</span>
      </div>
      <div className="arty-onboarding-progress__bars">
        {Array.from({ length: total }).map((_, index) => {
          const isActive = index < current;
          const isCurrent = index === current - 1;

          return (
            <div
              className={[
                'arty-onboarding-progress__bar',
                isActive ? 'arty-onboarding-progress__bar--active' : '',
                isCurrent ? 'arty-onboarding-progress__bar--current' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              key={`progress-${index}`}
            />
          );
        })}
      </div>
    </div>
  );
};
