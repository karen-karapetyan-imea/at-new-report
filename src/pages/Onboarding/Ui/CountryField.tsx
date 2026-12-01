import { CountriesType, UserDetails } from '../constants';
import { Field } from './Field';

export const CountryField = ({
  countries,
  onChange,
  details,
  error,
}: {
  onChange: (detailsPatch: Partial<UserDetails>) => void;
  countries: CountriesType;
  details: UserDetails;
  error?: string;
}) => {
  return (
    <Field label="Country" error={error} required>
      <select
        onChange={(event) => onChange({ country: event.target.value })}
        className="arty-onboarding-input arty-onboarding-select"
        value={details.country ?? ''}
      >
        <option value="">Select country</option>
        {countries.map((country) => (
          <option value={country.name} key={country.name}>
            {country.name}
          </option>
        ))}
      </select>
    </Field>
  );
};
