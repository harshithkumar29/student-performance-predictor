import React from 'react';

interface SliderInputProps {
  label: string;
  id: string;
  name: string;
  min: number;
  max: number;
  step: number;
  value: number;
  unit?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const SliderInput: React.FC<SliderInputProps> = ({ label, id, name, min, max, step, value, unit = '', onChange }) => {
  return (
    <div>
      <label htmlFor={id} className="block text-gray-700 text-sm font-bold mb-2">
        {label}: <span className="font-semibold text-academic-blue">{value}{unit}</span>
      </label>
      <input
        type="range"
        id={id}
        name={name}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChange}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-academic-blue"
      />
    </div>
  );
};

export default SliderInput;