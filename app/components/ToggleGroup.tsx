'use client'

interface ToggleGroupProps {
  options: string[];
  value: string | null;
  onChange: (value: string) => void;
}

export function ToggleGroup({ options, value, onChange }: ToggleGroupProps) {
  return (
    <div>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          style={{
            padding: '10px 20px',
            margin: '5px',
            border: '2px solid black',
            background: value === option ? '#007bff' : 'white',
            color: value === option ? 'white' : 'black',
            cursor: 'pointer',
          }}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
