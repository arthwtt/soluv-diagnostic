import React, { forwardRef } from 'react';
import { Input } from './Input';

interface PhoneInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  onValueChange?: (val: string) => void;
}

const applyPhoneMask = (value: string) => {
  if (!value) return '';
  value = value.replace(/\D/g, ''); // Remove tudo que não é dígito
  value = value.substring(0, 11); // Limita a 11 dígitos

  if (value.length > 2) {
    value = `(${value.substring(0, 2)}) ` + value.substring(2);
  }
  if (value.length > 10) { // Formato celular: (xx) xxxxx-xxxx
    value = `${value.substring(0, 10)}-${value.substring(10)}`;
  } else if (value.length > 9) { // Formato fixo: (xx) xxxx-xxxx
    value = `${value.substring(0, 9)}-${value.substring(9)}`;
  }
  return value;
};

export const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(
  ({ value, onChange, onValueChange, ...props }, ref) => {
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const maskedValue = applyPhoneMask(e.target.value);
      
      // Update the event target value so react-hook-form gets the masked value
      e.target.value = maskedValue;
      
      if (onChange) {
        onChange(e);
      }
      if (onValueChange) {
        onValueChange(maskedValue);
      }
    };

    return (
      <Input
        ref={ref}
        value={value}
        onChange={handleChange}
        placeholder="(11) 99999-9999"
        type="tel"
        maxLength={15}
        {...props}
      />
    );
  }
);

PhoneInput.displayName = 'PhoneInput';
