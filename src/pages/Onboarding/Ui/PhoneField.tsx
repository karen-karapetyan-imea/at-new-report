import { UserDetails } from '../constants';
import { Field } from './Field';

export const PhoneField = ({
  onChange,
  details,
}: {
  onChange: (detailsPatch: Partial<UserDetails>) => void;
  details: UserDetails;
}) => {
  return (
    <Field label="Phone Number">
      <input
        onChange={(event) => onChange({ phone: event.target.value })}
        className="arty-onboarding-input"
        placeholder="+1 555 123 4567"
        value={details.phone ?? ''}
        type="tel"
      />
    </Field>
  );
};
