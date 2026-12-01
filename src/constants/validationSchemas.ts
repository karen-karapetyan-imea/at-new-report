import * as yup from 'yup';

import { errorMessages } from './errors';

const RegistrationSchema = yup.object().shape({
  password: yup
    .string()
    .required(errorMessages.required)
    .matches(/[A-Z]/, errorMessages.passwordContent)
    .matches(/[a-z]/, errorMessages.passwordContent)
    .matches(/[0-9]/, errorMessages.passwordContent)
    .matches(/[^\w]/, errorMessages.passwordContent)
    .min(8, errorMessages.passwordLength),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], errorMessages.passwordsIdentical)
    .required(errorMessages.required),
  firstName: yup.string().max(30, errorMessages.charsMaxLength).required(errorMessages.required).trim(),
  lastName: yup.string().max(30, errorMessages.charsMaxLength).required(errorMessages.required).trim(),
  email: yup.string().email(errorMessages.email).required(errorMessages.required),
});

const InvitedRegistrationSchema = yup.object().shape({
  password: yup
    .string()
    .required(errorMessages.required)
    .matches(/[A-Z]/, errorMessages.passwordContent)
    .matches(/[a-z]/, errorMessages.passwordContent)
    .matches(/[0-9]/, errorMessages.passwordContent)
    .matches(/[^\w]/, errorMessages.passwordContent)
    .min(8, errorMessages.passwordLength),
  repeatPassword: yup
    .string()
    .oneOf([yup.ref('password')], errorMessages.passwordsIdentical)
    .required(errorMessages.required),
  firstName: yup.string().max(30, errorMessages.charsMaxLength).required(errorMessages.required).trim(),
  lastName: yup.string().max(30, errorMessages.charsMaxLength).required(errorMessages.required).trim(),
});

const LoginSchema = yup.object().shape({
  email: yup.string().email(errorMessages.email).required(errorMessages.required),
  password: yup.string().required(errorMessages.required),
});

const ForgotPasswordSchema = yup.object().shape({
  email: yup.string().email(errorMessages.email).required(errorMessages.required),
});

const ResetPasswordSchema = yup.object().shape({
  password: yup
    .string()
    .required(errorMessages.required)
    .matches(/[A-Z]/, errorMessages.passwordContent)
    .matches(/[a-z]/, errorMessages.passwordContent)
    .matches(/[0-9]/, errorMessages.passwordContent)
    .matches(/[^\w]/, errorMessages.passwordContent)
    .min(8, errorMessages.passwordLength),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], errorMessages.passwordsIdentical)
    .required(errorMessages.required),
});

const OrganizationSchema = yup.object().shape({
  organizationName: yup
    .string()
    .max(30, errorMessages.charsMaxLength)
    .required(errorMessages.required)
    .trim(),
});

const InviteUserSchema = yup.object().shape({
  email: yup.string().email(errorMessages.email).required(errorMessages.required),
  role: yup.string().trim().required(errorMessages.required).trim(),
  emailText: yup.string().trim().required(errorMessages.required),
});

const EnterprisePlanFormSchema = yup.object().shape({
  email: yup.string().email(errorMessages.email).required(errorMessages.required),
  fullName: yup.string().required(errorMessages.required).trim(),
  source: yup.string().required(errorMessages.required).trim(),
  note: yup.string().required(errorMessages.required).trim(),
});

const MailboxSettingsSchemaGenerator = (isRampUpEnabled: boolean) => {
  if (isRampUpEnabled) {
    return yup.object().shape({
      startingEmails: yup
        .number()
        .transform((value) => (Number.isNaN(value) ? null : value))
        .nullable()
        .required(errorMessages.required)
        .max(1000, 'The maximum allowed messages sent per day is 2,000.')
        .test(
          'emailsPerDay-gte-startingEmails',
          "Starting amount can't be more than or equal to the Emails sent per day.",
          function (value) {
            const { emailsPerDay } = this.parent;
            return value! < emailsPerDay;
          },
        )
        .test(
          'emailsPerDay-gte-startingEmails',
          "Starting amount can't be less than or equal to the Ramp-Up Value.",
          function (value) {
            const { rampUpValue } = this.parent;
            return value! > rampUpValue;
          },
        ),
      rampUpValue: yup
        .number()
        .transform((value) => (Number.isNaN(value) ? null : value))
        .nullable()
        .required(errorMessages.required)
        .max(200, 'The maximum allowed messages sent per day is 2,000.')
        .test(
          'emailsPerDay-gte-startingEmails',
          "Ramp-Up Value can't be more than or equal to the Starting amount.",
          function (value) {
            const { startingEmails } = this.parent;
            return value! < startingEmails;
          },
        ),
      emailsPerDay: yup
        .number()
        .transform((value) => (Number.isNaN(value) ? null : value))
        .nullable()
        .required(errorMessages.required)
        .max(2000, 'The maximum allowed messages sent per day is 2,000.')
        .when('startingEmails', ([startingEmails], schema) =>
          schema.min(
            startingEmails + 1,
            "Emails sent per day can't be less than or equal to the Ramp-up Starting amount.",
          ),
        ),
      emailDelay: yup
        .number()
        .transform((value) => (Number.isNaN(value) ? null : value))
        .nullable()
        .required(errorMessages.required)
        .max(1500, 'The maximum delay between emails is 1500.'),
    });
  }
  return yup.object().shape({
    emailsPerDay: yup
      .number()
      .transform((value) => (Number.isNaN(value) ? null : value))
      .nullable()
      .required(errorMessages.required)
      .max(2000, 'The maximum allowed messages sent per day is 2,000.'),
    emailDelay: yup
      .number()
      .transform((value) => (Number.isNaN(value) ? null : value))
      .nullable()
      .required(errorMessages.required)
      .max(1500, 'The maximum delay between emails is 1500.'),
  });
};

const AddArtWorkSchema = yup.object().shape({
  email: yup.string().email(errorMessages.email).required(errorMessages.required),
  title: yup.string().required(errorMessages.required),
});

export {
  MailboxSettingsSchemaGenerator,
  EnterprisePlanFormSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
  RegistrationSchema,
  OrganizationSchema,
  InviteUserSchema,
  LoginSchema,
  AddArtWorkSchema,
  InvitedRegistrationSchema,
};
