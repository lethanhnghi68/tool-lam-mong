import React from 'react';

interface RadioOption {
  value: string;
  label: string;
}

interface RadioGroupProps {
  options: RadioOption[];
  selectedValue: string;
  onChange: (value: string) => void;
}

const RadioGroup: React.FC<RadioGroupProps> = ({ options, selectedValue, onChange }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(option => (
        <label
          key={option.value}
          className={`cursor-pointer px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
            selectedValue === option.value
              ? 'bg-primary text-secondary font-semibold shadow-md shadow-primary/20'
              : 'bg-secondary/50 text-accent/80 hover:bg-secondary/90'
          }`}
        >
          <input
            type="radio"
            name="radio-group"
            value={option.value}
            checked={selectedValue === option.value}
            onChange={() => onChange(option.value)}
            className="sr-only" 
          />
          {option.label}
        </label>
      ))}
    </div>
  );
};

export default RadioGroup;