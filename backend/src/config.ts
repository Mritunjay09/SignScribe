import dotenv from 'dotenv';
dotenv.config();

const emailUser = process.env.EMAIL_USER;
const emailPass = process.env.EMAIL_PASS;

if (!emailUser || !emailPass) {
  console.warn('⚠️ EMAIL_USER or EMAIL_PASS is not set. Email features may not work.');
  // Optionally: throw new Error if in production
}

export default {
    // ... other config
  email: {
          service: process.env.EMAIL_SERVICE || 'Gmail',
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: (process.env.EMAIL_PORT === '465'),
    auth: {
      user: emailUser || '',
      pass: emailPass || '',
    },
    from: `"SignScribe" <${process.env.EMAIL_FROM || emailUser || 'no-reply@signscribe.com'}>`,
    tls: {
      rejectUnauthorized: false
    }

  },
  jwt: {
    secret: process.env.JWT_SECRET || 'your-default-jwt-secret-change-this',
    expiresIn: '15m', // Short-lived access token
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'your-refresh-token-secret-change-this',
    refreshExpiresIn: '30d', // Refresh token lasts longer
  },
  google: {
    clientID: process.env.GOOGLE_CLIENT_ID || '',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:3000/auth/google/callback',
  },
  facebook: {
    clientID: process.env.FACEBOOK_APP_ID || '',
    clientSecret: process.env.FACEBOOK_APP_SECRET || '',
    callbackURL: process.env.FACEBOOK_CALLBACK_URL || 'http://localhost:3000/auth/facebook/callback',
  },
  frontend: {
    url: process.env.FRONTEND_URL || 'http://localhost:5173',
  },
  security: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000, // 15 minutes in milliseconds
    passwordRegex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    maxRequestsPerMinute: 60,
  }
};
