const fs = require('fs');

// Vercel only allows writing to /tmp
const VERCEL_TMP_SESSIONS = '/tmp/sessions';
if (!fs.existsSync(VERCEL_TMP_SESSIONS)) {
  fs.mkdirSync(VERCEL_TMP_SESSIONS, { recursive: true });
}

// Override the session path so the prototype kit doesn't crash on read-only file system
const paths = require('govuk-prototype-kit/lib/utils/paths');
paths.sessionStoreDir = VERCEL_TMP_SESSIONS;

const app = require('govuk-prototype-kit/server.js');
module.exports = app;
