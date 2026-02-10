'use client'

import { useRouter } from 'next/navigation';
import { useFormContext } from '../../context/FormContext';
import { BackButton } from '../../components/BackButton';

export default function ResultScreen() {
  const router = useRouter();
  const { carMaker, carModel, housingType, address, hasFireAlarm, eligibilityResult, reset } = useFormContext();

  const handleStartOver = () => {
    reset();
    router.push('/');
  };

  if (!eligibilityResult) {
    return (
      <div style={{ padding: '20px' }}>
        <p>No result available. Please complete the form.</p>
        <button onClick={handleStartOver}>Start Over</button>
      </div>
    );
  }

  const { isEligible, bureauScore, message } = eligibilityResult;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Loan Eligibility Result</h1>

      <div style={{
        marginTop: '20px', padding: '30px',
        border: isEligible ? '3px solid green' : '3px solid red',
        background: isEligible ? '#e8f5e9' : '#ffebee',
        textAlign: 'center',
      }}>
        <h2 style={{ color: isEligible ? 'green' : 'red' }}>{message}</h2>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3>Summary:</h3>
        <ul>
          <li><strong>Car:</strong> {carMaker} {carModel}</li>
          <li><strong>Housing:</strong> {housingType}</li>
          <li><strong>State:</strong> {address.state}</li>
          {address.state.toUpperCase() === 'FL' && <li><strong>Fire Alarm:</strong> {hasFireAlarm ? 'Yes' : 'No'}</li>}
          <li><strong>Credit Score:</strong> {bureauScore}</li>
        </ul>
      </div>

      <div style={{ marginTop: '20px' }}>
        <BackButton href="/wizard/address" />
        {' '}
        <button onClick={handleStartOver} style={{ padding: '10px 30px' }}>Start Over</button>
      </div>
    </div>
  );
}
