module.exports = {
  apps: [
    {
      name: 'iddytrader',
      script: 'src/index.js',
      cwd: '/home/iddybot/iddytrader-bot',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '300M',
      env: {
        NODE_ENV: 'production',
        // Do NOT put DERIV_API_TOKEN here. Use OS env or pm2 runtime env injection
        DRY_RUN: 'true',
        VERBOSE: 'true'
      }
      // env_file: '/home/iddybot/iddytrader-bot/.env' // optional for pm2 v5+
    }
  ]
};
