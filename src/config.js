export default {
  DERIV_WS_URL: 'wss://ws.binaryws.com/websockets/v3?app_id=1089',
  DEFAULT_SYMBOL: process.env.SYMBOL || 'R_100',
  HISTORY_LENGTH: 20,
  RECONNECT: { initial: 1000, max: 30000, factor: 1.5 },
  DRY_RUN: (process.env.DRY_RUN ?? 'true') === 'true',
  VERBOSE: (process.env.VERBOSE ?? 'false') === 'true',
  RATE_LIMIT_MS: Number(process.env.RATE_LIMIT_MS ?? 2000), // 2-second delay
  MAX_CONCURRENT_TRADES: Number(process.env.MAX_CONCURRENT_TRADES ?? 1),
  TOKEN_ENV_VAR: 'DERIV_API_TOKEN',
  HEALTH_PORT: Number(process.env.HEALTH_PORT ?? 3000)
};
