export interface CapitalGains {
  stcg: {
    profits: number;
    losses: number;
  };
  ltcg: {
    profits: number;
    losses: number;
  };
}

export interface Holding {
  id: string;
  coin: string;
  coinName: string;
  logo: string;
  totalHoldings: number;
  averageBuyPrice: number;
  currentPrice: number;
  stcg: {
    gain: number;
    balance: number;
  };
  ltcg: {
    gain: number;
    balance: number;
  };
}

// Initial capital gains mock response matching the prompt example baseline
export const initialCapitalGainsMock: CapitalGains = {
  stcg: {
    profits: 1200,
    losses: 500, // Net STCG = 700
  },
  ltcg: {
    profits: 0,
    losses: 0, // Net LTCG = 0
  },           // Realised Capital Gains = 700
};

// Holdings list mock response containing diverse assets with gains and losses
export const initialHoldingsMock: Holding[] = [
  {
    id: "h1",
    coin: "ETH",
    coinName: "Ethereum",
    logo: "https://assets.coingecko.com/coins/images/279/small/ethereum.png",
    totalHoldings: 2.5,
    averageBuyPrice: 180000,
    currentPrice: 195000,
    stcg: {
      gain: 500,
      balance: 10,
    },
    ltcg: {
      gain: -1000,
      balance: 20,
    },
  },
  {
    id: "h2",
    coin: "BTC",
    coinName: "Bitcoin",
    logo: "https://assets.coingecko.com/coins/images/1/small/bitcoin.png",
    totalHoldings: 0.45,
    averageBuyPrice: 5200000,
    currentPrice: 5100000,
    stcg: {
      gain: -4500,
      balance: 5,
    },
    ltcg: {
      gain: -12500,
      balance: 12,
    },
  },
  {
    id: "h3",
    coin: "SOL",
    coinName: "Solana",
    logo: "https://assets.coingecko.com/coins/images/4128/small/solana.png",
    totalHoldings: 45,
    averageBuyPrice: 8500,
    currentPrice: 11000,
    stcg: {
      gain: 15000,
      balance: 30,
    },
    ltcg: {
      gain: 8000,
      balance: 15,
    },
  },
  {
    id: "h4",
    coin: "MATIC",
    coinName: "Polygon",
    logo: "https://assets.coingecko.com/coins/images/4713/small/polygon.png",
    totalHoldings: 1200,
    averageBuyPrice: 85,
    currentPrice: 52,
    stcg: {
      gain: -6400,
      balance: 800,
    },
    ltcg: {
      gain: -32000,
      balance: 400,
    },
  },
  {
    id: "h5",
    coin: "ADA",
    coinName: "Cardano",
    logo: "https://assets.coingecko.com/coins/images/975/small/cardano.png",
    totalHoldings: 3500,
    averageBuyPrice: 42,
    currentPrice: 38,
    stcg: {
      gain: -2200,
      balance: 1500,
    },
    ltcg: {
      gain: -11800,
      balance: 2000,
    },
  },
  {
    id: "h6",
    coin: "DOT",
    coinName: "Polkadot",
    logo: "https://assets.coingecko.com/coins/images/12171/small/polkadot.png",
    totalHoldings: 250,
    averageBuyPrice: 550,
    currentPrice: 620,
    stcg: {
      gain: 8500,
      balance: 100,
    },
    ltcg: {
      gain: 9000,
      balance: 150,
    },
  },
  {
    id: "h7",
    coin: "LINK",
    coinName: "Chainlink",
    logo: "https://assets.coingecko.com/coins/images/877/small/chainlink.png",
    totalHoldings: 180,
    averageBuyPrice: 1200,
    currentPrice: 1450,
    stcg: {
      gain: 24000,
      balance: 80,
    },
    ltcg: {
      gain: 21000,
      balance: 100,
    },
  },
];
