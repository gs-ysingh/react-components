import React, { useState, useEffect, CSSProperties } from 'react';

// Types for form configuration
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'number' | 'textarea' | 'select' | 'checkbox' | 'date';
  required?: boolean;
  placeholder?: string;
  options?: { value: string; label: string }[]; // For select fields
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
    custom?: (value: any) => string | null;
  };
  defaultValue?: any;
}

// Inline styles
const styles = {
  form: {
    width: '100%',
    maxWidth: '600px',
    margin: '0 auto',
    padding: '24px',
    borderRadius: '8px',
    backgroundColor: '#ffffff',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  } as CSSProperties,
  
  formField: {
    marginBottom: '20px',
  } as CSSProperties,
  
  formFieldError: {
    marginBottom: '20px',
  } as CSSProperties,
  
  label: {
    display: 'block',
    marginBottom: '8px',
    fontSize: '14px',
    fontWeight: 500,
    color: '#333333',
  } as CSSProperties,
  
  input: {
    width: '100%',
    padding: '10px 12px',
    fontSize: '14px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box',
  } as CSSProperties,
  
  inputFocus: {
    borderColor: '#3b82f6',
    boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)',
  } as CSSProperties,
  
  inputError: {
    borderColor: '#ef4444',
  } as CSSProperties,
  
  textarea: {
    width: '100%',
    padding: '10px 12px',
    fontSize: '14px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    minHeight: '100px',
    resize: 'vertical',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
  } as CSSProperties,
  
  select: {
    width: '100%',
    padding: '10px 12px',
    fontSize: '14px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    backgroundColor: '#ffffff',
    cursor: 'pointer',
    boxSizing: 'border-box',
  } as CSSProperties,
  
  checkboxField: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '20px',
  } as CSSProperties,
  
  checkbox: {
    width: '18px',
    height: '18px',
    marginRight: '8px',
    cursor: 'pointer',
  } as CSSProperties,
  
  checkboxLabel: {
    marginBottom: '0',
    fontSize: '14px',
    fontWeight: 400,
    color: '#333333',
    cursor: 'pointer',
  } as CSSProperties,
  
  errorMessage: {
    marginTop: '6px',
    fontSize: '13px',
    color: '#ef4444',
  } as CSSProperties,
  
  formActions: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'flex-end',
    marginTop: '24px',
  } as CSSProperties,
  
  button: {
    padding: '10px 24px',
    fontSize: '14px',
    fontWeight: 500,
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    outline: 'none',
  } as CSSProperties,
  
  buttonPrimary: {
    backgroundColor: '#3b82f6',
    color: '#ffffff',
  } as CSSProperties,
  
  buttonPrimaryHover: {
    backgroundColor: '#2563eb',
  } as CSSProperties,
  
  buttonSecondary: {
    backgroundColor: '#f3f4f6',
    color: '#374151',
  } as CSSProperties,
  
  buttonSecondaryHover: {
    backgroundColor: '#e5e7eb',
  } as CSSProperties,
  
  buttonDisabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
  } as CSSProperties,
  
  stepIndicator: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
    position: 'relative',
  } as CSSProperties,
  
  stepperStep: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    flex: 1,
    position: 'relative',
  } as CSSProperties,
  
  stepperCircle: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    border: '2px solid #d1d5db',
    backgroundColor: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: 600,
    color: '#6b7280',
    marginBottom: '8px',
    transition: 'all 0.3s',
    zIndex: 1,
  } as CSSProperties,
  
  stepperCircleActive: {
    borderColor: '#3b82f6',
    backgroundColor: '#3b82f6',
    color: '#ffffff',
  } as CSSProperties,
  
  stepperCircleCompleted: {
    borderColor: '#10b981',
    backgroundColor: '#10b981',
    color: '#ffffff',
  } as CSSProperties,
  
  stepperTitle: {
    fontSize: '12px',
    fontWeight: 500,
    color: '#6b7280',
    textAlign: 'center',
  } as CSSProperties,
  
  stepperTitleActive: {
    color: '#3b82f6',
  } as CSSProperties,
  
  stepperBar: {
    position: 'absolute',
    top: '20px',
    left: '50%',
    width: '100%',
    height: '2px',
    backgroundColor: '#d1d5db',
    zIndex: 0,
  } as CSSProperties,
  
  stepperBarCompleted: {
    backgroundColor: '#10b981',
  } as CSSProperties,
  
  formNavigation: {
    marginTop: '24px',
  } as CSSProperties,
  
  navButtons: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'space-between',
  } as CSSProperties,
  
  stepCounter: {
    textAlign: 'center',
    marginTop: '16px',
    fontSize: '13px',
    color: '#6b7280',
  } as CSSProperties,
  
  loading: {
    position: 'relative',
    pointerEvents: 'none',
    opacity: 0.6,
  } as CSSProperties,
};

