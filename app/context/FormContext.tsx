'use client'

import { createContext, useContext, useState, ReactNode } from 'react';

type CarMaker = 'Toyota' | 'Kia' | null;
type HousingType = 'Own' | 'Mortgage' | 'Rented' | null;

interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
}

interface EligibilityResult {
  isEligible: boolean;
  bureauScore: number;
  message: string;
}

const defaultAddress: Address = { street: '', city: '', state: '', zipCode: '' };

interface FormContextType {
  carMaker: CarMaker;
  carModel: string | null;
  housingType: HousingType;
  address: Address;
  hasFireAlarm: boolean;
  ssn: string;
  eligibilityResult: EligibilityResult | null;
  setCarMaker: (maker: CarMaker) => void;
  setCarModel: (model: string | null) => void;
  setHousingType: (type: HousingType) => void;
  setAddress: (address: Partial<Address>) => void;
  setHasFireAlarm: (value: boolean) => void;
  setSSN: (ssn: string) => void;
  setEligibilityResult: (result: EligibilityResult) => void;
  reset: () => void;
}

const FormContext = createContext<FormContextType | null>(null);

export function FormProvider({ children }: { children: ReactNode }) {
  const [carMaker, setCarMaker] = useState<CarMaker>(null);
  const [carModel, setCarModel] = useState<string | null>(null);
  const [housingType, setHousingType] = useState<HousingType>(null);
  const [address, setAddressState] = useState<Address>(defaultAddress);
  const [hasFireAlarm, setHasFireAlarm] = useState(true);
  const [ssn, setSSN] = useState('');
  const [eligibilityResult, setEligibilityResult] = useState<EligibilityResult | null>(null);

  const setAddress = (partial: Partial<Address>) => {
    setAddressState(prev => ({ ...prev, ...partial }));
  };

  const reset = () => {
    setCarMaker(null);
    setCarModel(null);
    setHousingType(null);
    setAddressState(defaultAddress);
    setHasFireAlarm(true);
    setSSN('');
    setEligibilityResult(null);
  };

  return (
    <FormContext.Provider
      value={{
        carMaker, carModel, housingType, address, hasFireAlarm, ssn, eligibilityResult,
        setCarMaker, setCarModel, setHousingType, setAddress, setHasFireAlarm, setSSN, setEligibilityResult,
        reset,
      }}
    >
      {children}
    </FormContext.Provider>
  );
}

export function useFormContext() {
  const context = useContext(FormContext);
  if (!context) throw new Error('useFormContext must be used within FormProvider');
  return context;
}
