import type { Meta, StoryObj } from '@storybook/react';
import Form from './Form';

const meta: Meta<typeof Form> = {
  title: 'Components/Form',
  component: Form,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof Form>;

// Simple form examples
export const SimpleForm: Story = {
  args: {
    fields: [
      {
        name: 'name',
        label: 'Name',
        type: 'text',
        required: true,
        placeholder: 'Enter your name',
      },
      {
        name: 'email',
        label: 'Email',
        type: 'email',
        required: true,
        placeholder: 'Enter your email',
      },
      {
        name: 'password',
        label: 'Password',
        type: 'password',
        required: true,
        placeholder: 'Enter your password',
      },
    ],
    onSubmit: (data) => {
      alert('Form submitted!\n' + JSON.stringify(data, null, 2));
    },
    submitLabel: 'Submit',
  },
};

export const AllInputTypes: Story = {
  args: {
    fields: [
      {
        name: 'name',
        label: 'Name',
        type: 'text',
        required: true,
        placeholder: 'Enter your name',
      },
      {
        name: 'email',
        label: 'Email',
        type: 'email',
        required: true,
        placeholder: 'Enter your email',
      },
      {
        name: 'password',
        label: 'Password',
        type: 'password',
        required: true,
        placeholder: 'Enter your password',
      },
      {
        name: 'age',
        label: 'Age',
        type: 'number',
        required: true,
        placeholder: 'Enter your age',
      },
      {
        name: 'bio',
        label: 'Bio',
        type: 'textarea',
        required: false,
        placeholder: 'Tell us about yourself',
      },
      {
        name: 'country',
        label: 'Country',
        type: 'select',
        required: true,
        options: [
          { value: '', label: 'Select country' },
          { value: 'us', label: 'United States' },
          { value: 'ca', label: 'Canada' },
          { value: 'uk', label: 'United Kingdom' },
          { value: 'in', label: 'India' },
        ],
      },
      {
        name: 'subscribe',
        label: 'Subscribe to newsletter',
        type: 'checkbox',
        defaultValue: false,
      },
      {
        name: 'dob',
        label: 'Date of Birth',
        type: 'date',
        required: true,
      },
    ],
    onSubmit: (data) => {
      alert('Form submitted!\n' + JSON.stringify(data, null, 2));
    },
    submitLabel: 'Send',
    showReset: true,
  },
};

export const LoginForm: Story = {
  args: {
    fields: [
      {
        name: 'username',
        label: 'Username',
        type: 'text',
        required: true,
        placeholder: 'Enter username',
      },
      {
        name: 'password',
        label: 'Password',
        type: 'password',
        required: true,
        placeholder: 'Enter password',
      },
      {
        name: 'remember',
        label: 'Remember me',
        type: 'checkbox',
        defaultValue: false,
      },
    ],
    onSubmit: (data) => {
      alert('Login submitted!\n' + JSON.stringify(data, null, 2));
    },
    submitLabel: 'Login',
  },
};

export const ContactForm: Story = {
  args: {
    fields: [
      {
        name: 'fullName',
        label: 'Full Name',
        type: 'text',
        required: true,
        placeholder: 'John Doe',
      },
      {
        name: 'email',
        label: 'Email Address',
        type: 'email',
        required: true,
        placeholder: 'john@example.com',
      },
      {
        name: 'subject',
        label: 'Subject',
        type: 'text',
        required: true,
        placeholder: 'How can we help?',
      },
      {
        name: 'message',
        label: 'Message',
        type: 'textarea',
        required: true,
        placeholder: 'Your message here...',
      },
    ],
    onSubmit: (data) => {
      alert('Contact form submitted!\n' + JSON.stringify(data, null, 2));
    },
    submitLabel: 'Send Message',
    showReset: true,
  },
};

export const FormWithValidation: Story = {
  args: {
    fields: [
      {
        name: 'username',
        label: 'Username',
        type: 'text',
        required: true,
        placeholder: 'Enter username',
        validation: {
          minLength: 3,
          maxLength: 20,
          pattern: /^[a-zA-Z0-9_]+$/,
        },
      },
      {
        name: 'email',
        label: 'Email',
        type: 'email',
        required: true,
        placeholder: 'Enter your email',
      },
      {
        name: 'password',
        label: 'Password',
        type: 'password',
        required: true,
        placeholder: 'Enter password',
        validation: {
          minLength: 8,
          custom: (value) => {
            if (!/[A-Z]/.test(value)) {
              return 'Password must contain at least one uppercase letter';
            }
            if (!/[0-9]/.test(value)) {
              return 'Password must contain at least one number';
            }
            return null;
          },
        },
      },
    ],
    onSubmit: (data) => {
      alert('Validated form submitted!\n' + JSON.stringify(data, null, 2));
    },
    submitLabel: 'Register',
  },
};

// Multi-step form examples
export const MultiStepForm: Story = {
  args: {
    steps: [
      {
        title: 'Personal Info',
        description: 'Enter your personal details',
        fields: [
          { name: 'firstName', label: 'First Name', type: 'text', required: true },
          { name: 'lastName', label: 'Last Name', type: 'text', required: true },
          { name: 'email', label: 'Email', type: 'email', required: true },
        ],
      },
      {
        title: 'Account Details',
        description: 'Set up your account',
        fields: [
          { name: 'username', label: 'Username', type: 'text', required: true },
          { name: 'password', label: 'Password', type: 'password', required: true },
        ],
      },
      {
        title: 'Preferences',
        description: 'Choose your preferences',
        fields: [
          { name: 'newsletter', label: 'Subscribe to newsletter', type: 'checkbox', defaultValue: true },
          {
            name: 'theme',
            label: 'Theme',
            type: 'select',
            required: true,
            options: [
              { value: 'light', label: 'Light' },
              { value: 'dark', label: 'Dark' },
            ],
          },
        ],
      },
    ],
    onSubmit: (data: Record<string, any>) => {
      alert('Multi-step form submitted!\n' + JSON.stringify(data, null, 2));
    },
    submitLabel: 'Finish',
    nextLabel: 'Next',
    previousLabel: 'Back',
    showStepIndicator: true,
  } as any,
};

export const RegistrationWizard: Story = {
  args: {
    steps: [
      {
        title: 'Basic Info',
        description: 'Let\'s start with the basics',
        fields: [
          { name: 'fullName', label: 'Full Name', type: 'text', required: true },
          { name: 'email', label: 'Email', type: 'email', required: true },
          { name: 'phone', label: 'Phone Number', type: 'text', required: true },
        ],
      },
      {
        title: 'Address',
        description: 'Where do you live?',
        fields: [
          { name: 'street', label: 'Street Address', type: 'text', required: true },
          { name: 'city', label: 'City', type: 'text', required: true },
          { name: 'zipCode', label: 'ZIP Code', type: 'text', required: true },
          {
            name: 'country',
            label: 'Country',
            type: 'select',
            required: true,
            options: [
              { value: 'us', label: 'United States' },
              { value: 'ca', label: 'Canada' },
              { value: 'uk', label: 'United Kingdom' },
            ],
          },
        ],
      },
      {
        title: 'Security',
        description: 'Secure your account',
        fields: [
          { name: 'password', label: 'Password', type: 'password', required: true },
          { name: 'confirmPassword', label: 'Confirm Password', type: 'password', required: true },
        ],
      },
      {
        title: 'Confirm',
        description: 'Review and submit',
        fields: [
          { name: 'terms', label: 'I agree to the terms and conditions', type: 'checkbox', required: true },
        ],
      },
    ],
    onSubmit: (data: Record<string, any>) => {
      alert('Registration completed!\n' + JSON.stringify(data, null, 2));
    },
    submitLabel: 'Complete Registration',
    nextLabel: 'Continue',
    previousLabel: 'Go Back',
    showStepIndicator: true,
    showReset: true,
  } as any,
};
