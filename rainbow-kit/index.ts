import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { arbitrum, base, canto, mainnet, optimism, polygon } from "viem/chains";

export const rainbowKitConfig = getDefaultConfig({
  appName: "Web3 Feeds",
  projectId: "fe195412a6c5708c67bff222635b5aa5", //TODO: add project id later once everything gets functional
  chains: [mainnet, polygon, optimism, arbitrum, base, canto],
  ssr: true,
});