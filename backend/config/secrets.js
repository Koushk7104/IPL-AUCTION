const crypto = require('crypto');

let temporarySecret = null;

// Read on each call, because some modules load before dotenv has run.
const getJwtSecret = () => {
  if (process.env.JWT_SECRET) {
    return process.env.JWT_SECRET;
  }

  if (!temporarySecret) {
    temporarySecret = crypto.randomBytes(48).toString('hex');
    console.warn('JWT_SECRET is not set. Using a temporary secret, so everyone is signed out when the server restarts.');
  }

  return temporarySecret;
};

// Returns null when no admin password is set, which turns admin sign-in off.
const getAdminPassword = () => process.env.ADMIN_PASSWORD || null;

const warnAboutMissingSecrets = () => {
  getJwtSecret();

  if (!getAdminPassword()) {
    console.warn('ADMIN_PASSWORD is not set. Admin sign-in is off until you set it.');
  }
};

module.exports = { getJwtSecret, getAdminPassword, warnAboutMissingSecrets };
