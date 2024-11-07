import { create } from 'zustand';

export type Token = 'usdc' | 'usdt';
export type Network = 'arbitrum' | 'polygon';

interface TokenStore {
//   displayName: string,
  selectedToken: Token;
  selectedNetwork: Network;
//   setDisplayName: (name: string)=> void;
  setSelectedToken: (token: Token) => void;
  setSelectedNetwork: (network: Network) => void;
}

export const useTokenStore = create<TokenStore>((set) => ({
//   displayName: '',
  selectedToken: 'usdc',  // default values
  selectedNetwork: 'polygon',
//   setDisplayName: (name) => set({displayName: name}),
  setSelectedToken: (token) => set({ selectedToken: token }),
  setSelectedNetwork: (network) => set({ selectedNetwork: network }),
}));
