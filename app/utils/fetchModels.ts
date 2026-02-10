import { getToyotaModels, getKiaModels } from '../actions/carActions';

export type CarMaker = 'Toyota' | 'Kia';

export async function fetchModels(maker: CarMaker): Promise<string[]> {
  return maker === 'Toyota' ? getToyotaModels() : getKiaModels();
}
