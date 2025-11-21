import React from 'react';

interface SelectOption {
  value: string | number;
  label: string;
}

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
}

const SelectInput: React.FC<SelectInputProps> = ({ label, options, ...props }) => {
  return (
    <div>
      <label htmlFor={props.id || label} className="block text-sm font-medium text-accent/80 mb-1 text-center">{label}</label>
      <select
        id={props.id || label}
        {...props}
        className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-secondary/50 border-accent/20 focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm rounded-md text-accent disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  );
};

export default SelectInput;