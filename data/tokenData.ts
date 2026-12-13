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

  type MarketData = {
    logo: string;
    coin_name: 'BITCOIN' | 'ETHERUM' | 'SOLANA' | 'HYPE';
    tooltip_content: string;
    open_date: '1D' | '2D' | '3D' | '1W';
    total_pool_size: string;
    asset_price: string;
    price_change: string;
    price_change_percentage: string;
    expiry: string;
    sold: number;
  };

  export const marketData: MarketData[] = [
    {
      logo: '/bit.svg',
      coin_name: 'BITCOIN',
      tooltip_content: 'Bitcoin trading volume has surged by 15% today.',
      open_date: '1D',
      total_pool_size: '$76,492',
      asset_price: '$1,204',
      price_change: '+$1,200',
      price_change_percentage: '+2.91%',
      expiry: '2025-04-13',
      sold: 350,
    },
    {
      logo: '/eth.svg',
      coin_name: 'ETHERUM',
      tooltip_content: 'Ethereum is showing bullish signs with increased demand.',
      open_date: '2D',
      total_pool_size: '$62,390',
      asset_price: '$784',
      price_change: '-$50',
      price_change_percentage: '-1.52%',
      expiry: '2025-04-13',
      sold: 220,
    },
    {
      logo: '/sol.svg',
      coin_name: 'SOLANA',
      tooltip_content: 'Solana is experiencing high network activity.',
      open_date: '3D',
      total_pool_size: '$81,576',
      asset_price: '$366',
      price_change: '+$5.75',
      price_change_percentage: '+3.3%',
      expiry: '2025-04-15',
      sold: 150,
    },
    {
      logo: '/hype.svg',
      coin_name: 'HYPE',
      tooltip_content: 'Hype token is gaining traction among investors.',
      open_date: '1W',
      total_pool_size: '$24,880',
      asset_price: '$78',
      price_change: '-$1.20',
      price_change_percentage: '-4.57%',
      expiry: '2025-04-20',
      sold: 80,
    },
    {
      logo: '/bit.svg',
      coin_name: 'BITCOIN',
      tooltip_content: 'Bitcoin whales are accumulating more assets.',
      open_date: '2D',
      total_pool_size: '$94,367',
      asset_price: '$1,488',
      price_change: '+$500',
      price_change_percentage: '+1.12%',
      expiry: '2025-04-18',
      sold: 420,
    },
    {
      logo: '/eth.svg',
      coin_name: 'ETHERUM',
      tooltip_content: 'Ethereum network fees have dropped by 10%.',
      open_date: '3D',
      total_pool_size: '$67,240',
      asset_price: '$1,394',
      price_change: '-$30',
      price_change_percentage: '-0.96%',
      expiry: '2025-04-22',
      sold: 180,
    },
    {
      logo: '/sol.svg',
      coin_name: 'SOLANA',
      tooltip_content: 'Solana’s ecosystem is expanding with new projects.',
      open_date: '1D',
      total_pool_size: '$72,556',
      asset_price: '$610',
      price_change: '+$8',
      price_change_percentage: '+4.21%',
      expiry: '2025-04-14',
      sold: 200,
    },
    {
      logo: '/hype.svg',
      coin_name: 'HYPE',
      tooltip_content: 'Hype token sees a surge in NFT adoption.',
      open_date: '2D',
      total_pool_size: '$48,732',
      asset_price: '$204',
      price_change: '+$2.40',
      price_change_percentage: '+8.69%',
      expiry: '2025-04-28',
      sold: 120,
    },
    {
      logo: '/bit.svg',
      coin_name: 'BITCOIN',
      tooltip_content: 'Bitcoin ETFs are driving more institutional investment.',
      open_date: '3D',
      total_pool_size: '$89,412',
      asset_price: '$1,102',
      price_change: '+$700',
      price_change_percentage: '+1.52%',
      expiry: '2025-05-01',
      sold: 500,
    },
    {
      logo: '/eth.svg',
      coin_name: 'ETHERUM',
      tooltip_content: 'Ethereum staking deposits hit a new high.',
      open_date: '1W',
      total_pool_size: '$58,933',
      asset_price: '$1,320',
      price_change: '+$60',
      price_change_percentage: '+1.79%',
      expiry: '2025-05-05',
      sold: 300,
    },
    {
      logo: '/sol.svg',
      coin_name: 'SOLANA',
      tooltip_content: 'Solana’s DeFi activity increases by 20%.',
      open_date: '1D',
      total_pool_size: '$96,108',
      asset_price: '$248',
      price_change: '-$4',
      price_change_percentage: '-2.11%',
      expiry: '2025-05-08',
      sold: 175,
    },
    {
      logo: '/hype.svg',
      coin_name: 'HYPE',
      tooltip_content: 'Hype token gains traction in social trading.',
      open_date: '3D',
      total_pool_size: '$53,247',
      asset_price: '$116',
      price_change: '-$0.80',
      price_change_percentage: '-2.78%',
      expiry: '2025-05-12',
      sold: 100,
    },
    {
      logo: '/bit.svg',
      coin_name: 'BITCOIN',
      tooltip_content: 'Bitcoin trading volume has surged by 15% today.',
      open_date: '1D',
      total_pool_size: '$73,281',
      asset_price: '$1,109',
      price_change: '+$1,200',
      price_change_percentage: '+2.91%',
      expiry: '2025-04-10',
      sold: 350,
    },
    {
      logo: '/eth.svg',
      coin_name: 'ETHERUM',
      tooltip_content: 'Ethereum is showing bullish signs with increased demand.',
      open_date: '2D',
      total_pool_size: '$80,992',
      asset_price: '$888',
      price_change: '-$50',
      price_change_percentage: '-1.52%',
      expiry: '2025-04-12',
      sold: 220,
    },
    {
      logo: '/sol.svg',
      coin_name: 'SOLANA',
      tooltip_content: 'Solana is experiencing high network activity.',
      open_date: '3D',
      total_pool_size: '$92,477',
      asset_price: '$526',
      price_change: '+$5.75',
      price_change_percentage: '+3.3%',
      expiry: '2025-04-15',
      sold: 150,
    },
    {
      logo: '/hype.svg',
      coin_name: 'HYPE',
      tooltip_content: 'Hype token is gaining traction among investors.',
      open_date: '1W',
      total_pool_size: '$39,115',
      asset_price: '$96',
      price_change: '-$1.20',
      price_change_percentage: '-4.57%',
      expiry: '2025-04-20',
      sold: 80,
    },
    {
      logo: '/bit.svg',
      coin_name: 'BITCOIN',
      tooltip_content: 'Bitcoin whales are accumulating more assets.',
      open_date: '2D',
      total_pool_size: '$97,304',
      asset_price: '$1,438',
      price_change: '+$500',
      price_change_percentage: '+1.12%',
      expiry: '2025-04-18',
      sold: 420,
    },
    {
      logo: '/eth.svg',
      coin_name: 'ETHERUM',
      tooltip_content: 'Ethereum network fees have dropped by 10%.',
      open_date: '3D',
      total_pool_size: '$61,287',
      asset_price: '$1,116',
      price_change: '-$30',
      price_change_percentage: '-0.96%',
      expiry: '2025-04-22',
      sold: 180,
    }
  ];
  