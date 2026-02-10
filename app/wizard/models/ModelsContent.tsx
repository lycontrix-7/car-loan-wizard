'use client'

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useFormContext } from '../../context/FormContext';
import { fetchModels, CarMaker } from '../../utils/fetchModels';
import { ToggleGroup } from '../../components/ToggleGroup';
import { BackButton } from '../../components/BackButton';

export function ModelsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const maker = searchParams.get('maker') as CarMaker;

  const { setCarMaker, setCarModel, carModel } = useFormContext();
  const [models, setModels] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setCarMaker(maker);
    const loadModels = async () => {
      setLoading(true);
      const data = await fetchModels(maker);
      setModels(data);
      setLoading(false);
    };
    loadModels();
  }, [maker, setCarMaker]);

  const handleNext = () => {
    if (carModel) router.push('/wizard/housing');
  };

  if (loading) {
    return (
      <div style={{ padding: '20px' }}>
        <h1>Select {maker} Model</h1>
        <p>Loading models...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Select {maker} Model</h1>
      <div style={{ marginTop: '20px' }}>
        <ToggleGroup options={models} value={carModel} onChange={setCarModel} />
      </div>
      <div style={{ marginTop: '20px' }}>
        <BackButton href="/" />
        {' '}
        <button
          onClick={handleNext}
          disabled={!carModel}
          style={{
            padding: '10px 30px',
            cursor: carModel ? 'pointer' : 'not-allowed',
            opacity: carModel ? 1 : 0.5,
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
