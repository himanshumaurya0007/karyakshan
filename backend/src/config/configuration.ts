export default () => ({
    app: {
        environment: process.env.NODE_ENV ?? 'development',
        port: Number(process.env.PORT ?? 3000),

        // Support multiple comma-separated frontend origins.
        corsOrigins: (process.env.CORS_ORIGINS ?? 'http://localhost:4200')
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean),

        rateLimit: {
            ttl: Number(process.env.RATE_LIMIT_TTL ?? 60000),
            limit: Number(process.env.RATE_LIMIT_LIMIT ?? 100),
        },
    },
});