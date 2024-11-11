import { Chain } from '@/data/tokenData';
import { create } from 'zustand';

export type Token = 'usdc' | 'usdt';
export type Network = 'arbitrum' | 'polygon';

interface TokenStore {
  dropDownStateNetwork: Chain,
  dropDownStateToken: Chain,
  selectedToken: Token;
  selectedNetwork: Network;
  setDropDownStateNetwork: (chain: Chain) => void;
  setDropDownStateToken: (chain: Chain) => void;
  setSelectedToken: (token: Token) => void;
  setSelectedNetwork: (network: Network) => void;
}

export const useTokenStore = create<TokenStore>((set) => ({
  dropDownStateNetwork: {
    name: "POLYGON",
    symbol:"POL",
    logo:'/polygon.svg'
},
dropDownStateToken:{
  name: 'USDC',
  symbol: '/',
  logo:'/usd-coin-usdc-logo.svg'
},
  selectedToken: 'usdc',  // default values
  selectedNetwork: 'polygon',
  
  setDropDownStateNetwork: (chain) => 
    set(() => ({
      dropDownStateNetwork: chain  // Set all properties at once
    })),
    setDropDownStateToken: (chain) => 
      set(() => ({
        dropDownStateToken: chain  // Set all properties at once
      })), 
  setSelectedToken: (token) => set({ selectedToken: token }),
  setSelectedNetwork: (network) => set({ selectedNetwork: network }),
}));
