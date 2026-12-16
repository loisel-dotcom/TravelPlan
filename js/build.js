const fs = require('node:fs');
const path = require('node:path');

const firebaseVariables = {
  apiKey: 'FIREBASE_API_KEY',
  authDomain: 'FIREBASE_AUTH_DOMAIN',
  databaseURL: 'FIREBASE_DATABASE_URL',
  projectId: 'FIREBASE_PROJECT_ID',
  appId: 'FIREBASE_APP_ID',
};

const config = {};
const missingVariables = [];
for (const [field, variable] of Object.entries(firebaseVariables)) {
  const value = process.env[variable]?.trim();
  if (value) config[field] = value;
  else missingVariables.push(variable);
}

const firebaseEnabled = Object.keys(config).length > 0;
if (firebaseEnabled) {
  if (missingVariables.length) {
    throw new Error('Firebase 설정 누락: ' + missingVariables.join(', '));
  }
  if (URL.parse(config.databaseURL)?.protocol !== 'https:') {
    throw new Error('FIREBASE_DATABASE_URL에는 유효한 HTTPS 주소가 필요합니다.');
  }
} else {
  console.log('Firebase 환경 변수가 없어 샘플 모드로 빌드합니다.');
}

const publicFiles = [
  'index.html',
  'html/trips.html',
  'css/site.css',
  'js/trips.js',
  'assets/coast.svg',
  'assets/lake.svg',
  'assets/village.svg',
];

for (const file of publicFiles) {
  const destination = path.join('dist', file);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(file, destination);
}

const publicConfig = firebaseEnabled ? config : null;
fs.writeFileSync('dist/js/firebase-config.js', 'export default ' + JSON.stringify(publicConfig) + ';\n');
