'use client'

import { useRef } from 'react';

interface MaskedSSNInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function MaskedSSNInput({ value, onChange }: MaskedSSNInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const getMaskedDisplay = () => {
    if (value.length === 0) return '';
    const masked = value.slice(0, 7).replace(/./g, 'x');
    const visible = value.slice(7);
    if (value.length <= 4) return masked;
    if (value.length <= 7) return masked.slice(0, 4) + '-' + masked.slice(4);
    return masked.slice(0, 4) + '-' + masked.slice(4) + '-' + visible;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      onChange(value.slice(0, -1));
    } else if (e.key.match(/^[0-9]$/) && value.length < 10) {
      e.preventDefault();
      onChange(value + e.key);
    }
  };

  return (
    <div>
      <label>SSN (10 digits):</label>
      <br />
      <input
        ref={inputRef}
        type="text"
        value={getMaskedDisplay()}
        onKeyDown={handleKeyDown}
        onChange={() => {}}
        placeholder="xxxx-xxx-XXX"
        style={{ padding: '8px', width: '200px', fontFamily: 'monospace' }}
      />
    </div>
  );
}
