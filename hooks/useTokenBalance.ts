import { useContractRead, useAccount, useReadContract } from 'wagmi';
import { mainnet, arbitrum, polygon } from 'wagmi/chains';
import { erc20Abi,formatUnits } from 'viem';

type ChainName = 'ethereum' | 'arbitrum' | 'polygon';
type TokenName = 'usdc' | 'usdt';

interface ChainInfo {
  chain: any;
  usdcAddress: `0x${string}`;
  usdtAddress: `0x${string}`;
}

// Define USDC and USDT contract addresses on each chain
const chainConfig: Record<ChainName, ChainInfo> = {
  ethereum: {
    chain: mainnet,
    usdcAddress: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    usdtAddress: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
  },
  arbitrum: {
    chain: arbitrum,
    usdcAddress: '0xff970a61a04b1ca14834a43f5de4533ebddb5cc8',
    usdtAddress: '0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9',
  },
  polygon: {
    chain: polygon,
    usdcAddress: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
    usdtAddress: '0x3813e82e6f7098b9583FC0F33a962D02018B6803',
  },
};

export function useTokenBalance(chainName: ChainName, token: TokenName) {
  const { address, chain } = useAccount();

  // Get the selected token's contract address based on the chain
  const chainInfo = chainConfig[chainName];
  const tokenAddress = token === 'usdc' ? chainInfo.usdcAddress : chainInfo.usdtAddress;

  // Fetch the token balance
  const { data, isError, isLoading } = useReadContract({
    address: tokenAddress,
    abi: erc20Abi,
    functionName: 'balanceOf',
    args: [address as `0x${string}`], // Ensure `address` is correctly typed
    chainId: chainInfo.chain.id,
    // enabled: Boolean(address && chain?.id === chainInfo.chain.id), // Only run if address is connected and chain matches
  });

  // Format the balance to the token's 6 decimal places (both USDC and USDT typically have 6 decimals)
  const balance = data ? formatUnits(data, 6) : '0.00';

  return { balance, isError, isLoading };
}
