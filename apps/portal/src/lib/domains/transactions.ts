export type TransactionStatus = "pending" | "executing" | "completed" | "failed";
export type TransactionType = "swap" | "transfer" | "contract_call" | "bridge";

export type TransactionTimelineEvent = {
  label: string;
  at: string;
};

export type AgentTransaction = {
  id: string;
  hash: string;
  status: TransactionStatus;
  type: TransactionType;
  network: string;
  project: string;
  agent: string;
  deploymentId: string;
  contract: string;
  functionName: string;
  gasUsed: string;
  gasCostUsd: string;
  nonce: number;
  block: number;
  timestamp: string;
  summary: string;
  explorerUrl: string;
  rawCallData: string;
  decodedCallData: string;
  timeline: TransactionTimelineEvent[];
};

export const transactions: AgentTransaction[] = [
  {
    id: "tx_92031",
    hash: "0x8f4a85d8874f4ab9c6b0f2b2bbcc110bca9c7422a3f1e228d56ef1b2a31ab23c",
    status: "completed",
    type: "swap",
    network: "Ethereum",
    project: "aomi-web",
    agent: "Hyperliquid Arb Bot",
    deploymentId: "dep_8432_web_8f3a1c9",
    contract: "0x1111111254EEB25477B68fb85Ed929f73A960582",
    functionName: "swapExactTokensForTokens",
    gasUsed: "241,093",
    gasCostUsd: "$1.12",
    nonce: 2842,
    block: 22048113,
    timestamp: "2026-07-02 12:01 UTC",
    summary: "Swapped USDC to ETH for rebalance execution.",
    explorerUrl:
      "https://etherscan.io/tx/0x8f4a85d8874f4ab9c6b0f2b2bbcc110bca9c7422a3f1e228d56ef1b2a31ab23c",
    rawCallData:
      "0x38ed17390000000000000000000000000000000000000000000000000000000000000080...",
    decodedCallData:
      "swapExactTokensForTokens(amountIn=1000000, amountOutMin=0, path=[USDC, WETH], to=0x...)",
    timeline: [
      { label: "Queued", at: "12:00:41" },
      { label: "Signed", at: "12:00:44" },
      { label: "Broadcasted", at: "12:00:45" },
      { label: "Confirmed", at: "12:01:07" },
    ],
  },
  {
    id: "tx_92032",
    hash: "0xaec66f4f2f471c1f03e0f6ca6f99d374ec2bb7eb5a10d7919d51881c9af511f9",
    status: "executing",
    type: "contract_call",
    network: "Base",
    project: "aomi-console",
    agent: "Treasury Manager",
    deploymentId: "dep_8432_console_4dce912",
    contract: "0x4C1fD8E3B8d2a7d9fA90a0BB08A7A8f1b84A2E6d",
    functionName: "rebalance",
    gasUsed: "-",
    gasCostUsd: "-",
    nonce: 990,
    block: 35310004,
    timestamp: "2026-07-02 12:03 UTC",
    summary: "Weekly rebalance execution across treasury pairs.",
    explorerUrl:
      "https://basescan.org/tx/0xaec66f4f2f471c1f03e0f6ca6f99d374ec2bb7eb5a10d7919d51881c9af511f9",
    rawCallData: "0xf16f504f0000000000000000000000000000000000000000000000000000000000000001",
    decodedCallData: "rebalance(strategyId=1)",
    timeline: [
      { label: "Queued", at: "12:03:01" },
      { label: "Signed", at: "12:03:08" },
      { label: "Broadcasted", at: "12:03:11" },
    ],
  },
  {
    id: "tx_92033",
    hash: "0x6db17bc3e36230a80d2c761d0913e6dcaa31dd9e56d3926271c42bd261f6ad98",
    status: "failed",
    type: "bridge",
    network: "Arbitrum",
    project: "aomi-web",
    agent: "Liquidity Router",
    deploymentId: "dep_8432_blog_1a20e3f",
    contract: "0x1111111111111111111111111111111111111111",
    functionName: "bridge",
    gasUsed: "188,009",
    gasCostUsd: "$0.92",
    nonce: 712,
    block: 331150442,
    timestamp: "2026-07-02 11:45 UTC",
    summary: "Bridge attempt failed due to destination slippage constraints.",
    explorerUrl:
      "https://arbiscan.io/tx/0x6db17bc3e36230a80d2c761d0913e6dcaa31dd9e56d3926271c42bd261f6ad98",
    rawCallData: "0x8b6c6f0f000000000000000000000000b5f...",
    decodedCallData: "bridge(token=USDC, amount=2500000, destination=Base)",
    timeline: [
      { label: "Queued", at: "11:44:13" },
      { label: "Signed", at: "11:44:17" },
      { label: "Broadcasted", at: "11:44:19" },
      { label: "Reverted", at: "11:44:42" },
    ],
  },
  {
    id: "tx_92034",
    hash: "0x95f429f5abf6fa394cd9087429dd86e8ec5102ce57f2f4eca7ec96a1ce3d2f99",
    status: "pending",
    type: "transfer",
    network: "Ethereum",
    project: "aomi-docs",
    agent: "Fee Distributor",
    deploymentId: "dep_8432_docs_93bcf70",
    contract: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    functionName: "transfer",
    gasUsed: "-",
    gasCostUsd: "-",
    nonce: 301,
    block: 0,
    timestamp: "2026-07-02 12:05 UTC",
    summary: "Pending USDC transfer to strategy wallet.",
    explorerUrl:
      "https://etherscan.io/tx/0x95f429f5abf6fa394cd9087429dd86e8ec5102ce57f2f4eca7ec96a1ce3d2f99",
    rawCallData: "0xa9059cbb000000000000000000000000f13...",
    decodedCallData: "transfer(to=0xf13..., value=15000000)",
    timeline: [
      { label: "Queued", at: "12:04:58" },
      { label: "Awaiting signer", at: "12:05:04" },
    ],
  },
];

export function getTransactionsByDeploymentId(deploymentId: string) {
  return transactions.filter((tx) => tx.deploymentId === deploymentId);
}

export function getTransactionById(id: string) {
  return transactions.find((transaction) => transaction.id === id);
}
