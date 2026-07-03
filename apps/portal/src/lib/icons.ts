/**
 * Semantic icon map — Solar **bold** set via Iconify (plus selected icons from other sets).
 * @see https://icon-sets.iconify.design/solar/
 */
const agentIcon = "streamline-ultimate:factory-industrial-robot-arm-1-bold";

export const icons = {
  // Primary nav
  dashboard: "solar:home-2-bold",
  build: "ion:build",
  projects: "solar:folder-with-files-bold",
  deploy: "solar:rocket-bold",
  transactions: "solar:wallet-bold",
  observability: "mdi:cctv",
  usage: "solar:stopwatch-bold",
  agents: agentIcon,
  logs: "solar:book-2-bold",
  integrations: "mdi:plug",
  settings: "solar:settings-bold",

  // Settings nav / hub
  settingsOverview: "solar:widget-4-bold",
  general: "solar:settings-minimalistic-bold",
  secrets: "solar:key-bold",
  billing: "solar:wallet-money-bold",
  bots: "solar:chat-round-dots-bold",
  wallets: "solar:wallet-bold",
  notifications: "solar:bell-bold",
  appearance: "solar:palette-bold",
  danger: "solar:danger-triangle-bold",

  // Build workspace
  newAgent: agentIcon,
  search: "solar:magnifer-bold",
  automations: "solar:programming-bold",
  customize: "solar:settings-minimalistic-bold",
  template: "solar:layers-bold",
  files: "solar:folder-with-files-bold",
  history: "solar:history-bold",
  help: "solar:question-circle-bold",
  gallery: "solar:gallery-bold",

  // Actions & UI chrome
  close: "solar:close-circle-bold",
  check: "solar:check-read-bold",
  checkCircle: "solar:check-circle-bold",
  copy: "solar:copy-bold",
  chevronDown: "solar:alt-arrow-down-bold",
  chevronUp: "solar:alt-arrow-up-bold",
  chevronRight: "solar:alt-arrow-right-bold",
  externalLink: "solar:square-arrow-right-up-bold",
  refresh: "solar:refresh-bold",
  play: "solar:play-bold",
  pause: "solar:pause-bold",
  menu: "solar:hamburger-menu-bold",
  logout: "solar:logout-2-bold",
  plus: "solar:add-circle-bold",
  arrowUp: "solar:round-arrow-up-bold",
  sidebarClose: "solar:sidebar-minimalistic-bold",
  sidebarOpen: "solar:sidebar-code-bold",
  pass: "solar:star-shine-bold",

  // Entity / metadata
  bot: agentIcon,
  clock: "solar:clock-circle-bold",
  gitBranch: "solar:branching-paths-up-bold",
  gitCommit: "solar:code-circle-bold",
  user: "solar:user-bold",
  fuel: "solar:gas-station-bold",
  globe: "solar:global-bold",
  hash: "solar:hashtag-bold",
  bolt: "solar:bolt-bold",
  rocket: "solar:rocket-bold",
  scrollText: "solar:document-text-bold",
  wallet: "solar:wallet-bold",
  barChart: "solar:chart-2-bold",
  alertTriangle: "solar:danger-triangle-bold",
  creditCard: "solar:card-bold",
  github: "simple-icons:github",
  key: "solar:key-bold",
  inbox: "solar:inbox-bold",
  loader: "solar:refresh-bold",
  circle: "solar:record-bold",
  circleFilled: "solar:record-circle-bold",
  file: "solar:file-bold",
  folder: "solar:folder-bold",
  laptop: "solar:laptop-bold",
  stop: "solar:stop-bold",
} as const;

export type IconName = keyof typeof icons;
