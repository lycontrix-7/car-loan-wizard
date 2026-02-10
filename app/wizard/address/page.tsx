'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useFormContext } from '../../context/FormContext';
import { checkEligibility } from '../../actions/carActions';
import { BackButton } from '../../components/BackButton';
import { MaskedSSNInput } from '../../components/MaskedSSNInput';
import { ToggleGroup } from '../../components/ToggleGroup';

export default function AddressScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    carMaker, carModel, housingType,
    address, setAddress,
    hasFireAlarm, setHasFireAlarm,
    ssn, setSSN,
    setEligibilityResult,
  } = useFormContext();

  const isFL = address.state.toUpperCase() === 'FL';
  const isFormValid = address.street && address.city && address.state && address.zipCode && ssn.length === 10;

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = await checkEligibility({
        carMaker: carMaker!,
        carModel: carModel!,
        housingType: housingType!,
        state: address.state,
        hasFireAlarm,
        ssn,
      });
      setEligibilityResult(result);
      router.push('/wizard/result');
    } catch (error) {
      alert('Failed to check eligibility. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Your Address</h1>

      <div style={{ marginTop: '20px', maxWidth: '400px' }}>
        <div style={{ marginBottom: '15px' }}>
          <label>Street:</label>
          <br />
          <input
            type="text"
            value={address.street}
            onChange={(e) => setAddress({ street: e.target.value })}
            style={{ padding: '8px', width: '100%' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>City:</label>
          <br />
          <input
            type="text"
            value={address.city}
            onChange={(e) => setAddress({ city: e.target.value })}
            style={{ padding: '8px', width: '100%' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>State:</label>
          <br />
          <input
            type="text"
            value={address.state}
            onChange={(e) => setAddress({ state: e.target.value })}
            placeholder="e.g., FL, CA, NY"
            style={{ padding: '8px', width: '100%' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Zip Code:</label>
          <br />
          <input
            type="text"
            value={address.zipCode}
            onChange={(e) => setAddress({ zipCode: e.target.value })}
            style={{ padding: '8px', width: '100%' }}
          />
        </div>

        {isFL && (
          <div style={{ marginBottom: '15px', padding: '15px', border: '1px solid orange', background: '#fff8e1' }}>
            <label>Do you have Fire alarm?</label>
            <br />
            <ToggleGroup
              options={['Yes', 'No']}
              value={hasFireAlarm ? 'Yes' : 'No'}
              onChange={(v) => setHasFireAlarm(v === 'Yes')}
            />
          </div>
        )}

        <div style={{ marginBottom: '15px' }}>
          <MaskedSSNInput value={ssn} onChange={setSSN} />
        </div>
      </div>

      <div style={{ marginTop: '20px' }}>
        <BackButton href="/wizard/housing" />
        {' '}
        <button
          onClick={handleSubmit}
          disabled={!isFormValid || loading}
          style={{
            padding: '10px 30px',
            cursor: isFormValid && !loading ? 'pointer' : 'not-allowed',
            opacity: isFormValid && !loading ? 1 : 0.5,
          }}
        >
          {loading ? (
            <span>
              <span style={{ display: 'inline-block', width: '12px', height: '12px', border: '2px solid #ccc', borderTopColor: '#333', borderRadius: '50%', animation: 'spin 1s linear infinite', marginRight: '8px' }} />
              Checking...
            </span>
          ) : 'Next'}
        </button>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
