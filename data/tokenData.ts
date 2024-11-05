export interface Chain {
    name: string;
    symbol: string;
    logo: string;
  }
export const chains: Chain[] = [
    {
        name: "POLYGON",
        symbol:"POL",
        logo:'/MahaDAO.svg'
    },
    {
        name: "ARBITRUM",
        symbol:"POL",
        logo:'/MahaDAO.svg'
    }
 ]

export const tokens: Chain[] = [
    {
        name: 'USDC',
        symbol: '/',
        logo:'/MahaDAO.svg'
    },
    {
        name: 'USDT',
        symbol: '/',
        logo:'/MahaDAO.svg'
    }
]