export interface FormConfig {
  fields: FormField[];
  onSubmit: (data: Record<string, any>) => void | Promise<void>;
  onReset?: () => void;
  submitLabel?: string;
  resetLabel?: string;
  showReset?: boolean;
  className?: string;
  loading?: boolean;
}

export interface FormProps extends FormConfig {
  initialValues?: Record<string, any>;
}

interface FormErrors {
  [key: string]: string;
}

// Multi-step form types
export interface FormStep {
  title: string;
  description?: string;
  fields: FormField[];
}

export interface MultiStepFormConfig extends Omit<FormConfig, 'fields'> {
  steps: FormStep[];
  onStepChange?: (currentStep: number, totalSteps: number, data: Record<string, any>) => void;
  nextLabel?: string;
  previousLabel?: string;
  showStepIndicator?: boolean;
}

export type ExtendedFormProps =
  | (FormProps & { steps?: undefined })
  | (MultiStepFormConfig & { fields?: undefined });

function isMultiStepProps(props: any): props is MultiStepFormConfig {
  return Array.isArray(props.steps);
}

const Form: React.FC<FormProps | MultiStepFormConfig> = (props) => {
  const isMultiStep = isMultiStepProps(props);
  const steps = isMultiStep ? props.steps : undefined;
  const fields = isMultiStep ? steps![0].fields : props.fields;
  const totalSteps = isMultiStep ? steps!.length : 1;
  const [currentStep, setCurrentStep] = useState(0);

  // State
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Initialize form data only on mount
  useEffect(() => {
    const allFields = isMultiStep
      ? steps!.flatMap((step) => step.fields)
      : fields || [];
    const initData: Record<string, any> = {};
    allFields.forEach((field) => {
      if ('initialValues' in props && props.initialValues && props.initialValues[field.name] !== undefined) {
        initData[field.name] = props.initialValues[field.name];
      } else if (field.defaultValue !== undefined) {
        initData[field.name] = field.defaultValue;
      } else {
        initData[field.name] = field.type === 'checkbox' ? false : '';
      }
    });
    setFormData(initData);
  }, []);

  useEffect(() => {
    if (isMultiStep && props.onStepChange) {
      props.onStepChange(currentStep, totalSteps, formData);
    }
    // eslint-disable-next-line
  }, [currentStep]);

  const currentFields = isMultiStep ? steps![currentStep].fields : fields;

  // Validation function
  const validateField = (field: FormField, value: any): string | null => {
    // Required field validation
    if (field.required && (!value || (typeof value === 'string' && !value.trim()))) {
      return `${field.label} is required`;
    }

    // Skip other validations if field is empty and not required
    if (!value || (typeof value === 'string' && !value.trim())) {
      return null;
    }

    // Type-specific validations
    if (field.type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return 'Please enter a valid email address';
      }
    }

    // Custom validation rules
    if (field.validation) {
      const { minLength, maxLength, pattern, custom } = field.validation;

      if (minLength && value.length < minLength) {
        return `${field.label} must be at least ${minLength} characters long`;
      }

      if (maxLength && value.length > maxLength) {
        return `${field.label} must be no more than ${maxLength} characters long`;
      }

      if (pattern && !pattern.test(value)) {
        return `${field.label} format is invalid`;
      }

      if (custom) {
        const customError = custom(value);
        if (customError) {
          return customError;
        }
      }
    }

    return null;
  };

  // Handle input change
  const handleChange = (fieldName: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));

    // Clear error when user starts typing
    if (errors[fieldName]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[fieldName];
        return newErrors;
      });
    }
  };

  // Handle input blur
  const handleBlur = (fieldName: string) => {
    setTouched(prev => ({
      ...prev,
      [fieldName]: true
    }));

    // Validate field on blur
    const field = fields.find(f => f.name === fieldName);
    if (field) {
      const error = validateField(field, formData[fieldName]);
      if (error) {
        setErrors(prev => ({
          ...prev,
          [fieldName]: error
        }));
      }
    }
  };

  // Multi-step form specific: Validate only current step
  const validateCurrentStep = (): boolean => {
    const newErrors: FormErrors = {};
    currentFields.forEach(field => {
      const error = validateField(field, formData[field.name]);
      if (error) {
        newErrors[field.name] = error;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Multi-step form specific: Go to next step
  const handleNext = () => {
    if (!validateCurrentStep()) {
      const touchedFields: Record<string, boolean> = {};
      currentFields.forEach((field) => {
        touchedFields[field.name] = true;
      });
      setTouched(touchedFields);
      return;
    }
    setCurrentStep(prev => Math.min(prev + 1, totalSteps - 1));
  };

  // Multi-step form specific: Go to previous step
  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  // ...existing handleSubmit, but for multi-step only submit on last step
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isMultiStep && currentStep < totalSteps - 1) {
      handleNext();
      return;
    }
    if (!validateCurrentStep()) {
      const touchedFields: Record<string, boolean> = {};
      currentFields.forEach((field) => {
        touchedFields[field.name] = true;
      });
      setTouched(touchedFields);
      return;
    }
    try {
      await props.onSubmit(formData);
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  // Handle form reset
  const handleReset = () => {
    const allFields = isMultiStep
      ? steps!.flatMap((step) => step.fields)
      : fields || [];
    const resetData: Record<string, any> = {};
    allFields.forEach((field) => {
      if (field.defaultValue !== undefined) {
        resetData[field.name] = field.defaultValue;
      } else {
        resetData[field.name] = field.type === 'checkbox' ? false : '';
      }
    });
    setFormData(resetData);
    setErrors({});
    setTouched({});
    if (isMultiStep) setCurrentStep(0);
    if (props.onReset) props.onReset();
  };

  // Render individual form field
  const renderField = (field: FormField) => {
    const { name, label, type, placeholder, options, required } = field;
    const value = formData[name] ?? (field.type === 'checkbox' ? false : '');
    const hasError = touched[name] && errors[name];

    const commonProps = {
      id: name,
      name: name,
      required: required,
      onBlur: () => handleBlur(name),
      disabled: props.loading
    };

    let inputElement: React.ReactNode;

    switch (type) {
      case 'textarea':
        inputElement = (
          <textarea
            {...commonProps}
            value={value}
            placeholder={placeholder}
            onChange={(e) => handleChange(name, e.target.value)}
            style={{
              ...styles.textarea,
              ...(hasError ? styles.inputError : {}),
            }}
          />
        );
        break;

      case 'select':
        inputElement = (
          <select
            {...commonProps}
            value={value}
            onChange={(e) => handleChange(name, e.target.value)}
            style={{
              ...styles.select,
              ...(hasError ? styles.inputError : {}),
            }}
          >
            <option value="">{placeholder || `Select ${label}`}</option>
            {options?.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
        break;

      case 'checkbox':
        return (
          <div key={name} style={styles.checkboxField}>
            <input
              {...commonProps}
              type="checkbox"
              checked={Boolean(value)}
              onChange={(e) => handleChange(name, e.target.checked)}
              style={styles.checkbox}
            />
            <label htmlFor={name} style={styles.checkboxLabel}>
              {label}
              {required && <span style={{ color: '#ef4444' }}> *</span>}
            </label>
          </div>
        );

      default:
        inputElement = (
          <input
            {...commonProps}
            type={type}
            value={value}
            placeholder={placeholder}
            onChange={(e) => handleChange(name, e.target.value)}
            style={{
              ...styles.input,
              ...(hasError ? styles.inputError : {}),
            }}
          />
        );
    }

    return (
      <div 
        key={name} 
        style={hasError ? styles.formFieldError : styles.formField}
      >
        <label htmlFor={name} style={styles.label}>
          {label}
          {required && <span style={{ color: '#ef4444' }}> *</span>}
        </label>
        {inputElement}
        {hasError && <div style={styles.errorMessage}>{errors[name]}</div>}
      </div>
    );
  };

  // Step indicator for multi-step
  const renderStepIndicator = () => {
    if (!isMultiStep || !props.showStepIndicator) return null;
    return (
      <div style={styles.stepIndicator}>
        {steps!.map((step, idx) => (
          <div
            key={idx}
            style={styles.stepperStep}
          >
            <div 
              style={{
                ...styles.stepperCircle,
                ...(idx === currentStep ? styles.stepperCircleActive : {}),
                ...(idx < currentStep ? styles.stepperCircleCompleted : {}),
              }}
            >
              {idx < currentStep ? <span>✓</span> : idx + 1}
            </div>
            <div 
              style={{
                ...styles.stepperTitle,
                ...(idx === currentStep ? styles.stepperTitleActive : {}),
              }}
            >
              {step.title}
            </div>
            {idx < steps!.length - 1 && (
              <div 
                style={{
                  ...styles.stepperBar,
                  ...(idx < currentStep ? styles.stepperBarCompleted : {}),
                }}
              />
            )}
          </div>
        ))}
      </div>
    );
  };

  // Navigation for multi-step
  const renderNavigation = () => {
    if (!isMultiStep) {
      return (
        <div style={styles.formActions}>
          {props.showReset && (
            <button 
              type="button" 
              style={{
                ...styles.button,
                ...styles.buttonSecondary,
                ...(props.loading ? styles.buttonDisabled : {}),
              }}
              onClick={handleReset} 
              disabled={props.loading}
            >
              {props.resetLabel || 'Reset'}
            </button>
          )}
          <button
            type="submit"
            style={{
              ...styles.button,
              ...styles.buttonPrimary,
              ...(props.loading ? styles.buttonDisabled : {}),
            }}
            disabled={props.loading}
          >
            {props.loading ? 'Loading...' : props.submitLabel || 'Submit'}
          </button>
        </div>
      );
    }
    const isFirstStep = currentStep === 0;
    const isLastStep = currentStep === totalSteps - 1;
    return (
      <div style={styles.formNavigation}>
        <div style={styles.navButtons}>
          {!isFirstStep && (
            <button 
              type="button" 
              style={{
                ...styles.button,
                ...styles.buttonSecondary,
                ...(props.loading ? styles.buttonDisabled : {}),
              }}
              onClick={handlePrevious} 
              disabled={props.loading}
            >
              {props.previousLabel || 'Previous'}
            </button>
          )}
          {props.showReset && (
            <button 
              type="button" 
              style={{
                ...styles.button,
                ...styles.buttonSecondary,
                ...(props.loading ? styles.buttonDisabled : {}),
              }}
              onClick={handleReset} 
              disabled={props.loading}
            >
              {props.resetLabel || 'Reset'}
            </button>
          )}
          {!isLastStep ? (
            <button 
              type="button" 
              style={{
                ...styles.button,
                ...styles.buttonPrimary,
                ...(props.loading ? styles.buttonDisabled : {}),
              }}
              onClick={handleNext} 
              disabled={props.loading}
            >
              {props.nextLabel || 'Next'}
            </button>
          ) : (
            <button
              type="submit"
              style={{
                ...styles.button,
                ...styles.buttonPrimary,
                ...(props.loading ? styles.buttonDisabled : {}),
              }}
              disabled={props.loading}
            >
              {props.loading ? 'Loading...' : props.submitLabel || 'Submit'}
            </button>
          )}
        </div>
        <div style={styles.stepCounter}>
          Step {currentStep + 1} of {totalSteps}
        </div>
      </div>
    );
  };

  // Render fields for current step or all fields
  const renderFields = () => {
    if (isMultiStep) {
      return (
        <div>
          {currentFields.map(renderField)}
        </div>
      );
    }
    return <div>{fields.map(renderField)}</div>;
  };

  return (
    <form
      style={{
        ...styles.form,
        ...(props.loading ? styles.loading : {}),
      }}
      onSubmit={handleSubmit}
      noValidate
    >
      {renderStepIndicator()}
      {renderFields()}
      {renderNavigation()}
    </form>
  );
};

export default Form;
