export interface Chain {
    name: string;
    symbol: string;
    logo: string;
  }
export const chains: Chain[] = [
    {
        name: "POLYGON",
        symbol:"POL",
        logo:'/polygon.svg'
    },
    {
        name: "ARBITRUM",
        symbol:"POL",
        logo:'/arb.svg'
    }
 ]

export const tokens: Chain[] = [
    {
        name: 'USDC',
        symbol: '/',
        logo:'/usd-coin-usdc-logo.svg'
    },
    {
        name: 'USDT',
        symbol: '/',
        logo:'/usdt.svg'
    }
]

type VaultData = {
    vault: string;
    ticker: string;
    tvl: string;
    tokens: string;
    apy: string;
    strategy: string[];
    icons: string[]; // Array of icon URLs or paths
  };

export const vaultData: VaultData[] = [
    {
      vault: "sUSDe Bull",
      ticker: "sUSDe",
      tvl: "$11.77m",
      tokens: "10,487,997 sUSDe",
      apy: "+21.34%",
      strategy: ["BULLISH ETH", "PRINCIPAL PROTECTED"],
      icons: ["/usdt.svg", "/usd-coin-usdc-logo.svg"], // Replace with actual icon paths
    },
    {
      vault: "weETH Harvest",
      ticker: "weETH",
      tvl: "$7.55m",
      tokens: "2,148 weETH",
      apy: "+3.06%",
      strategy: ["TRENDING ETH"],
      icons: ["/usd-coin-usdc-logo.svg","/usdt.svg","/usd-coin-usdc-logo.svg"], // Replace with actual icon paths
    },
    {
        vault: "sUSDe Bull",
        ticker: "sUSDe",
        tvl: "$11.77m",
        tokens: "10,487,997 sUSDe",
        apy: "+21.34%",
        strategy: ["BULLISH ETH", "PRINCIPAL PROTECTED"],
        icons: ["/usdt.svg", "/usd-coin-usdc-logo.svg"], // Replace with actual icon paths
      },
      {
        vault: "weETH Harvest",
        ticker: "weETH",
        tvl: "$7.55m",
        tokens: "2,148 weETH",
        apy: "+3.06%",
        strategy: ["TRENDING ETH"],
        icons: ["/usd-coin-usdc-logo.svg","/usdt.svg"], // Replace with actual icon paths
      },
      {
        vault: "sUSDe Bull",
        ticker: "sUSDe",
        tvl: "$11.77m",
        tokens: "10,487,997 sUSDe",
        apy: "+21.34%",
        strategy: ["BULLISH ETH", "PRINCIPAL PROTECTED"],
        icons: ["/usdt.svg", "/usd-coin-usdc-logo.svg"], // Replace with actual icon paths
      },
      {
        vault: "weETH Harvest",
        ticker: "weETH",
        tvl: "$7.55m",
        tokens: "2,148 weETH",
        apy: "+3.06%",
        strategy: ["TRENDING ETH"],
        icons: ["/usd-coin-usdc-logo.svg","/usdt.svg"], // Replace with actual icon paths
      },
      {
        vault: "sUSDe Bull",
        ticker: "sUSDe",
        tvl: "$11.77m",
        tokens: "10,487,997 sUSDe",
        apy: "+21.34%",
        strategy: ["BULLISH ETH", "PRINCIPAL PROTECTED"],
        icons: ["/usdt.svg", "/usd-coin-usdc-logo.svg"], // Replace with actual icon paths
      },
      {
        vault: "weETH Harvest",
        ticker: "weETH",
        tvl: "$7.55m",
        tokens: "2,148 weETH",
        apy: "+3.06%",
        strategy: ["TRENDING ETH"],
        icons: ["/usd-coin-usdc-logo.svg","/usdt.svg"], // Replace with actual icon paths
      },
    // Add more data items as needed
  ];
