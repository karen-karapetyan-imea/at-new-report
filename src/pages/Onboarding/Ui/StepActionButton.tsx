import { StepActionButtonProps } from '../constants';

export const StepActionButton = ({
  variant = 'primary',
  type = 'button',
  className = '',
  children,
  disabled,
  onClick,
}: StepActionButtonProps) => {
  return (
    <button
      className={[
        'arty-onboarding-button',
        variant === 'ghost' ? 'arty-onboarding-button--ghost' : 'arty-onboarding-button--primary',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      disabled={disabled}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
};
