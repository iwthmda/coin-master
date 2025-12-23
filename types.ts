
export type AppStep = 'connection' | 'loading' | 'resources' | 'console' | 'verification';

export interface ResourcePackage {
  id: string;
  spins: number;
  coins: string;
  tier: 'Common' | 'Rare' | 'Legendary';
  label: string;
}

export type Platform = 'iOS' | 'Android';

export interface UserState {
  username: string;
  platform: Platform;
  selectedPackage: ResourcePackage | null;
}
