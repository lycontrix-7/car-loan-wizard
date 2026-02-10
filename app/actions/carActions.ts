'use server'

export async function getToyotaModels(): Promise<string[]> {
  // In production: fetch from https://api-toyota.com/models with X-API-Key, X-API-Version
  await new Promise(resolve => setTimeout(resolve, 500));
  return ['Landcruiser', 'Innova', 'Fortuner'];
}

export async function getKiaModels(): Promise<string[]> {
  // In production: fetch from https://api-kia.com/models with X-API-Key, X-API-Version
  await new Promise(resolve => setTimeout(resolve, 500));
  return ['Seltos', 'Carens', 'Sonet'];
}

async function getCreditScore(ssn: string): Promise<number> {
  // In production: POST to https://api-transunion.com/bureau/score with X-API-Key, X-API-Version
  await new Promise(resolve => setTimeout(resolve, 1500));
  return Math.floor(Math.random() * 350) + 500;
}

interface EligibilityInput {
  carMaker: string;
  carModel: string;
  housingType: string;
  state: string;
  hasFireAlarm: boolean;
  ssn: string;
}

interface EligibilityResult {
  isEligible: boolean;
  bureauScore: number;
  message: string;
}

export async function checkEligibility(input: EligibilityInput): Promise<EligibilityResult> {
  const bureauScore = await getCreditScore(input.ssn);

  const eligibleCar =
    (input.carMaker === 'Toyota' && ['Landcruiser', 'Fortuner'].includes(input.carModel)) ||
    (input.carMaker === 'Kia' && ['Seltos', 'Carens'].includes(input.carModel));

  const eligibleHousing = input.housingType === 'Own' || input.housingType === 'Mortgage';
  const isFL = input.state.toUpperCase() === 'FL';
  const eligibleFireAlarm = !isFL || input.hasFireAlarm;
  const eligibleScore = bureauScore > 650;

  const isEligible = eligibleCar && eligibleHousing && eligibleFireAlarm && eligibleScore;

  return {
    isEligible,
    bureauScore,
    message: isEligible
      ? 'You are eligible for pre-own car loan'
      : 'Your application is not eligible for loan',
  };
}
