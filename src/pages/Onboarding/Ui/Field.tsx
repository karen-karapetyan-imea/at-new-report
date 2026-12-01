import { FieldProps } from '../constants';

export const Field = ({ children, required, error, label }: FieldProps) => {
  return (
    <div className="arty-onboarding-field">
      <div className="arty-onboarding-field__header">
        <label className="arty-onboarding-field__label">{label}</label>
        {!required && <span className="arty-onboarding-field__optional">Optional</span>}
      </div>
      {children}
      {error && <p className="arty-onboarding-field__error">{error}</p>}
    </div>
  );
};
