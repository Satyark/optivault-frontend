import { create } from 'zustand';

type Token = 'usdc' | 'usdt';
type Network = 'arbitrum' | 'polygon';

interface TokenStore {
  selectedToken: Token;
  selectedNetwork: Network;
  setSelectedToken: (token: Token) => void;
  setSelectedNetwork: (network: Network) => void;
}

export const useTokenStore = create<TokenStore>((set) => ({
  selectedToken: 'usdc',  // default values
  selectedNetwork: 'polygon',
  setSelectedToken: (token) => set({ selectedToken: token }),
  setSelectedNetwork: (network) => set({ selectedNetwork: network }),
}));
