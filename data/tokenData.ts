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
