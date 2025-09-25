'use client';

import React, { useMemo } from 'react';
import Select from 'react-select';
import { SelectOption } from '@/types/select';

export interface CountrySelectProps {
  value: string | null;
  onChange: (value: string | null) => void;
  placeholder?: string;
  required?: boolean;
  error?: boolean;
  disabled?: boolean;
  className?: string;
  options: SelectOption<string>[];
}

const CountrySelect: React.FC<CountrySelectProps> = ({
  value,
  onChange,
  placeholder = 'Select a country...',
  required = false,
  error = false,
  disabled = false,
  className = '',
  options
}) => {
  const selectedValue = useMemo(() => {
    if (!value) return null;
    return options.find(option => option.value === value) || null;
  }, [value, options]);

  const handleChange = (selectedOption: SelectOption<string> | null) => {
    onChange(selectedOption ? selectedOption.value : null);
  };

  const customStyles = {
    control: (provided: Record<string, unknown>, state: { isFocused: boolean }) => ({
      ...provided,
      minHeight: '48px',
      borderColor: error 
        ? '#ef4444' 
        : state.isFocused 
        ? '#3b82f6' 
        : '#d1d5db',
      boxShadow: state.isFocused 
        ? (error ? '0 0 0 1px #ef4444' : '0 0 0 1px #3b82f6')
        : 'none',
      '&:hover': {
        borderColor: error ? '#ef4444' : '#9ca3af'
      },
      backgroundColor: disabled ? '#f9fafb' : 'white',
      cursor: disabled ? 'not-allowed' : 'default'
    }),
    option: (provided: Record<string, unknown>, state: { isSelected: boolean; isFocused: boolean }) => ({
      ...provided,
      backgroundColor: state.isSelected 
        ? '#3b82f6' 
        : state.isFocused 
        ? '#eff6ff' 
        : 'white',
      color: state.isSelected ? 'white' : '#374151',
      '&:hover': {
        backgroundColor: state.isSelected ? '#3b82f6' : '#eff6ff'
      }
    }),
    placeholder: (provided: Record<string, unknown>) => ({
      ...provided,
      color: '#9ca3af'
    }),
    singleValue: (provided: Record<string, unknown>) => ({
      ...provided,
      color: '#374151'
    }),
    dropdownIndicator: (provided: Record<string, unknown>) => ({
      ...provided,
      color: '#6b7280',
      '&:hover': {
        color: '#374151'
      }
    }),
    indicatorSeparator: (provided: Record<string, unknown>) => ({
      ...provided,
      backgroundColor: '#d1d5db'
    })
  };

  return (
    <div className={className}>
      <Select<SelectOption<string>>
        value={selectedValue}
        onChange={handleChange}
        options={options}
        placeholder={placeholder}
        isDisabled={disabled}
        isClearable={false}
        isSearchable={true}
        styles={customStyles}
        menuPosition="fixed"
        menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
        classNamePrefix="country-select"
        aria-label="Country selection"
        aria-required={required}
        aria-invalid={error}
        noOptionsMessage={() => 'No countries found'}
        filterOption={(option, inputValue) => {
          const label = option.label.toLowerCase();
          const input = inputValue.toLowerCase();
          return label.includes(input);
        }}
      />
    </div>
  );
};

export default CountrySelect;