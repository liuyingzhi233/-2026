module.exports = {
  apps: [
    {
      name: 'yingzao-huaxia',
      script: './backend/server.js',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        PORT: 5000
      },
      env_production: {
        NODE_ENV: 'production'
      }
    }
  ]
};
