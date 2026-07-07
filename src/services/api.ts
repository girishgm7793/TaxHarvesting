import { CapitalGains, Holding, initialCapitalGainsMock, initialHoldingsMock } from "../data/mockData";

const getLatency = (): number => {
  const stored = localStorage.getItem("koinx_api_speed");
  return stored ? parseInt(stored) : 800;
};

/**
 * Simulates fetching Capital Gains data from an API endpoint.
 * Includes a simulated network delay to show loading spinners and micro-animations.
 */
export const fetchCapitalGains = (): Promise<CapitalGains> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(JSON.parse(JSON.stringify(initialCapitalGainsMock)));
    }, getLatency());
  });
};

/**
 * Simulates fetching Holdings data from an API endpoint.
 * Includes a simulated network delay to show loading spinners.
 */
export const fetchHoldings = (): Promise<Holding[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(JSON.parse(JSON.stringify(initialHoldingsMock)));
    }, getLatency());
  });
};

