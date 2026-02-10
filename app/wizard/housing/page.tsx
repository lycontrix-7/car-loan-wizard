'use client'

import { useRouter } from 'next/navigation';
import { useFormContext } from '../../context/FormContext';
import { BackButton } from '../../components/BackButton';

export default function HousingScreen() {
  const router = useRouter();
  const { carMaker, housingType, setHousingType } = useFormContext();

  const handleNext = () => {
    if (housingType) router.push('/wizard/address');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>What type of house do you live in?</h1>
      <div style={{ marginTop: '20px' }}>
        <select
          value={housingType || ''}
          onChange={(e) => setHousingType(e.target.value as 'Own' | 'Mortgage' | 'Rented')}
          style={{ padding: '10px', fontSize: '16px' }}
        >
          <option value="">-- Select --</option>
          <option value="Own">Own</option>
          <option value="Mortgage">Mortgage</option>
          <option value="Rented">Rented</option>
        </select>
      </div>
      <div style={{ marginTop: '20px' }}>
        <BackButton href={`/wizard/models?maker=${carMaker}`} />
        {' '}
        <button
          onClick={handleNext}
          disabled={!housingType}
          style={{
            padding: '10px 30px',
            cursor: housingType ? 'pointer' : 'not-allowed',
            opacity: housingType ? 1 : 0.5,
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
