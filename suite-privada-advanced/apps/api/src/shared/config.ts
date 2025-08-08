export default () => ({
  API_PORT: parseInt(process.env.API_PORT || '3001', 10),
  JWT: {
    access: process.env.API_JWT_ACCESS_SECRET || 'dev',
    refresh: process.env.API_JWT_REFRESH_SECRET || 'devr',
  },
  CORS_ORIGIN: process.env.API_CORS_ORIGIN || 'http://localhost:3000',
  DB: {
    host: process.env.POSTGRES_HOST || 'localhost'
  },
  S3: {
    endpoint: process.env.S3_ENDPOINT || 'http://localhost:9000',
    region: process.env.S3_REGION || 'us-east-1',
    accessKeyId: process.env.S3_ACCESS_KEY || 'minioadmin',
    secretAccessKey: process.env.S3_SECRET_KEY || 'minioadmin',
    bucket: process.env.S3_BUCKET || 'media',
    forcePathStyle: (process.env.S3_USE_PATH_STYLE || 'true') === 'true'
  },
  SMTP: {
    host: process.env.SMTP_HOST || 'localhost',
    port: parseInt(process.env.SMTP_PORT || '1025', 10),
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.MAIL_FROM || 'noreply@suite.local'
  }
});
