import { cookieStorage, createStorage, http } from "@wagmi/core";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
import { defineChain, type AppKitNetwork, polygonAmoy } from "@reown/appkit/networks";

export const projectId = process.env.NEXT_PUBLIC_PROJECT_ID || "";

if (!projectId) {
  throw new Error("NEXT_PUBLIC_PROJECT_ID is not defined");
}

const amoyRpc =
  process.env.NEXT_PUBLIC_POLYGON_RPC_URL || "https://polygon-amoy-bor-rpc.publicnode.com";

const dorsenRpc =
  process.env.NEXT_PUBLIC_DORSEN_RPC_URL || "https://mainnet-rpc.dorsenscan.io/";

/** Polygon Amoy testnet */
export const polygonAmoyChain: AppKitNetwork = {
  ...polygonAmoy,
  rpcUrls: {
    default: {
      http: [amoyRpc],
    },
  },
};

export const dorsenMainnet = defineChain({
  id: 99110,
  name: "Dorsen",
  chainNamespace: "eip155",
  caipNetworkId: "eip155:99110",
  nativeCurrency: {
    name: "Dorsen",
    symbol: "DC",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: [dorsenRpc],
    },
  },
  blockExplorers: {
    default: {
      name: "DorsenScan Mainnet",
      url: "https://dorsenscan.io/",
    },
  },
});

export const networks = [polygonAmoyChain, dorsenMainnet] as [AppKitNetwork, ...AppKitNetwork[]];

export const wagmiAdapter = new WagmiAdapter({
  storage: createStorage({
    storage: cookieStorage,
  }),
  ssr: true,
  projectId,
  networks,
  transports: {
    [polygonAmoyChain.id]: http(amoyRpc),
    [dorsenMainnet.id]: http(dorsenRpc),
  },
});

export const config = wagmiAdapter.wagmiConfig;
