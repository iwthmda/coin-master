
import { ResourcePackage } from './types';

export const RESOURCE_PACKAGES: ResourcePackage[] = [
  {
    id: 'starter',
    spins: 500,
    coins: '1,000,000',
    tier: 'Common',
    label: 'RECRUIT BUNDLE'
  },
  {
    id: 'pro',
    spins: 2500,
    coins: '10,000,000',
    tier: 'Rare',
    label: 'WARRIOR CACHE'
  },
  {
    id: 'commander',
    spins: 6500,
    coins: '45,000,000',
    tier: 'Rare',
    label: 'COMMANDER CRATE'
  },
  {
    id: 'mega',
    spins: 15000,
    coins: '150,000,000',
    tier: 'Legendary',
    label: 'EMPEROR VAULT'
  },
  {
    id: 'zenith',
    spins: 50000,
    coins: '1,000,000,000',
    tier: 'Legendary',
    label: 'ZENITH ARCHIVE'
  }
];

export const CONSOLE_LOGS = [
  "INITIALIZING LOOTCREST INJECTION PROTOCOL...",
  "SEARCHING FOR COINMASTER API ENDPOINTS...",
  "USER_ID IDENTIFIED: [VALIDATING DATA PACKETS]",
  "BYPASSING SSL CERTIFICATE HANDSHAKE...",
  "ESTABLISHING SECURE TUNNEL VIA PROXY_GATEWAY_X7",
  "ACCESSING DATABASE TABLE: 'rewards_v4'...",
  "INJECTING RESOURCE PACKET: [SYSTEM OVERRIDE]",
  "ENCRYPTING PAYLOAD WITH AES-256 BIT...",
  "BYPASSING ANTI-CHEAT HEURISTIC FILTERS...",
  "SYNCHRONIZING SERVER-SIDE REWARD TIMERS...",
  "TRANSACTION_LOG: STATUS = 'PENDING_VERIFICATION'",
  "WARNING: MANUAL TRIGGER REQUIRED TO COMPLETE SYNC."
];

// Sound Assets
export const SOUNDS = {
  CLICK: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  SUCCESS: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  ALERT: 'https://assets.mixkit.co/active_storage/sfx/2574/2574-preview.mp3',
  TICK: 'https://assets.mixkit.co/active_storage/sfx/2577/2577-preview.mp3'
};
